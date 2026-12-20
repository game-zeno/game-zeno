import { createClient } from "npm:@supabase/supabase-js@2.120.1";

const ALLOWED_GROUPS = new Set(["game-zeno-pc-games@googlegroups.com","gzpcgames@googlegroups.com","preinstalledgamezeno@googlegroups.com","prebundlegz@googlegroups.com","prebundlegamezeno@googlegroups.com"]);
const EXPECTED_SECRET = Deno.env.get("GOOGLE_GROUP_CHECK_SECRET") ?? "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-gamezeno-sync-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: CORS });

function constantTimeEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function validEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
    value === value.trim().toLowerCase();
}
const supabase = SUPABASE_URL && SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

async function recordGroupError(groupEmail: string, message: string) {
  if (!supabase) return;
  const { error } = await supabase.from("google_group_sync_state").upsert({
    group_email: groupEmail,
    last_attempt_at: new Date().toISOString(),
    last_error: message.slice(0, 500),
  }, { onConflict: "group_email" });
  if (error) console.error("Could not persist group sync error:", error.message);
}

async function syncOneGroup(group: any) {
  const groupEmail = String(group.group_email || "").trim().toLowerCase();
  if (!ALLOWED_GROUPS.has(groupEmail)) throw new Error("Group is not in the approved allowlist.");
  if (!Array.isArray(group.members) || group.members.length > 50000) {
    throw new Error("The member list is missing or exceeds the safety limit.");
  }
  const unique = new Map<string, string>();
  for (const item of group.members) {
    if (!validEmail(item?.email)) throw new Error("The member list contains an invalid email.");
    const role = String(item.role || "").toUpperCase();
    if (["OWNER", "MANAGER", "MEMBER"].includes(role)) unique.set(item.email, role);
  }
  const syncId = crypto.randomUUID();
  const syncedAt = new Date().toISOString();
  const members = [...unique.entries()].map(([email, role]) => ({
    group_email: groupEmail, member_email: email, member_role: role,
    sync_id: syncId, synced_at: syncedAt,
  }));
  for (let offset = 0; offset < members.length; offset += 500) {
    const { error } = await supabase!.from("google_group_memberships")
      .upsert(members.slice(offset, offset + 500), { onConflict: "group_email,member_email" });
    if (error) throw new Error("Member batch save failed: " + error.message);
  }
  const { error: deleteError } = await supabase!.from("google_group_memberships")
    .delete().eq("group_email", groupEmail).neq("sync_id", syncId);
  if (deleteError) throw new Error("Stale member cleanup failed: " + deleteError.message);
  const { error: stateError } = await supabase!.from("google_group_sync_state").upsert({
    group_email: groupEmail, last_attempt_at: syncedAt, last_synced_at: syncedAt,
    member_count: members.length, last_error: null, sync_id: syncId,
  }, { onConflict: "group_email" });
  if (stateError) throw new Error("Sync status update failed: " + stateError.message);
  return { group_email: groupEmail, member_count: members.length, synced_at: syncedAt };
}

async function handler(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ success: false, error: "POST required." }, 405);
  if (!EXPECTED_SECRET || !constantTimeEqual(EXPECTED_SECRET, req.headers.get("x-gamezeno-sync-secret") || "")) {
    return reply({ success: false, error: "Unauthorised." }, 401);
  }
  if (!supabase) return reply({ success: false, error: "Server configuration is incomplete." }, 500);
  const body = await req.json().catch(() => null);
  if (!body || !Array.isArray(body.groups) || !Array.isArray(body.failed_groups || [])) {
    return reply({ success: false, error: "Invalid sync payload." }, 400);
  }
  if (body.groups.length > 5 || (body.failed_groups || []).length > 5) {
    return reply({ success: false, error: "Too many group entries." }, 400);
  }
  const synced: any[] = [];
  const failures: any[] = [];
  for (const group of body.groups) {
    const email = String(group?.group_email || "").trim().toLowerCase();
    try {
      synced.push(await syncOneGroup(group));
    } catch (error) {
      const message = String(error).slice(0, 500);
      if (ALLOWED_GROUPS.has(email)) await recordGroupError(email, message);
      failures.push({ group_email: email, error: message });
    }
  }
  for (const failed of body.failed_groups || []) {
    const email = String(failed?.group_email || "").trim().toLowerCase();
    if (!ALLOWED_GROUPS.has(email)) continue;
    const message = String(failed.error || "Google Groups member list could not be read.").slice(0, 500);
    await recordGroupError(email, message);
    failures.push({ group_email: email, error: message });
  }
  const complete = failures.length === 0 && synced.length === ALLOWED_GROUPS.size;
  return reply({
    success: true, complete, synced_groups: synced, failed_groups: failures,
    total_memberships_synced: synced.reduce((sum, item) => sum + item.member_count, 0),
  });
}
export default {
  fetch: async (req: Request) => {
    try { return await handler(req); }
    catch (error) {
      console.error("Membership synchronization failed:", String(error).slice(0, 200));
      return reply({ success: false, error: "Membership synchronization failed." }, 500);
    }
  },
};