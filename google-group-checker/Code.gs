const GAMEZENO_GROUP_EMAILS = [
  "game-zeno-pc-games@googlegroups.com",
  "gzpcgames@googlegroups.com",
  "preinstalledgamezeno@googlegroups.com",
  "prebundlegz@googlegroups.com",
  "prebundlegamezeno@googlegroups.com"
];
const SECRET_PROPERTY_NAME = "GAMEZENO_SHARED_SECRET";
const MEMBER_ROLES = [
  GroupsApp.Role.OWNER,
  GroupsApp.Role.MANAGER,
  GroupsApp.Role.MEMBER
];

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

    const member = isDirectMemberOfAnyApprovedGroup(email);
    return jsonResponse({ ok: true, member });
  } catch (error) {
    // Fail closed if any of the approved group member lists cannot be checked.
    console.error("Game Zeno group membership check failed: " + String(error));
    return jsonResponse({ ok: false, error: "membership_check_unavailable" });
  }
}

function isDirectMemberOfAnyApprovedGroup(email) {
  const inaccessible = [];
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    try {
      const group = GroupsApp.getGroupByEmail(groupEmail);
      if (group.hasUser(email)) {
        const role = group.getRole(email);
        if (MEMBER_ROLES.includes(role)) return true;
      }
    } catch (error) {
      inaccessible.push(groupEmail);
    }
  }
  if (inaccessible.length) {
    throw new Error("Member-list access unavailable for: " + inaccessible.join(", "));
  }
  return false;
}

function testGroupAccess() {
  const checkerEmail = Session.getEffectiveUser().getEmail();
  if (!checkerEmail) {
    throw new Error("Could not read the Google account running this script.");
  }
  const accessible = [];
  for (const groupEmail of GAMEZENO_GROUP_EMAILS) {
    const group = GroupsApp.getGroupByEmail(groupEmail);
    // hasUser also verifies the script owner can query the group's member list.
    group.hasUser(checkerEmail);
    accessible.push(group.getEmail());
  }
  console.log("Member-list access confirmed for " + accessible.length + "/" + GAMEZENO_GROUP_EMAILS.length + " groups.");
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function constantTimeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
