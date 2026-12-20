import { withSupabase } from "npm:@supabase/server@1";

const ADMIN_EMAIL = "gamezeno888@gmail.com";
const GROUP_CHECKER_URL = Deno.env.get("GOOGLE_GROUP_CHECK_URL") ?? "";
const GROUP_CHECKER_SECRET = Deno.env.get("GOOGLE_GROUP_CHECK_SECRET") ?? "";
const PRIMARY_GROUP_EMAIL = "game-zeno-pc-games@googlegroups.com";
const LEGACY_GROUP_EMAILS = [
  "gzpcgames@googlegroups.com",
  "preinstalledgamezeno@googlegroups.com",
  "prebundlegz@googlegroups.com",
  "prebundlegamezeno@googlegroups.com",
];
const CACHE_MAX_AGE_MS = 3 * 60 * 60 * 1000;
const NEGATIVE_CACHE_MAX_AGE_MS = 10 * 60 * 1000;
const PRIMARY_ROSTER_SNAPSHOT_MAX_AGE_MS = 6 * 60 * 60 * 1000;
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
    user_id: userId,
    email,
    checked_at: checkedAt.toISOString(),
    expires_at: expiresAt.toISOString(),
  }, { onConflict: "user_id" });

  if (error) {
    console.error("Could not store verified access grant:", error.message);
    return reply({ authorized: false, reason: "access_grant_failed" }, 500);
  }
  return reply({ authorized: true, role, expiresAt: expiresAt.toISOString() });
}

async function liveGroupMembershipCheck(email: string, groupEmail: string) {
  if (!GROUP_CHECKER_URL || !GROUP_CHECKER_SECRET) {
    return { ok: false, member: false, reason: "checker_not_configured" };
  }

  try {
    const result = await fetch(GROUP_CHECKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, secret: GROUP_CHECKER_SECRET, groupEmail }),
      signal: AbortSignal.timeout(45000),
    });
    const membership = await result.json();
    if (!result.ok || membership?.ok !== true) {
      return { ok: false, member: false, reason: "membership_check_unavailable" };
    }
    return { ok: true, member: membership.member === true };
  } catch (error) {
    console.error("Google Group live check failed:", String(error).slice(0, 180));
    return { ok: false, member: false, reason: "membership_check_unavailable" };
  }
}

async function cachePrimaryGroupResult(db: any, email: string, member: boolean) {
  const checkedAt = new Date().toISOString();
  const { error } = await db.from("google_group_memberships").upsert({
    group_email: PRIMARY_GROUP_EMAIL,
    member_email: email,
    member_role: member ? "MEMBER" : "NOT_MEMBER",
    sync_id: crypto.randomUUID(),
    synced_at: checkedAt,
  }, { onConflict: "group_email,member_email" });

  if (error) console.error("Could not cache primary-group membership result:", error.message);
  return checkedAt;
}

