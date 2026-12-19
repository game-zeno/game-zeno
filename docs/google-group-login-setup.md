# Game Zeno Google Group login setup

The main website uses Google sign-in through Supabase and checks direct membership in **any one** of these Google Groups before the catalogue is loaded:

- `game-zeno-pc-games@googlegroups.com`
- `gzpcgames@googlegroups.com`
- `preinstalledgamezeno@googlegroups.com`
- `prebundlegz@googlegroups.com`
- `prebundlegamezeno@googlegroups.com`

The checker uses Google Apps Script's Groups service to test direct membership. It never returns the group member list. The account that owns/deploys the script must be permitted to view each group's member list.

## 1. Create the Google Apps Script checker

1. Sign in to Google with an account that owns/manages the groups or is allowed to view their member lists.
2. Open [Google Apps Script](https://script.google.com/create).
3. Copy `google-group-checker/Code.gs` into the editor.
4. In **Project Settings → Script properties**, add:
   - Property: `GAMEZENO_SHARED_SECRET`
   - Value: a long random secret (at least 32 characters). Keep it private.
5. Enable **Show "appsscript.json" manifest file** in Project Settings and use `google-group-checker/appsscript.json`.
6. Run `testGroupAccess` once and approve the Google Groups permission. It should report that all five groups are accessible. Do not deploy until all five can be checked.
7. Choose **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Deploy and copy the Web app URL ending in `/exec`.

The script only returns whether an email is a direct OWNER, MANAGER or MEMBER of at least one approved group. It does not return member addresses or which group matched. It fails closed if it cannot check group membership.

## 2. Configure Google OAuth in Supabase

1. In [Supabase Auth → Providers → Google](https://supabase.com/dashboard/project/yaqlpisehmpspwklbnmf/auth/providers), enable Google.
2. Create a Google OAuth **Web application** client in Google Cloud Console.
3. Add this authorised redirect URI:
   `https://yaqlpisehmpspwklbnmf.supabase.co/auth/v1/callback`
4. Paste the Google OAuth client ID and client secret into Supabase's Google provider settings and save.
5. In [Supabase Auth URL Configuration](https://supabase.com/dashboard/project/yaqlpisehmpspwklbnmf/auth/url-configuration), set the Site URL to `https://game-zeno.vercel.app/` and allow that redirect URL.

## 3. Add Edge Function secrets

In [Supabase Edge Function Secrets](https://supabase.com/dashboard/project/yaqlpisehmpspwklbnmf/settings/functions), add:

- `GOOGLE_GROUP_CHECK_URL` = the Apps Script Web App `/exec` URL.
- `GOOGLE_GROUP_CHECK_SECRET` = the same random secret stored in Apps Script Script properties.

Never add the shared secret or Google OAuth client secret to public JavaScript or this repository.

## 4. Apply the database policy and deploy

After the OAuth provider and Apps Script endpoint are configured, apply `supabase/migrations/20261220030000_google_group_site_access.sql` and deploy the `authorize-site-access` Edge Function. The migration removes anonymous reads from the game catalogue and permits reads only for the admin or accounts with current group-membership grants.

Merge `feature/google-group-member-login` into `main` so Vercel publishes the gate only after these backend settings are ready.

## Membership semantics

The checker tests **direct membership** in any of the five listed groups. Nested group membership, pending invitations, pending requests, and banned users do not count.
