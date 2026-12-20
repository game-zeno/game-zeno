const GAMEZENO_GROUP_EMAILS = [
  "game-zeno-pc-games@googlegroups.com",
  "gzpcgames@googlegroups.com",
  "preinstalledgamezeno@googlegroups.com",
  "prebundlegz@googlegroups.com",
  "prebundlegamezeno@googlegroups.com"
];
// This group supports single-address checks but its full member list is currently
// unavailable through GroupsApp, so do not enumerate it during scheduled syncs.
const BULK_SYNC_GROUP_EMAILS = [
  "gzpcgames@googlegroups.com",
  "preinstalledgamezeno@googlegroups.com",
  "prebundlegz@googlegroups.com",
  "prebundlegamezeno@googlegroups.com"
];
const SECRET_PROPERTY_NAME = "GAMEZENO_SHARED_SECRET";
const SUPABASE_SYNC_URL = "https://yaqlpisehmpspwklbnmf.supabase.co/functions/v1/sync-google-group-members";
const MEMBER_ROLES = [GroupsApp.Role.OWNER, GroupsApp.Role.MANAGER, GroupsApp.Role.MEMBER];

// Google Groups can apply a wider burst window to large member-list reads.
 // Leave a 3-second gap between service calls and use a longer retry schedule.
let LAST_GROUPS_READ_AT = 0;
function groupsReadWithBackoff_(label, callback) {
  let lastError = null;
  const retryDelays = [5000, 10000, 20000];
  for (let attempt = 0; attempt < 4; attempt++) {
    const waitMs = 3000 - (Date.now() - LAST_GROUPS_READ_AT);
    if (waitMs > 0) Utilities.sleep(waitMs);
    try {
      const result = callback();
      LAST_GROUPS_READ_AT = Date.now();
      return result;
    } catch (error) {
      LAST_GROUPS_READ_AT = Date.now();
      lastError = error;
      const message = String(error);
      const burstLimited = /too many times in a short time|try Utilities\.sleep/i.test(message);
      if (!burstLimited || attempt === 3) {
        throw new Error(label + " failed: " + message);
      }
      const retryDelay = retryDelays[attempt];
      console.warn(label + " was burst-limited. Retrying after " + retryDelay + " ms.");
      Utilities.sleep(retryDelay);
    }
  }
  throw lastError || new Error(label + " failed.");
}

/** Existing single-user endpoint retained as a safe transition fallback. */
function doPost(e) {
  try {
    const body = JSON.parse(e && e.postData && e.postData.contents ? e.postData.contents : "{}");
    const expected = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY_NAME) || "";
    const supplied = String(body.secret || "");
    if (!expected || !constantTimeEqual(expected, supplied)) {
      return jsonResponse({ ok: false, error: "unauthorised" });
    }
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: "invalid_email" });
    }
    const groupEmail = String(body.groupEmail || "").trim().toLowerCase();
    if (groupEmail && !GAMEZENO_GROUP_EMAILS.includes(groupEmail)) {
      return jsonResponse({ ok: false, error: "invalid_group" });
    }
    const member = groupEmail
      ? isDirectMemberOfGroup(email, groupEmail)
      : isDirectMemberOfAnyApprovedGroup(email);
    return jsonResponse({ ok: true, member: member });
  } catch (error) {
    console.error("Game Zeno group membership check failed: " + String(error));
    return jsonResponse({ ok: false, error: "membership_check_unavailable" });
  }
}

/** Run once manually. Replaces the old hourly trigger and performs an immediate sync. */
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

