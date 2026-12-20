const GAMEZENO_GROUP_EMAILS = [
  "game-zeno-pc-games@googlegroups.com",
  "gzpcgames@googlegroups.com",
  "preinstalledgamezeno@googlegroups.com",
  "prebundlegz@googlegroups.com",
  "prebundlegamezeno@googlegroups.com"
];
const SECRET_PROPERTY_NAME = "GAMEZENO_SHARED_SECRET";
const SUPABASE_SYNC_URL = "https://yaqlpisehmpspwklbnmf.supabase.co/functions/v1/sync-google-group-members";
const MEMBER_ROLES = [GroupsApp.Role.OWNER, GroupsApp.Role.MANAGER, GroupsApp.Role.MEMBER];

/** Existing single-user endpoint retained as a safe rollout fallback. */
function doPost(e) {
  try {
    const body = JSON.parse(e && e.postData && e.postData.contents ? e.postData.contents : "{}");
    const expected = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY_NAME) || "";
    const supplied = String(body.secret || "");
    if (!expected || !constantTimeEqual(expected, supplied)) return jsonResponse({ ok: false, error: "unauthorised" });
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonResponse({ ok: false, error: "invalid_email" });
    return jsonResponse({ ok: true, member: isDirectMemberOfAnyApprovedGroup(email) });
  } catch (error) {
    console.error("Game Zeno group membership check failed: " + String(error));
    return jsonResponse({ ok: false, error: "membership_check_unavailable" });
  }
}

/** Run once manually. Installs an hourly trigger and performs the first full sync. */
function installMembershipSyncTrigger() {
  const handler = "syncApprovedGroupMembers";
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === handler) ScriptApp.deleteTrigger(trigger);
  });
  ScriptApp.newTrigger(handler).timeBased().everyHours(1).create();
  const result = syncApprovedGroupMembers();
  console.log("Hourly Game Zeno membership sync installed. Initial result: " + JSON.stringify(result));
  return result;
}

/** Synchronizes direct active members of each approved Google Group. */
function syncApprovedGroupMembers() {
  const secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY_NAME) || "";
  if (!secret) throw new Error("Missing Script Property: " + SECRET_PROPERTY_NAME);
  const groups = [];
  const failedGroups = [];

  GAMEZENO_GROUP_EMAILS.forEach(function(groupEmail) {
    try {
      const group = GroupsApp.getGroupByEmail(groupEmail);
      const users = group.getUsers();
      const roles = users.length ? group.getRoles(users) : [];
      const members = [];
      for (let i = 0; i < users.length; i++) {
        if (!MEMBER_ROLES.includes(roles[i])) continue;
        const email = String(users[i].getEmail() || "").trim().toLowerCase();
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          members.push({ email: email, role: String(roles[i]) });
        }
      }
      groups.push({ group_email: groupEmail, members: members });
      console.log("Read " + members.length + " active members from " + groupEmail + ".");
    } catch (error) {
      const safeError = String(error).slice(0, 300);
      failedGroups.push({ group_email: groupEmail, error: safeError });
      console.error("Could not read " + groupEmail + ": " + safeError);
    }
  });

  const response = UrlFetchApp.fetch(SUPABASE_SYNC_URL, {
    method: "post",
    contentType: "application/json",
    headers: { "x-gamezeno-sync-secret": secret },
    payload: JSON.stringify({ groups: groups, failed_groups: failedGroups }),
    muteHttpExceptions: true
  });
  const status = response.getResponseCode();
  const responseText = response.getContentText();
  if (status < 200 || status >= 300) {
    throw new Error("Supabase membership sync failed with HTTP " + status + ": " + responseText.slice(0, 500));
  }
  const result = JSON.parse(responseText);
  if (!result.success) throw new Error("Supabase rejected membership sync: " + responseText.slice(0, 500));
  if (!result.complete) console.warn("Partial sync: failed groups remain unavailable for authorization.");
  console.log("Membership sync: " + result.synced_groups.length + "/" + GAMEZENO_GROUP_EMAILS.length +
    " groups, " + result.total_memberships_synced + " memberships.");
  return result;
}

function isDirectMemberOfAnyApprovedGroup(email) {
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    const group = GroupsApp.getGroupByEmail(groupEmail);
    if (group.hasUser(email) && MEMBER_ROLES.includes(group.getRole(email))) return true;
  }
  return false;
}
function testGroupAccess() {
  const checkerEmail = Session.getEffectiveUser().getEmail();
  if (!checkerEmail) throw new Error("Could not read the Google account running this script.");
  const accessible = [];
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    const group = GroupsApp.getGroupByEmail(groupEmail);
    group.hasUser(checkerEmail);
    accessible.push(group.getEmail());
  }
  console.log("Member-list access confirmed for " + accessible.length + "/" + GAMEZENO_GROUP_EMAILS.length + " groups.");
}
function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
function constantTimeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}