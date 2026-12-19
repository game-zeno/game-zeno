import { withSupabase } from "npm:@supabase/server@1";

const ADMIN_EMAIL = "gamezeno888@gmail.com";
const GROUP_CHECKER_URL = Deno.env.get("GOOGLE_GROUP_CHECK_URL") ?? "";
const GROUP_CHECKER_SECRET = Deno.env.get("GOOGLE_GROUP_CHECK_SECRET") ?? "";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: CORS });

const handler = withSupabase({ auth: "user" }, async (_req: Request, ctx: any) => {
  const { data, error } = await ctx.supabase.auth.getUser();
  const user = data?.user;
  if (error || !user?.id || !user.email) {
    return reply({ authorized: false, reason: "not_authenticated" });
  }

  const email = user.email.trim().toLowerCase();
  if (email === ADMIN_EMAIL) return reply({ authorized: true, role: "admin" });

  // Accept only a confirmed Google identity; never trust a client-supplied email.
  if (user.email_confirmed_at == null || user.app_metadata?.provider !== "google") {
    return reply({ authorized: false, reason: "google_account_required" });
  }
  if (!GROUP_CHECKER_URL || !GROUP_CHECKER_SECRET) {
    return reply({ authorized: false, reason: "checker_not_configured" });
  }

  try {
    const result = await fetch(GROUP_CHECKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, secret: GROUP_CHECKER_SECRET }),
      signal: AbortSignal.timeout(12000),
    });
    const membership = await result.json();
    if (!result.ok || membership?.ok !== true) {
      console.error("Google Group checker returned an invalid response.");
      return reply({ authorized: false, reason: "membership_check_unavailable" });
    }
    if (membership.member !== true) {
      await ctx.supabaseAdmin.from("gamezeno_access").delete().eq("user_id", user.id);
      return reply({ authorized: false, reason: "not_a_group_member" });
    }
  } catch (err) {
    console.error("Google Group check failed:", String(err).slice(0, 180));
    return reply({ authorized: false, reason: "membership_check_unavailable" });
  }

  const checkedAt = new Date();
  const expiresAt = new Date(checkedAt.getTime() + 60 * 60 * 1000);
  const { error: grantError } = await ctx.supabaseAdmin
    .from("gamezeno_access")
    .upsert({
      user_id: user.id,
      email,
      checked_at: checkedAt.toISOString(),
      expires_at: expiresAt.toISOString(),
    }, { onConflict: "user_id" });
  if (grantError) {
    console.error("Could not store verified access grant:", grantError.message);
    return reply({ authorized: false, reason: "access_grant_failed" });
  }
  return reply({ authorized: true, role: "group_member", expiresAt: expiresAt.toISOString() });
});

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    if (req.method !== "POST") return reply({ error: "POST required." }, 405);
    try {
      return await handler(req);
    } catch (err) {
      console.error("Site access authorisation failed:", String(err).slice(0, 180));
      return reply({ authorized: false, reason: "verification_error" });
    }
  },
};
