/* Member-only Player Guide access and navigation. */
(() => {
  'use strict';
  const gate = document.getElementById('playerGate');
  const content = document.getElementById('playerContent');
  const login = document.getElementById('playerGoogleLogin');
  const status = document.getElementById('playerLoginStatus');
  const signout = document.getElementById('playerSignOut');
  const config = window.GAMEZENO_SUPABASE_CONFIG || {};
  const themeToggle = document.getElementById('playerThemeToggle');
  const year = document.getElementById('guideYear');
  if (year) year.textContent = String(new Date().getFullYear());

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  }
  function applyTheme(theme, persist = false) {
    const selected = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = selected;
    const dark = selected === 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(!dark));
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      const icon = themeToggle.querySelector('.theme-toggle-icon');
      const label = themeToggle.querySelector('.theme-toggle-label');
      if (icon) icon.textContent = dark ? '☼' : '☾';
      if (label) label.textContent = dark ? 'LIGHT MODE' : 'DARK MODE';
    }
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = dark ? '#0b0e11' : '#f2f5f3';
    if (persist) {
      try { localStorage.setItem('gamezeno-theme', selected); } catch (_) {}
    }
  }
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('gamezeno-theme') || 'dark'; } catch (_) {}
  applyTheme(savedTheme);
  themeToggle?.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });

  const menuButton = document.getElementById('playerMenuToggle');
  const nav = document.getElementById('playerNav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  });

  function showGate(message, isError = false) {
    content.hidden = true;
    gate.hidden = false;
    if (message) setStatus(message, isError);
  }
  function showContent() {
    gate.hidden = true;
    content.hidden = false;
    document.body.classList.add('member-authorized');
  }
  if (!config.url || !config.publishableKey || !window.supabase?.createClient) {
    login.disabled = true;
    setStatus('Site authentication is not configured. Please contact the site owner.', true);
    return;
  }

  const db = window.supabase.createClient(config.url, config.publishableKey);
  let approvedToken = null;
  let pendingToken = null;
  async function authorize(session) {
    const token = session?.access_token;
    if (!token) {
      approvedToken = null;
      pendingToken = null;
      document.body.classList.remove('member-authorized');
      showGate('Sign in with the Google account that belongs to an approved Game Zeno group.');
      return;
    }
    if (token === approvedToken || token === pendingToken) return;
    pendingToken = token;
    login.disabled = true;
    setStatus('Checking your Google Group membership…');
    try {
      const { data, error } = await db.functions.invoke('authorize-site-access');
      if (error) throw error;
      if (data?.authorized !== true) {
        await db.auth.signOut();
        const message = data?.reason === 'not_a_group_member'
          ? 'This Google account is not a member of an approved Game Zeno group.'
          : 'Access could not be verified. Please try again or contact the site owner.';
        showGate(message, true);
        return;
      }
      approvedToken = token;
      showContent();
    } catch (error) {
      showGate('Could not verify membership: ' + (error?.message || String(error)), true);
    } finally {
      if (pendingToken === token) pendingToken = null;
      login.disabled = false;
    }
  }

  login.addEventListener('click', async () => {
    login.disabled = true;
    setStatus('Redirecting to Google sign-in…');
    const { error } = await db.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/guide.html',
        queryParams: { prompt: 'select_account' }
      }
    });
    if (error) {
      setStatus('Google sign-in failed: ' + error.message, true);
      login.disabled = false;
    }
  });
  signout.addEventListener('click', async () => {
    signout.disabled = true;
    await db.auth.signOut();
    approvedToken = null;
    document.body.classList.remove('member-authorized');
    signout.disabled = false;
    showGate('You have signed out. Sign in again with an approved group member account.');
  });

  db.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      approvedToken = null;
      document.body.classList.remove('member-authorized');
      showGate('You are signed out. Sign in with an approved group member account.');
    } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
      setTimeout(() => void authorize(session), 0);
    }
  });
  showGate('Sign in with the Google account that belongs to one of the approved groups.');
  db.auth.getSession().then(({ data, error }) => {
    if (error) {
      showGate('Could not load your sign-in session: ' + error.message, true);
      return;
    }
    void authorize(data.session);
  });
})();