/** Bulk-syncs four groups; the primary group is checked per user at login. */
function syncApprovedGroupMembers() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error("Another membership synchronization is already running. Try again after it finishes.");
  }
  try {
    const secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY_NAME) || "";
    if (!secret) throw new Error("Missing Script Property: " + SECRET_PROPERTY_NAME);

    const groups = [];
    const failedGroups = [];

    BULK_SYNC_GROUP_EMAILS.forEach(function(groupEmail) {
      try {
        const group = groupsReadWithBackoff_("Get group " + groupEmail, function() {
          return GroupsApp.getGroupByEmail(groupEmail);
        });
        const users = groupsReadWithBackoff_("Read members of " + groupEmail, function() {
          return group.getUsers();
        });
        const roles = users.length
          ? groupsReadWithBackoff_("Read member roles of " + groupEmail, function() {
              return group.getRoles(users);
            })
          : [];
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

    // The primary group cannot currently be bulk-enumerated through GroupsApp.
    // Record the skip explicitly; logins check a single address with hasUser().
    failedGroups.push({
      group_email: "game-zeno-pc-games@googlegroups.com",
      error: "Bulk roster read paused after repeated GroupsApp throttling. This group is verified per user during login."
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
    if (!result.complete) {
      const deferred = (result.failed_groups || []).map(function(item) {
        return item.group_email;
      }).join(", ");
      console.warn("Partial membership roster sync: " + result.synced_groups.length +
        " bulk groups synchronized. Deferred or failed groups: " + deferred + ".");
    }
    console.log("Membership sync: " + result.synced_groups.length + "/" + BULK_SYNC_GROUP_EMAILS.length +
      " bulk groups, " + result.total_memberships_synced + " memberships. " +
      "game-zeno-pc-games@googlegroups.com is checked per user at login.");
    return result;
  } finally {
    lock.releaseLock();
  }
}

function isDirectMemberOfGroup(email, groupEmail) {
  if (!GAMEZENO_GROUP_EMAILS.includes(groupEmail)) return false;
  const group = groupsReadWithBackoff_("Get group " + groupEmail, function() {
    return GroupsApp.getGroupByEmail(groupEmail);
  });
  // hasUser performs a targeted membership check and avoids getUsers(), which
  // is repeatedly throttled for this one large Google Group.
  return groupsReadWithBackoff_("Check member in " + groupEmail, function() {
    return group.hasUser(email);
  });
}

function isDirectMemberOfAnyApprovedGroup(email) {
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    if (isDirectMemberOfGroup(email, groupEmail)) return true;
  }
  return false;
}

function testGroupAccess() {
  const checkerEmail = Session.getEffectiveUser().getEmail();
  if (!checkerEmail) throw new Error("Could not read the Google account running this script.");
  const accessible = [];
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    const group = groupsReadWithBackoff_("Get group " + groupEmail, function() {
      return GroupsApp.getGroupByEmail(groupEmail);
    });
    groupsReadWithBackoff_("Test member-list access for " + groupEmail, function() {
      return group.hasUser(checkerEmail);
    });
    accessible.push(group.getEmail());
  }
  console.log("Member-list access confirmed for " + accessible.length + "/" + GAMEZENO_GROUP_EMAILS.length + " groups.");
}


/**
 * Imports a Google Groups CSV export of the primary group into Supabase.
 *
 * Before running:
 * 1. Export the Members list for game-zeno-pc-games@googlegroups.com from Google Groups.
 * 2. Upload the CSV to your Google Drive.
 * 3. In Apps Script > Project Settings > Script properties, add:
 *    GAMEZENO_PRIMARY_GROUP_CSV_FILE_ID = <the uploaded Drive file ID>
 *
 * This makes the exported roster a timestamped Supabase membership snapshot.
 * It does not add or remove members in Google Groups.
 */
function syncPrimaryGroupRosterFromDriveCsv() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    throw new Error("Another membership synchronization is already running. Try again after it finishes.");
  }

  try {
    const secret = PropertiesService.getScriptProperties().getProperty(SECRET_PROPERTY_NAME) || "";
    if (!secret) throw new Error("Missing Script Property: " + SECRET_PROPERTY_NAME);

    const fileId = PropertiesService.getScriptProperties()
      .getProperty("GAMEZENO_PRIMARY_GROUP_CSV_FILE_ID") || "";
    if (!fileId) {
      throw new Error("Set GAMEZENO_PRIMARY_GROUP_CSV_FILE_ID in Apps Script Project Settings > Script properties.");
    }

    const file = DriveApp.getFileById(fileId);
    const csvText = file.getBlob().getDataAsString("UTF-8");
    const members = parsePrimaryGroupRosterCsv_(csvText);

    if (members.length < 1) {
      throw new Error("No valid member email addresses were found in the CSV. No Supabase data was changed.");
    }
    if (members.length > 50000) {
      throw new Error("The CSV contains more than 50,000 members; refusing to import it.");
    }

    console.log("Importing " + members.length + " unique direct members from Drive file: " + file.getName());

    const response = UrlFetchApp.fetch(SUPABASE_SYNC_URL, {
      method: "post",
      contentType: "application/json",
      headers: { "x-gamezeno-sync-secret": secret },
      payload: JSON.stringify({
        groups: [{
          group_email: "game-zeno-pc-games@googlegroups.com",
          members: members
        }],
        failed_groups: []
      }),
      muteHttpExceptions: true
    });

    const status = response.getResponseCode();
    const responseText = response.getContentText();
    if (status < 200 || status >= 300) {
      throw new Error("Supabase roster import failed with HTTP " + status + ": " + responseText.slice(0, 500));
    }

    const result = JSON.parse(responseText);
    if (!result.success || !result.synced_groups ||
        !result.synced_groups.some(function(item) {
          return item.group_email === "game-zeno-pc-games@googlegroups.com" &&
            item.member_count === members.length;
        })) {
      throw new Error("Supabase did not confirm the complete primary-group snapshot: " + responseText.slice(0, 700));
    }

    console.log("Primary group snapshot saved to Supabase: " + members.length + " members.");
    console.log("The snapshot is timestamped and can be used by the site membership cache.");
    return result;
  } finally {
    lock.releaseLock();
  }
}

