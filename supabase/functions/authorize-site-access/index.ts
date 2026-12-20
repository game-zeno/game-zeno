import { withSupabase } from "npm:@supabase/server@1";

const ADMIN_EMAIL = "gamezeno888@gmail.com";
const GROUP_CHECKER_URL = Deno.env.get("GOOGLE_GROUP_CHECK_URL") ?? "";
const GROUP_CHECKER_SECRET = Deno.env.get("GOOGLE_GROUP_CHECK_SECRET") ?? "";
const GROUP_EMAILS = ["game-zeno-pc-games@googlegroups.com","gzpcgames@googlegroups.com","preinstalledgamezeno@googlegroups.com","prebundlegz@googlegroups.com","prebundlegamezeno@googlegroups.com"];
const CACHE_MAX_AGE_MS = 3 * 60 * 60 * 1000;
const NEGATIVE_LIVE_CACHE_MS = 10 * 60 * 1000;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: CORS });

async function revokeGrant(db: any, userId: string) {
  const { error } = await db.from("gamezeno_access").delete().eq("user_id", userId);
  if (error) console.error("Could not revoke stale access grant:", error.message);
}
async function grantAccess(db: any, userId: string, email: string, role = "group_member") {
  const checkedAt = new Date();
  const expiresAt = new Date(checkedAt.getTime() + 60 * 60 * 1000);
  const { error } = await db.from("gamezeno_access").upsert({
    user_id: userId, email, checked_at: checkedAt.toISOString(), expires_at: expiresAt.toISOString(),
  }, { onConflict: "user_id" });
  if (error) {
    console.error("Could not store verified access grant:", error.message);
    return reply({ authorized: false, reason: "access_grant_failed" }, 500);
  }
  return reply({ authorized: true, role, expiresAt: expiresAt.toISOString() });
}
async function legacyMembershipCheck(email: string, groupEmail?: string) {
  if (!GROUP_CHECKER_URL || !GROUP_CHECKER_SECRET) {
    return { ok: false, member: false, reason: "checker_not_configured" };
  }
  try {
    const result = await fetch(GROUP_CHECKER_URL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, secret: GROUP_CHECKER_SECRET, ...(groupEmail ? { groupEmail } : {}) }),
      signal: AbortSignal.timeout(45000),
    });
    const membership = await result.json();
    if (!result.ok || membership?.ok !== true) {
      return { ok: false, member: false, reason: "membership_check_unavailable" };
    }
    return { ok: true, member: membership.member === true };
  } catch (error) {
    console.error("Legacy Google Group checker failed:", String(error).slice(0, 180));
    return { ok: false, member: false, reason: "membership_check_unavailable" };
  }
}

