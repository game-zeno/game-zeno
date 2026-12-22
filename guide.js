/* Player Guide uses the main site's existing Supabase session; no second login flow. */
(() => {
  'use strict';
  const gate = document.getElementById('playerGate');
  const content = document.getElementById('playerContent');
  const status = document.getElementById('playerLoginStatus');
  const config = window.GAMEZENO_SUPABASE_CONFIG || {};
  const themeToggle = document.getElementById('playerThemeToggle');
  const year = document.getElementById('guideYear');
  if (year) year.textContent = String(new Date().getFullYear());

  function setStatus(message, isError = false) {
    if (!status) return;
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
    if (content) content.hidden = true;
    if (gate) gate.hidden = false;
    if (message) setStatus(message, isError);
  }
  function showContent() {
    if (gate) gate.hidden = true;
    if (content) content.hidden = false;
    document.body.classList.add('member-authorized');
    if (window.location.hash) {
      let targetId = window.location.hash.slice(1);
      try { targetId = decodeURIComponent(targetId); } catch (_) {}
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
      });
    }
  }
  function returnToMainLogin() {
    const destination = '/guide.html' + (window.location.hash || '');
    window.location.replace('/?returnTo=' + encodeURIComponent(destination));
  }

  if (!config.url || !config.publishableKey || !window.supabase?.createClient) {
    showGate('Game Zeno authentication could not be loaded. Return to the main site and try again.', true);
    return;
  }

  // createClient uses Supabase's same default storage key as the main page,
  // so both routes read and update one browser session.
  const db = window.supabase.createClient(config.url, config.publishableKey);
  let approvedToken = null;
  let pendingToken = null;

  async function authorizeSharedSession(session) {
    const token = session?.access_token;
    if (!token) {
      approvedToken = null;
      pendingToken = null;
      showGate('You are being sent to the main Game Zeno sign-in. You only need to sign in there once.');
      returnToMainLogin();
      return;
    }
    if (token === approvedToken || token === pendingToken) return;
    pendingToken = token;
    showGate('Checking your existing Game Zeno membership…');
    try {
      const { data, error } = await db.functions.invoke('authorize-site-access');
      if (error) throw error;
      if (data?.authorized !== true) {
        approvedToken = null;
        await db.auth.signOut();
        showGate('This session is not authorised for the Player Guide. Returning you to the main site sign-in.', true);
        returnToMainLogin();
        return;
      }
      approvedToken = token;
      showContent();
    } catch (error) {
      showGate('Could not verify your Game Zeno session: ' + (error?.message || String(error)), true);
    } finally {
      if (pendingToken === token) pendingToken = null;
    }
  }

  db.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      approvedToken = null;
      document.body.classList.remove('member-authorized');
      showGate('Your Game Zeno session has ended. Returning to the main site sign-in.');
      returnToMainLogin();
    } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION') {
      setTimeout(() => void authorizeSharedSession(session), 0);
    }
  });
  showGate('Checking your existing Game Zeno session…');
  db.auth.getSession().then(({ data, error }) => {
    if (error) {
      showGate('Could not load your Game Zeno session: ' + error.message, true);
      return;
    }
    void authorizeSharedSession(data.session);
  });
})();