/** Parse the Groups CSV export and retain only direct individual member emails. */
function parsePrimaryGroupRosterCsv_(csvText) {
  const rows = parseCsvRows_(csvText);
  if (!rows.length) return [];

  const header = rows[0].map(function(value) { return String(value || "").trim().toLowerCase(); });
  const emailIndex = header.findIndex(function(value) { return /email|e-mail|address/i.test(value); });
  const roleIndex = header.findIndex(function(value) { return /role/i.test(value); });
  const hasHeader = emailIndex >= 0;
  const startAt = hasHeader ? 1 : 0;
  const unique = new Map();

  for (let i = startAt; i < rows.length; i++) {
    const row = rows[i];
    let rawEmail = emailIndex >= 0 ? row[emailIndex] : "";
    if (!rawEmail) {
      rawEmail = row.find(function(value) {
        return /^[^\\s@,;<>]+@[^\\s@,;<>]+\\.[^\\s@,;<>]+$/.test(String(value || "").trim());
      }) || "";
    }

    const email = String(rawEmail || "").trim().replace(/^mailto:/i, "").toLowerCase();
    if (!/^[^\\s@,;<>]+@[^\\s@,;<>]+\\.[^\\s@,;<>]+$/.test(email)) continue;
    if (email === "game-zeno-pc-games@googlegroups.com" || email.endsWith("@googlegroups.com")) continue;

    const roleText = roleIndex >= 0 ? String(row[roleIndex] || "").trim().toUpperCase() : "MEMBER";
    if (roleText.includes("BANNED")) continue;
    let role = "MEMBER";
    if (roleText.includes("OWNER")) role = "OWNER";
    else if (roleText.includes("MANAGER")) role = "MANAGER";
    unique.set(email, role);
  }

  return Array.from(unique.entries()).map(function(entry) {
    return { email: entry[0], role: entry[1] };
  });
}

/** RFC-4180-style CSV row parser with quoted commas and escaped quotes. */
function parseCsvRows_(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\\r") {
      cell += ch;
    }
  }

  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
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