const handler = withSupabase({ auth: "user" }, async (_req: Request, ctx: any) => {
  const { data, error } = await ctx.supabase.auth.getUser();
  const user = data?.user;
  if (error || !user?.id || !user.email) return reply({ authorized: false, reason: "not_authenticated" }, 401);
  const email = user.email.trim().toLowerCase();
  if (email === ADMIN_EMAIL) return reply({ authorized: true, role: "admin" });
  if (user.email_confirmed_at == null || user.app_metadata?.provider !== "google") {
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "google_account_required" }, 403);
  }

  const { data: states, error: stateError } = await ctx.supabaseAdmin
    .from("google_group_sync_state").select("group_email,last_synced_at,last_error");
  if (stateError) {
    console.error("Google Group sync state query failed:", stateError.message);
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
  }

  // Failed first-time syncs create error rows with no last_synced_at. Keep the
  // original live checker until every user's group cache has a good first snapshot.
  const hasAnySuccessfulSync = (states || []).some((state: any) => !!state.last_synced_at);
  if (!hasAnySuccessfulSync) {
    const legacy = await legacyMembershipCheck(email);
    if (!legacy.ok) {
      await revokeGrant(ctx.supabaseAdmin, user.id);
      return reply({ authorized: false, reason: legacy.reason }, 503);
    }
    if (!legacy.member) {
      await revokeGrant(ctx.supabaseAdmin, user.id);
      return reply({ authorized: false, reason: "not_a_group_member" }, 403);
    }
    return await grantAccess(ctx.supabaseAdmin, user.id, email, "group_member_legacy_fallback");
  }

  // A failed refresh does not discard a recent successful snapshot. Keep using
  // that last-known-good membership list for up to three hours.
  const now = Date.now();
  const freshGroups = (states || [])
    .filter((state: any) => state.last_synced_at &&
      now - new Date(state.last_synced_at).getTime() <= CACHE_MAX_AGE_MS)
    .map((state: any) => state.group_email)
    .filter((groupEmail: string) => GROUP_EMAILS.includes(groupEmail));

  if (freshGroups.length > 0) {
    const { data: matches, error: membershipError } = await ctx.supabaseAdmin
      .from("google_group_memberships").select("group_email")
      .eq("member_email", email).in("group_email", freshGroups).limit(1);
    if (membershipError) {
      console.error("Google Group membership cache query failed:", membershipError.message);
      await revokeGrant(ctx.supabaseAdmin, user.id);
      return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
    }
    if (matches && matches.length > 0) return await grantAccess(ctx.supabaseAdmin, user.id, email);
  }

  // For groups that have never produced a bulk snapshot, verify only that
  // specific group by checking this user's address. This avoids downloading
  // the entire member list from the group whose getUsers() call is throttled.
  const groupsWithoutSnapshot = GROUP_EMAILS.filter((groupEmail: string) =>
    !(states || []).some((state: any) =>
      state.group_email === groupEmail && !!state.last_synced_at
    )
  );
  if (groupsWithoutSnapshot.length > 0) {
    for (const groupEmail of groupsWithoutSnapshot) {
      // Reuse a recent per-email result for groups whose full roster cannot be
      // enumerated. Positive results live for three hours; negative results
      // live for ten minutes so newly-added members are not delayed for long.
      const { data: checks, error: checkError } = await ctx.supabaseAdmin
        .from("google_group_memberships").select("member_role,synced_at")
        .eq("group_email", groupEmail).eq("member_email", email).limit(1);
      if (checkError) {
        console.error("Live membership cache lookup failed:", checkError.message);
        await revokeGrant(ctx.supabaseAdmin, user.id);
        return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
      }
      const cachedCheck = checks?.[0];
      if (cachedCheck?.synced_at) {
        const age = now - new Date(cachedCheck.synced_at).getTime();
        const isPositive = ["OWNER", "MANAGER", "MEMBER"].includes(String(cachedCheck.member_role).toUpperCase());
        const ttl = isPositive ? CACHE_MAX_AGE_MS : NEGATIVE_LIVE_CACHE_MS;
        if (age >= 0 && age <= ttl) {
          if (isPositive) {
            return await grantAccess(ctx.supabaseAdmin, user.id, email, "group_member_live_cache");
          }
          continue;
        }
      }

      const live = await legacyMembershipCheck(email, groupEmail);
      if (!live.ok) {
        await revokeGrant(ctx.supabaseAdmin, user.id);
        return reply({ authorized: false, reason: live.reason }, 503);
      }
      const checkedAt = new Date().toISOString();
      const { error: cacheWriteError } = await ctx.supabaseAdmin
        .from("google_group_memberships").upsert({
          group_email: groupEmail,
          member_email: email,
          member_role: live.member ? "MEMBER" : "NOT_MEMBER",
          sync_id: crypto.randomUUID(),
          synced_at: checkedAt,
        }, { onConflict: "group_email,member_email" });
      if (cacheWriteError) {
        console.error("Could not cache live membership result:", cacheWriteError.message);
      }
      if (live.member) {
        return await grantAccess(ctx.supabaseAdmin, user.id, email, "group_member_live_fallback");
      }
    }
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "not_a_group_member" }, 403);
  }

  await revokeGrant(ctx.supabaseAdmin, user.id);
  if (freshGroups.length === GROUP_EMAILS.length) {
    return reply({ authorized: false, reason: "not_a_group_member" }, 403);
  }
  return reply({ authorized: false, reason: "membership_sync_stale" }, 503);
});

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    if (req.method !== "POST") return reply({ error: "POST required." }, 405);
    try { return await handler(req); }
    catch (error) {
      console.error("Site access authorisation failed:", String(error).slice(0, 180));
      return reply({ authorized: false, reason: "verification_error" }, 500);
    }
  },
};