const handler = withSupabase({ auth: "user" }, async (_req: Request, ctx: any) => {
  const { data, error } = await ctx.supabase.auth.getUser();
  const user = data?.user;
  if (error || !user?.id || !user.email) {
    return reply({ authorized: false, reason: "not_authenticated" }, 401);
  }

  const email = user.email.trim().toLowerCase();
  if (email === ADMIN_EMAIL) return reply({ authorized: true, role: "admin" });

  if (user.email_confirmed_at == null || user.app_metadata?.provider !== "google") {
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "google_account_required" }, 403);
  }

  const { data: states, error: stateError } = await ctx.supabaseAdmin
    .from("google_group_sync_state")
    .select("group_email,last_synced_at,last_error,sync_id");

  if (stateError) {
    console.error("Google Group sync state query failed:", stateError.message);
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
  }

  const now = Date.now();

  // PRIMARY SOURCE: use the destination group first. Positive results are
  // cached for 3 hours; negative results for 10 minutes. A cache miss triggers
  // one targeted hasUser(email) check, never a full getUsers() roster read.
  const { data: primaryRows, error: primaryCacheError } = await ctx.supabaseAdmin
    .from("google_group_memberships")
    .select("member_role,synced_at")
    .eq("group_email", PRIMARY_GROUP_EMAIL)
    .eq("member_email", email)
    .limit(1);

  if (primaryCacheError) {
    console.error("Primary group membership cache query failed:", primaryCacheError.message);
    await revokeGrant(ctx.supabaseAdmin, user.id);
    return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
  }

  const primarySnapshot = (states || []).find((state: any) =>
    state.group_email === PRIMARY_GROUP_EMAIL && !!state.last_synced_at
  );
  const primarySnapshotAge = primarySnapshot
    ? now - new Date(primarySnapshot.last_synced_at).getTime()
    : Number.POSITIVE_INFINITY;
  const primarySnapshotFresh = primarySnapshotAge >= 0 &&
    primarySnapshotAge <= PRIMARY_ROSTER_SNAPSHOT_MAX_AGE_MS;

  let primaryResult: "member" | "not_member" | "unavailable" = "unavailable";
  const primaryRow = primaryRows?.[0];
  const primaryRowIsSnapshotMember = !!primarySnapshotFresh &&
    !!primarySnapshot?.sync_id &&
    primaryRow?.sync_id === primarySnapshot.sync_id;
  const primaryIsPositive = !!primaryRow &&
    ["OWNER", "MANAGER", "MEMBER"].includes(String(primaryRow.member_role).toUpperCase());

  if (primaryRow?.synced_at) {
    const age = now - new Date(primaryRow.synced_at).getTime();
    if (primaryRowIsSnapshotMember && age >= 0) {
      primaryResult = primaryIsPositive ? "member" : "not_member";
    } else if (age >= 0 && age <= (primaryIsPositive ? CACHE_MAX_AGE_MS : NEGATIVE_CACHE_MAX_AGE_MS)) {
      primaryResult = primaryIsPositive ? "member" : "not_member";
    }
  }

  // A recently imported complete CSV snapshot is authoritative for absent
  // emails too, so normal logins do not need a Google Groups call.
  if (primaryResult === "unavailable" && primarySnapshotFresh && !primaryRow) {
    primaryResult = "not_member";
  }

  if (primaryResult === "member") {
    return await grantAccess(ctx.supabaseAdmin, user.id, email, "primary_group_cached");
  }

  if (primaryResult === "unavailable") {
    const livePrimary = await liveGroupMembershipCheck(email, PRIMARY_GROUP_EMAIL);
    if (livePrimary.ok) {
      primaryResult = livePrimary.member ? "member" : "not_member";
      await cachePrimaryGroupResult(ctx.supabaseAdmin, email, livePrimary.member);
    }
  }

  if (primaryResult === "member") {
    return await grantAccess(ctx.supabaseAdmin, user.id, email, "primary_group_live_or_cached");
  }

  // TRANSITIONAL SAFETY NET: until the four old groups have been migrated into
  // the primary group, accept their last-known-good synced membership caches.
  // Once migration is verified, this legacy section can be removed so the
  // destination group becomes the only source of authorization.
  const freshLegacyGroups = (states || [])
    .filter((state: any) =>
      LEGACY_GROUP_EMAILS.includes(state.group_email) &&
      state.last_synced_at &&
      now - new Date(state.last_synced_at).getTime() >= 0 &&
      now - new Date(state.last_synced_at).getTime() <= CACHE_MAX_AGE_MS
    )
    .map((state: any) => state.group_email);

  if (freshLegacyGroups.length > 0) {
    const { data: legacyMatches, error: legacyCacheError } = await ctx.supabaseAdmin
      .from("google_group_memberships")
      .select("group_email")
      .eq("member_email", email)
      .in("group_email", freshLegacyGroups)
      .limit(1);

    if (legacyCacheError) {
      console.error("Legacy membership cache query failed:", legacyCacheError.message);
      await revokeGrant(ctx.supabaseAdmin, user.id);
      return reply({ authorized: false, reason: "membership_cache_unavailable" }, 503);
    }

    if (legacyMatches && legacyMatches.length > 0) {
      return await grantAccess(ctx.supabaseAdmin, user.id, email, "legacy_group_transition");
    }
  }

  // Only query older or never-synced legacy groups directly. This keeps the
  // normal login path to one target-group check and Supabase cache reads.
  const staleLegacyGroups = LEGACY_GROUP_EMAILS.filter((groupEmail: string) =>
    !freshLegacyGroups.includes(groupEmail)
  );
  let legacyCheckUnavailable = false;

  for (const groupEmail of staleLegacyGroups) {
    const liveLegacy = await liveGroupMembershipCheck(email, groupEmail);
    if (!liveLegacy.ok) {
      legacyCheckUnavailable = true;
      continue;
    }
    if (liveLegacy.member) {
      return await grantAccess(ctx.supabaseAdmin, user.id, email, "legacy_group_live_transition");
    }
  }

  await revokeGrant(ctx.supabaseAdmin, user.id);

  if (legacyCheckUnavailable || primaryResult === "unavailable") {
    return reply({ authorized: false, reason: "membership_check_unavailable" }, 503);
  }

  return reply({ authorized: false, reason: "not_a_group_member" }, 403);
});

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    if (req.method !== "POST") return reply({ error: "POST required." }, 405);
    try {
      return await handler(req);
    } catch (error) {
      console.error("Site access authorization failed:", String(error).slice(0, 180));
      return reply({ authorized: false, reason: "verification_error" }, 500);
    }
  },
};
