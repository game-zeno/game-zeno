/* Reveal the login wordmark only after its logo image is ready. */
(() => {
  const brand = document.querySelector('.member-brand');
  const logo = brand?.querySelector('.member-brand-logo');
  if (!brand || !logo) return;
  const revealWordmark = () => brand.classList.add('logo-loaded');
  if (logo.complete && logo.naturalWidth > 0) {
    revealWordmark();
  } else {
    logo.addEventListener('load', revealWordmark, { once: true });
  }
})();

/*
 * Game Zeno catalogue replica
 * Catalogue titles and sections are transcribed from the public reference page.
 * To keep outbound destinations legitimate, each title opens an official-store search,
 * not third-party game archives or installer mirrors.
 */
const groupNames = [
  "PRE-INSTALLED PC GAMES (A–Z)",
  "CLASSIC GAMES (A–Z)",
  "EMULATOR GAMES (A–Z)"
];
const tabNames = ['ALL GAMES', ...groupNames];
let games = [];
let featured = [];
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const alphabetFilter = document.getElementById('alphabetFilter');
const catalogueTabs = document.getElementById('catalogueTabs');
const catalogueGrid = document.getElementById('catalogueGrid');
const newGamesGrid = document.getElementById('newGamesGrid');
const gameSearch = document.getElementById('gameSearch');
const gameSort = document.getElementById('gameSort');
const gameCount = document.getElementById('gameCount');
const emptyState = document.getElementById('emptyState');
let activeLetter = 'ALL';
let activeGroup = 'ALL GAMES';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function officialDestination(game) {
  return game.customRedirect || null;
}
function getDownloadProvider(href) {
  try {
    const hostname = new URL(href).hostname.toLowerCase().replace(/^www\./, '');
    const matches = Object.entries(downloadSafetyCopyCache || {})
      .filter(([,settings]) => {
        const domain = String(settings.hostDomain || '').toLowerCase().replace(/^www\./, '');
        return domain && (hostname === domain || hostname.endsWith('.' + domain));
      })
      .sort((a,b) => String(b[1].hostDomain || '').length - String(a[1].hostDomain || '').length);
    return matches[0]?.[0] || null;
  } catch (error) { return null; }
}
function openLinkAttrs(game) {
  const href = officialDestination(game);
  if (!href) return 'href="#" aria-disabled="true"';
  const provider = getDownloadProvider(href);
  const safetyEnabled = !!provider || !!game.downloadSafetyEnabled;
  if (safetyEnabled) {
    let host = 'third-party host';
    try { host = new URL(href).hostname; } catch (error) {}
    return 'href="#" role="button" data-download-gate="true" data-download-provider="' +
      escapeHtml(provider || 'custom') + '" data-download-host="' + escapeHtml(host) +
      '" data-download-url="' + escapeHtml(href) + '" data-download-video-id="' +
      escapeHtml(game.downloadSafetyVideoId || '') + '" data-game-title="' +
      escapeHtml(game.title) + '" data-file-size="' + escapeHtml(game.fileSize || '') +
      '" aria-haspopup="dialog" aria-label="Review download safety steps for ' +
      escapeHtml(game.title) + '"';
  }
  return `href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="Open original Game Zeno link for ${escapeHtml(game.title)}"`;
}
/* Mandatory host-specific safety interstitial with video-completion acknowledgement. */
const DOWNLOAD_GUIDE_VIDEO_IDS = {
  datanodes: 'fzGQw2F2nf4',
  filekeeper: 'Xb4l2YNBJF8',
  ublock: 'POj3jDTiOYQ'
};
const downloadSafetyDialog = document.getElementById('downloadSafetyDialog');
const downloadGateProvider = document.getElementById('downloadGateProvider');
const downloadGateHost = document.getElementById('downloadGateHost');
const downloadGateHostVideoWrap = document.getElementById('downloadGateHostVideoWrap');
const downloadGateWatchStatus = document.getElementById('downloadGateWatchStatus');
const downloadGateGame = document.getElementById('downloadGateGame');
const downloadGateSize = document.getElementById('downloadGateSize');
const downloadGateAcknowledge = document.getElementById('downloadGateAcknowledge');
const downloadGateAckLabel = document.getElementById('downloadGateAckLabel');
const downloadGateAckTitle = document.getElementById('downloadGateAckTitle');
const downloadGateProceed = document.getElementById('downloadGateProceed');
const downloadGateCloseTop = document.getElementById('downloadGateCloseTop');
const downloadGateTitle = document.getElementById('downloadGateTitle');
const downloadGateIntro = document.getElementById('downloadGateIntro');
const downloadGateKicker = document.getElementById('downloadGateKicker');
const downloadGateTopline = document.getElementById('downloadGateTopline');
const downloadGateVideoHeading = document.getElementById('downloadGateVideoHeading');
const downloadGateGameLabel = document.getElementById('downloadGateGameLabel');
const downloadGateSizeLabel = document.getElementById('downloadGateSizeLabel');
const downloadGateWarningHeading = document.getElementById('downloadGateWarningHeading');
const downloadGateWarningBody = document.getElementById('downloadGateWarningBody');
const downloadGateReminders = [1,2,3].map(n => document.getElementById('downloadGateReminder'+n));
const downloadGateUblock = document.getElementById('downloadGateUblock');
const downloadGateUblockKicker = document.getElementById('downloadGateUblockKicker');
const downloadGateUblockTitle = document.getElementById('downloadGateUblockTitle');
const downloadGateUblockBody = document.getElementById('downloadGateUblockBody');
const downloadGateUblockLinkLabel = document.getElementById('downloadGateUblockLinkLabel');
const downloadGateAckBody = document.getElementById('downloadGateAckBody');
const downloadGateCancel = document.getElementById('downloadGateCancel');
const downloadGateFootnote = document.getElementById('downloadGateFootnote');
const downloadGateVideoPlayer = document.getElementById('downloadGateHostVideoPlayer');
let pendingGatedDownload = null;
let downloadGatePlayer = null;
let downloadGateVideoUnlocked = false;
let activeDownloadGateVideoId = null;
let activeDownloadGateCopy = null;
let downloadSafetyCopyCache = {};
let downloadSafetyCopyLoadedAt = 0;
let youtubeIframeApiPromise = null;

function loadYouTubeIframeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (youtubeIframeApiPromise) return youtubeIframeApiPromise;
  youtubeIframeApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try { if (typeof previousReady === 'function') previousReady(); }
      finally { resolve(window.YT); }
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      youtubeIframeApiPromise = null;
      reject(new Error('The YouTube player could not be loaded.'));
    };
    document.head.appendChild(script);
  });
  return youtubeIframeApiPromise;
}
function unlockDownloadGateAcknowledgement() {
  if (downloadGateVideoUnlocked) return;
  downloadGateVideoUnlocked = true;
  downloadGateAcknowledge.disabled = false;
  downloadGateAckLabel.classList.remove('download-gate-ack-locked');
  downloadGateAckTitle.textContent = activeDownloadGateCopy?.ackCompleteTitle || 'Walkthrough complete — confirm before continuing.';
  downloadGateWatchStatus.textContent = activeDownloadGateCopy?.videoComplete || 'Video complete. Tick the acknowledgement below, then click Continue to Download.';
}
function showDownloadGateVideoError() {
  downloadGateWatchStatus.textContent = activeDownloadGateCopy?.videoError || 'The walkthrough could not be played inside Game Zeno. Check your browser’s YouTube playback settings and try again. The download will stay locked until the video completes here.';
  downloadGateWatchStatus.classList.add('download-gate-video-error');
}
function clearDownloadGatePlayer() {
  if (downloadGatePlayer) {
    try { downloadGatePlayer.destroy(); } catch (error) {}
    downloadGatePlayer = null;
  }
  if (downloadGateHostVideoWrap) {
    downloadGateHostVideoWrap.innerHTML = '<div id="downloadGateHostVideoPlayer" aria-label="Host download walkthrough video"></div>';
  }
}
function startDownloadGateVideo(videoId) {
  clearDownloadGatePlayer();
  downloadGateWatchStatus.classList.remove('download-gate-video-error');
  activeDownloadGateVideoId = videoId;
  loadYouTubeIframeApi().then(YT => {
    if (!downloadSafetyDialog.open || activeDownloadGateVideoId !== videoId) return;
    const target = document.getElementById('downloadGateHostVideoPlayer');
    if (!target) return;
    downloadGatePlayer = new YT.Player('downloadGateHostVideoPlayer', {
      width: '100%',
      height: '100%',
      videoId,
      playerVars: {
        enablejsapi: 1,
        origin: window.location.origin,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: () => {
          downloadGateWatchStatus.textContent = activeDownloadGateCopy?.videoReady || 'Press play and watch the walkthrough to the end. The acknowledgement unlocks after playback finishes.';
        },
        onStateChange: event => {
          if (event.data === YT.PlayerState.ENDED) {
            unlockDownloadGateAcknowledgement();
          } else if (event.data === YT.PlayerState.PLAYING && !downloadGateVideoUnlocked) {
            downloadGateWatchStatus.textContent = activeDownloadGateCopy?.videoPlaying || 'Keep watching until the video finishes to unlock the acknowledgement.';
          }
        },
        onError: () => { if (downloadSafetyDialog.open && activeDownloadGateVideoId === videoId) showDownloadGateVideoError(); }
      }
    });
  }).catch(() => { if (downloadSafetyDialog.open && activeDownloadGateVideoId === videoId) showDownloadGateVideoError(); });
}
function defaultDownloadSafetyCopy(provider) {
  const defaults = window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS || {};
  return defaults[provider] || defaults.datanodes || {};
}
async function loadDownloadSafetyProfiles(force = false) {
  if (!memberDb) return;
  if (!force && downloadSafetyCopyLoadedAt && Date.now() - downloadSafetyCopyLoadedAt < 60 * 1000 &&
      Object.keys(downloadSafetyCopyCache).length) return;
  try {
    const {data,error} = await memberDb
      .from('download_safety_settings')
      .select('provider,settings');
    if (error) throw error;
    const defaults = window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS || {};
    const profiles = {};
    for (const [provider,settings] of Object.entries(defaults)) profiles[provider] = {...settings};
    for (const row of data || []) {
      const base = defaults[row.provider] || defaults.datanodes || {};
      profiles[row.provider] = {...base, ...(row.settings || {})};
    }
    downloadSafetyCopyCache = profiles;
    downloadSafetyCopyLoadedAt = Date.now();
  } catch (error) {
    console.warn('Could not load custom host profiles; built-in host defaults will be used.',error);
    if (!downloadSafetyCopyLoadedAt) {
      const defaults = window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS || {};
      downloadSafetyCopyCache = Object.fromEntries(Object.entries(defaults).map(([id,settings])=>[id,{...settings}]));
      downloadSafetyCopyLoadedAt = Date.now();
    }
  }
}
async function getDownloadSafetyCopy(provider) {
  await loadDownloadSafetyProfiles();
  const safeProvider = provider && provider !== 'custom' ? provider : 'datanodes';
  return {...defaultDownloadSafetyCopy(safeProvider), ...(downloadSafetyCopyCache[safeProvider] || {})};
}
function applyDownloadSafetyCopy(copy) {
  const setText = (element,value) => { if (element) element.textContent = String(value ?? ''); };
  setText(downloadGateTopline,copy.topline);
  setText(downloadGateKicker,copy.kicker);
  setText(downloadGateTitle,copy.title);
  setText(downloadGateIntro,copy.intro);
  setText(downloadGateVideoHeading,copy.videoHeading);
  setText(downloadGateProvider,copy.providerName);
  downloadGateUblock && (downloadGateUblock.style.display = copy.ublockEnabled === false ? 'none' : 'grid');
  setText(downloadGateGameLabel,copy.gameLabel);
  setText(downloadGateSizeLabel,copy.fileSizeLabel);
  setText(downloadGateWarningHeading,copy.warningHeading);
  setText(downloadGateWarningBody,copy.warningBody);
  copy.reminder1 !== undefined && setText(downloadGateReminders[0],copy.reminder1);
  copy.reminder2 !== undefined && setText(downloadGateReminders[1],copy.reminder2);
  copy.reminder3 !== undefined && setText(downloadGateReminders[2],copy.reminder3);
  if (downloadGateUblock) {
    downloadGateUblock.hidden = copy.ublockEnabled === false;
    const href = String(copy.ublockHref || '/guide.html#ublock-origin').trim();
    downloadGateUblock.href = href.startsWith('/') && !href.startsWith('//') && !href.includes('\\') ? href : '/guide.html#ublock-origin';
  }
  setText(downloadGateUblockKicker,copy.ublockKicker);
  setText(downloadGateUblockTitle,copy.ublockTitle);
  setText(downloadGateUblockBody,copy.ublockBody);
  setText(downloadGateUblockLinkLabel,copy.ublockLinkLabel);
  setText(downloadGateAckBody,copy.ackBody);
  setText(downloadGateAckTitle,copy.ackLockedTitle);
  setText(downloadGateCancel,copy.cancelLabel);
  setText(downloadGateProceed,copy.proceedLabel);
  setText(downloadGateFootnote,copy.footnote);
  if (downloadGateCloseTop) downloadGateCloseTop.setAttribute('aria-label',String(copy.closeLabel || 'Close download safety dialog'));
  const player = document.getElementById('downloadGateHostVideoPlayer');
  if (player) player.setAttribute('aria-label',String(copy.videoPlayerAriaLabel || 'Host download walkthrough video'));
}
async function openDownloadSafetyGate(linkElement) {
  const url = linkElement.dataset.downloadUrl;
  const provider = linkElement.dataset.downloadProvider || 'custom';
  const host = linkElement.dataset.downloadHost || 'third-party host';
  const customVideoId = linkElement.dataset.downloadVideoId || '';
  if (!url) return;
  activeDownloadGateCopy = provider === 'custom'
    ? defaultDownloadSafetyCopy('datanodes')
    : await getDownloadSafetyCopy(provider);
  const copy = activeDownloadGateCopy;
  const videoId = provider === 'custom'
    ? customVideoId
    : copy.tutorialVideoId || DOWNLOAD_GUIDE_VIDEO_IDS[provider] || customVideoId;
  if (!videoId) {
    window.alert(copy.missingVideoAlert || 'This download has no safety walkthrough configured yet. Please contact the Game Zeno administrator.');
    return;
  }
  if (!downloadSafetyDialog || typeof downloadSafetyDialog.showModal !== 'function') {
    window.alert(copy.unsupportedBrowserAlert || 'This browser cannot show the required download safety check. Please update your browser before continuing.');
    return;
  }

  applyDownloadSafetyCopy(copy);
  pendingGatedDownload = {url, provider, opener: linkElement};
  downloadGateHost.textContent = copy.hostDisplayName || host.toUpperCase();
  downloadGateGame.textContent = linkElement.dataset.gameTitle || 'Game listing';
  downloadGateSize.textContent = linkElement.dataset.fileSize || copy.missingSize || 'NOT RECORDED';
  downloadGateAcknowledge.checked = false;
  downloadGateAcknowledge.disabled = true;
  downloadGateProceed.disabled = true;
  downloadGateAckLabel.classList.add('download-gate-ack-locked');
  downloadGateWatchStatus.textContent = copy.videoLoading || 'Loading the host walkthrough…';
  downloadGateWatchStatus.classList.remove('download-gate-video-error');

  downloadGateVideoUnlocked = false;
  clearDownloadGatePlayer();
  applyDownloadSafetyCopy(copy);
  downloadSafetyDialog.showModal();
  startDownloadGateVideo(videoId);
}
function closeDownloadSafetyGate() {
  if (downloadSafetyDialog?.open) downloadSafetyDialog.close();
}
document.addEventListener('click', event => {
  const gatedLink = event.target.closest?.('a[data-download-gate]');
  if (!gatedLink) return;
  event.preventDefault();
  openDownloadSafetyGate(gatedLink);
});
document.getElementById('downloadGateCloseTop')?.addEventListener('click', closeDownloadSafetyGate);
document.getElementById('downloadGateCancel')?.addEventListener('click', closeDownloadSafetyGate);
downloadGateAcknowledge?.addEventListener('change', () => {
  downloadGateProceed.disabled = !downloadGateAcknowledge.checked || !downloadGateVideoUnlocked;
});
downloadGateProceed?.addEventListener('click', () => {
  if (!downloadGateAcknowledge.checked || !downloadGateVideoUnlocked || !pendingGatedDownload) return;
  const destination = pendingGatedDownload.url;
  window.open(destination, '_blank', 'noopener,noreferrer');
  closeDownloadSafetyGate();
});

downloadSafetyDialog?.addEventListener('click', event => {
  if (event.target === downloadSafetyDialog) closeDownloadSafetyGate();
});
downloadSafetyDialog?.addEventListener('close', () => {
  clearDownloadGatePlayer();
  downloadGateAcknowledge.checked = false;
  downloadGateAcknowledge.disabled = true;
  downloadGateProceed.disabled = true;
  downloadGateVideoUnlocked = false;
  downloadGateWatchStatus.classList.remove('download-gate-video-error');
  activeDownloadGateVideoId = null;
  downloadGateAckLabel.classList.add('download-gate-ack-locked');
  const opener = pendingGatedDownload?.opener;
  pendingGatedDownload = null;
  opener?.focus?.();
});

function renderTabs() {
  catalogueTabs.innerHTML = tabNames.map(group => {
    const count = group === 'ALL GAMES' ? games.length : games.filter(game => game.group === group).length;
    return `<button class="category-button ${activeGroup === group ? 'active' : ''}" data-group="${escapeHtml(group)}" aria-pressed="${activeGroup === group}">${escapeHtml(group)} <span>${count}</span></button>`;
  }).join('');
}
function getVisibleGames() {
  const query = gameSearch.value.trim().toLowerCase();
  return games.filter(game => {
    const groupMatch = activeGroup === 'ALL GAMES' || game.group === activeGroup;
    const letterMatch = activeLetter === 'ALL' || game.title.toUpperCase().startsWith(activeLetter);
    const queryMatch = !query || game.title.toLowerCase().includes(query);
    return groupMatch && letterMatch && queryMatch;
  }).sort((a, b) => gameSort.value === 'za'
    ? b.title.localeCompare(a.title)
    : a.title.localeCompare(b.title));
}
function coverImageMarkup(title, className, width = 480) {
  const game = games.find(item => item.title === title || item.baseTitle === title);
  const source = game ? game.cover : '';
  if (!source) return '';
  return `<img class="${escapeHtml(className)}" src="${escapeHtml(source)}" alt="${escapeHtml(title)} cover" loading="lazy" decoding="async">`;
}

function gameCard(game, index) {
  const colours = ['#526f4c', '#7c5c43', '#4e6871', '#7a4e50', '#65734b', '#655a83', '#8a6c3e'];
  const backdrop = game.cover
    ? '<span class="catalogue-backdrop" aria-hidden="true">' + coverImageMarkup(game.title, 'catalogue-backdrop-image', 640) + '</span>'
    : '';
  const initial = game.cover
    ? '<span class="catalogue-initial image-thumb" style="--initial-bg:' + colours[index % colours.length] + '">' + coverImageMarkup(game.title, 'catalogue-cover', 140) + '<span>' + escapeHtml(game.glyph) + '</span></span>'
    : '<span class="catalogue-initial" style="--initial-bg:' + colours[index % colours.length] + '">' + escapeHtml(game.glyph) + '</span>';
  return '<a class="catalogue-card" ' + openLinkAttrs(game) + '>' + backdrop + initial +
    '<span class="catalogue-game-text"><strong title="' + escapeHtml(game.title) + '">' + escapeHtml(game.title) + '</strong><small>' + escapeHtml(game.group.replace(' (A–Z)','').toUpperCase()) + '</small>' + (game.fileSize ? '<span class="game-size-label">SIZE · ' + escapeHtml(game.fileSize) + '</span>' : '') + '</span>' +
    '<span class="catalogue-open" aria-hidden="true">↗</span></a>';
}
function renderAlphabet() {
  const available = new Set(games.filter(game => activeGroup === 'ALL GAMES' || game.group === activeGroup).map(game => game.title[0].toUpperCase()));
  alphabetFilter.innerHTML = `<button class="letter-button ${activeLetter === 'ALL' ? 'active' : ''}" data-letter="ALL">ALL</button>` +
    alphabet.map(letter => `<button class="letter-button ${activeLetter === letter ? 'active' : ''}" data-letter="${letter}" ${available.has(letter) ? '' : 'disabled'}>${letter}</button>`).join('');
}
function renderCatalogue() {
  const result = getVisibleGames();
  gameCount.textContent = String(result.length).padStart(2, '0');
  catalogueGrid.innerHTML = result.map(gameCard).join('');
  emptyState.hidden = result.length !== 0;
  catalogueGrid.hidden = result.length === 0;
  renderTabs();
  renderAlphabet();
}
function renderNewGames() {
  if (!featured.length) {
    newGamesGrid.innerHTML = '<p class="new-games-empty">Newly added games will appear here.</p>';
    return;
  }
  newGamesGrid.innerHTML = featured.map((game, index) => {
    const image = coverImageMarkup(game.title, 'poster-image', 640);
    const gradients = ['linear-gradient(135deg,#9b4641,#28343a)','linear-gradient(135deg,#597f6d,#24353b)','linear-gradient(135deg,#7561a0,#262b3c)','linear-gradient(135deg,#a06d42,#2e3432)','linear-gradient(135deg,#6c598e,#272d3e)','linear-gradient(135deg,#4c7582,#26383c)'];
    return '<a class="new-game-card" ' + openLinkAttrs(game) + '>' +
      '<div class="game-poster" style="--poster:' + gradients[index] + '">' + image +
      '<div class="poster-orb"></div><div class="poster-glyph">' + escapeHtml(game.glyph) + '</div>' +
      '<span class="poster-label">GAME ZENO / NEWLY ADDED</span><strong class="poster-title">' + escapeHtml(game.title.toUpperCase()) + '</strong></div>' +
      '<div class="new-card-info"><div><small>PC GAME / ' + escapeHtml(game.group.replace(' (A–Z)','').toUpperCase()) + '</small><strong>' + escapeHtml(game.title) + '</strong>' + (game.fileSize ? '<span class="game-size-label">SIZE · ' + escapeHtml(game.fileSize) + '</span>' : '') + '</div><span class="round-arrow" aria-hidden="true">↗</span></div></a>';
  }).join('');
}
catalogueTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-group]');
  if (!button) return;
  activeGroup = button.dataset.group;
  activeLetter = 'ALL';
  renderCatalogue();
});
alphabetFilter.addEventListener('click', event => {
  const button = event.target.closest('[data-letter]');
  if (!button || button.disabled) return;
  activeLetter = button.dataset.letter;
  renderCatalogue();
});
gameSearch.addEventListener('input', renderCatalogue);
gameSort.addEventListener('change', renderCatalogue);
document.getElementById('clearFilters').addEventListener('click', () => {
  activeLetter = 'ALL';
  activeGroup = groupNames[0];
  gameSearch.value = '';
  gameSort.value = 'az';
  renderCatalogue();
});
document.getElementById('menuToggle').addEventListener('click', () => {
  const button = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.getElementById('primaryNav').addEventListener('click', event => {
  if (event.target.closest('a')) {
    document.getElementById('primaryNav').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  }
});
const themeToggle = document.getElementById('themeToggle');
function applyTheme(theme, persist = false) {
  const selected = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = selected;
  const isDark = selected === 'dark';
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(!isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    const icon = themeToggle.querySelector('.theme-toggle-icon');
    const label = themeToggle.querySelector('.theme-toggle-label');
    if (icon) icon.textContent = isDark ? '☼' : '☾';
    if (label) label.textContent = isDark ? 'LIGHT MODE' : 'DARK MODE';
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = isDark ? '#080b09' : '#f5f7f5';
  if (persist) {
    try { localStorage.setItem('gamezeno-theme', selected); } catch (error) {}
  }
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('gamezeno-theme') || 'dark'; } catch (error) {}
applyTheme(savedTheme);
themeToggle?.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});

document.getElementById('year').textContent = new Date().getFullYear();
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    gameSearch.focus();
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
  }
});
const CATALOGUE_CACHE_KEY = 'gamezeno-catalogue-cache-v6';
const CATALOGUE_CACHE_TTL_MS = 2 * 60 * 1000;
const CATALOGUE_CACHE_STALE_FALLBACK_MS = 24 * 60 * 60 * 1000;

function readCachedCatalogue() {
  try {
    const value = JSON.parse(localStorage.getItem(CATALOGUE_CACHE_KEY) || 'null');
    if (value && Array.isArray(value.rows) && Number.isFinite(value.cachedAt)) return value;
  } catch (error) {}
  return null;
}
function clearCatalogueCache() {
  try { localStorage.removeItem(CATALOGUE_CACHE_KEY); } catch (error) {}
}
async function getCatalogueRows() {
  const cached = readCachedCatalogue();
  if (cached && Date.now() - cached.cachedAt < CATALOGUE_CACHE_TTL_MS) return cached.rows;
  const { data, error } = await memberDb
    .from('games')
    .select('base_title,display_name,category,thumbnail_url,redirect_url,created_at,updated_at,file_size,download_safety_enabled,download_safety_video_id')
    .order('display_name', { ascending: true });
  if (error) {
    if (cached && Date.now() - cached.cachedAt < CATALOGUE_CACHE_STALE_FALLBACK_MS) return cached.rows;
    throw error;
  }
  const rows = data || [];
  try {
    localStorage.setItem(CATALOGUE_CACHE_KEY, JSON.stringify({ cachedAt: Date.now(), rows }));
  } catch (error) {}
  return rows;
}
async function loadHomepageAnnouncement(){
  try{const {data,error}=await memberDb.from('site_announcement').select('label,title,body,is_published').eq('slot','homepage').maybeSingle();if(error)throw error;const section=document.getElementById('announcements');if(!data||!data.is_published){if(section)section.hidden=true;return;}const label=document.getElementById('announcementLabelText'),title=document.getElementById('announcementTitleText'),body=document.getElementById('announcementBodyText');if(label)label.textContent=data.label||'SITE NOTICE';if(title)title.textContent=data.title||'';if(body)body.textContent=data.body||'';if(section)section.hidden=false;}catch(error){console.warn('Could not load homepage announcement:',error);}
}

async function initializeGameCatalogue() {
  await loadDownloadSafetyProfiles(true);
  const rows = await getCatalogueRows();
  games = rows.map(row => {
    const title = row.display_name || row.base_title;
    return {
      baseTitle: row.base_title,
      title,
      group: groupNames.includes(row.category) ? row.category : groupNames[0],
      sourceIndex: -1,
      cover: row.thumbnail_url || '',
      fileSize: row.file_size || '',
      customRedirect: row.redirect_url || '',
      downloadSafetyEnabled: row.download_safety_enabled === true,
      downloadSafetyVideoId: row.download_safety_video_id || '',
      glyph: title.replace(/^The /i, '')[0] || 'G'
    };
  });
  const hasRealCreationDates = rows.some(row => {
    const timestamp = Date.parse(row.created_at || '');
    return Number.isFinite(timestamp) && timestamp >= Date.UTC(2000, 0, 1);
  });
  if (hasRealCreationDates) {
    featured = [...rows]
      .filter(row => {
        const timestamp = Date.parse(row.created_at || '');
        return Number.isFinite(timestamp) && timestamp >= Date.UTC(2000, 0, 1);
      })
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
      .slice(0, 6)
      .map(row => games.find(game => game.baseTitle === row.base_title))
      .filter(Boolean);
  } else {
    // Restore the exact six-game "NEWLY ADDED PC GAMES" row from the original Google Sites page.
    // Imported legacy records have placeholder 1970 created_at timestamps, so do not infer
    // their original display order from updated_at (which changes whenever an entry is edited).
    const legacyNewlyAddedTitles = [
      'Call of Duty: Modern Warfare 4',
      'Prison Architect',
      'Qliphah in Providences Shadow',
      'Quarantine Zone The Last Check',
      'Slay The Princess',
      'Spider-man: Web of Shadows'
    ];
    const byTitle = new Map(rows.map(row => [String(row.display_name || row.base_title).trim().toLowerCase(), row]));
    featured = legacyNewlyAddedTitles
      .map(title => byTitle.get(title.toLowerCase()))
      .filter(Boolean)
      .map(row => games.find(game => game.baseTitle === row.base_title))
      .filter(Boolean);
  }
  renderNewGames();
  renderCatalogue();
}



// Main-site Google Group membership gate. Catalogue data is fetched only after
// the authenticated Google identity has received a short-lived server-side grant.
const memberGate = document.getElementById('memberGate');
const siteContent = document.getElementById('siteContent');
const memberLoginStatus = document.getElementById('memberLoginStatus');
const memberLoginButton = document.getElementById('memberGoogleLogin');
const memberSignOutButton = document.getElementById('memberSignOut');
const memberConfig = window.GAMEZENO_SUPABASE_CONFIG || {};
let memberDb = null;
let authorizedToken = null;
let pendingAuthorizationToken = null;
let siteCatalogueLoaded = false;
const oauthCallbackQuery = new URLSearchParams(window.location.search);
const oauthCallbackHash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
let adminRedirectPromptPending = oauthCallbackQuery.has('code') || oauthCallbackHash.has('access_token');

function getSafePostLoginDestination() {
  const requested = oauthCallbackQuery.get('returnTo');
  if (!requested || requested.startsWith('//')) return null;
  try {
    const destination = new URL(requested, window.location.origin);
    if (destination.origin !== window.location.origin || destination.pathname !== '/guide.html') return null;
    return destination.pathname + destination.search + destination.hash;
  } catch (error) {
    return null;
  }
}

const adminRedirectDialog = document.getElementById('adminRedirectDialog');
const openAdminDashboardButton = document.getElementById('openAdminDashboard');
const stayOnMainSiteButton = document.getElementById('stayOnMainSite');
let adminRedirectChoiceResolver = null;

function finishAdminRedirectChoice(openDashboard) {
  const resolveChoice = adminRedirectChoiceResolver;
  adminRedirectChoiceResolver = null;
  if (adminRedirectDialog?.open) adminRedirectDialog.close();
  if (resolveChoice) resolveChoice(openDashboard);
}
function askAdminRedirect() {
  if (!adminRedirectDialog || typeof adminRedirectDialog.showModal !== 'function') {
    return Promise.resolve(window.confirm('You signed in with the Game Zeno administrator account. Would you like to open the admin dashboard?'));
  }
  return new Promise(resolve => {
    adminRedirectChoiceResolver = resolve;
    adminRedirectDialog.showModal();
  });
}
openAdminDashboardButton?.addEventListener('click', () => finishAdminRedirectChoice(true));
stayOnMainSiteButton?.addEventListener('click', () => finishAdminRedirectChoice(false));
adminRedirectDialog?.addEventListener('cancel', event => {
  event.preventDefault();
  finishAdminRedirectChoice(false);
});

function memberGateMessage(message, isError = false) {
  memberLoginStatus.textContent = message;
  memberLoginStatus.classList.toggle('is-error', !!isError);
}
function showMemberGate(message, isError = false) {
  siteContent.hidden = true;
  memberGate.hidden = false;
  memberSignOutButton.hidden = true;
  document.body.classList.remove('member-authorized');
  if (message) memberGateMessage(message, isError);
}
async function authorizeMemberSession(session) {
  if (!session?.access_token) {
    authorizedToken = null;
    pendingAuthorizationToken = null;
    showMemberGate('Sign in with the Google account that belongs to one of the approved groups.');
    return;
  }
  const token = session.access_token;
  if (token === authorizedToken || token === pendingAuthorizationToken) return;
  pendingAuthorizationToken = token;
  memberLoginButton.disabled = true;
  memberGateMessage('Checking your Google Group membership…');
  try {
    const { data, error } = await memberDb.functions.invoke('authorize-site-access');
    if (error) throw error;
    if (data?.authorized !== true) {
      clearCatalogueCache();
      const reason = data?.reason;
      await memberDb.auth.signOut();
      const message = reason === 'not_a_group_member'
        ? 'This Google account is not a member of any approved Game Zeno group.'
        : reason === 'google_account_required'
          ? 'Please sign in using Google, not an email/password account.'
          : reason === 'checker_not_configured'
            ? 'The Google Group checker still needs to be configured by the site owner.'
            : 'Access could not be verified. Please try again or contact the site owner.';
      showMemberGate(message, true);
      return;
    }
    const shouldAskAdminRedirect = data?.role === 'admin' && adminRedirectPromptPending;
    adminRedirectPromptPending = false;
    if (shouldAskAdminRedirect) {
      const openDashboard = await askAdminRedirect();
      if (openDashboard) {
        memberGateMessage('Opening the admin dashboard…');
        window.location.assign(window.location.origin + '/admin.html');
        return;
      }
    }

    const postLoginDestination = getSafePostLoginDestination();
    if (postLoginDestination && postLoginDestination !== window.location.pathname + window.location.hash) {
      window.location.replace(postLoginDestination);
      return;
    }

    authorizedToken = token;
    if (!siteCatalogueLoaded) {
      memberGateMessage('Membership confirmed. Loading the catalogue…');
      await initializeGameCatalogue();
      await loadHomepageAnnouncement();
      siteCatalogueLoaded = true;
    }
    memberGate.hidden = true;
    siteContent.hidden = false;
    memberSignOutButton.hidden = false;
    document.body.classList.add('member-authorized');
  } catch (error) {
    showMemberGate('Could not verify membership: ' + (error?.message || String(error)), true);
  } finally {
    if (pendingAuthorizationToken === token) pendingAuthorizationToken = null;
    memberLoginButton.disabled = false;
  }
}
async function beginGoogleMemberLogin() {
  if (!memberDb) {
    memberGateMessage('Site authentication is not configured yet. Please contact the site owner.', true);
    return;
  }
  memberLoginButton.disabled = true;
  memberGateMessage('Redirecting to Google sign-in…');
  const { error } = await memberDb.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: (() => {
        const callback = new URL(window.location.pathname, window.location.origin);
        const destination = getSafePostLoginDestination();
        if (destination) callback.searchParams.set('returnTo', destination);
        return callback.toString();
      })(),
      queryParams: { prompt: 'select_account' }
    }
  });
  if (error) {
    memberGateMessage('Google sign-in failed: ' + error.message, true);
    memberLoginButton.disabled = false;
  }
}
memberLoginButton.addEventListener('click', beginGoogleMemberLogin);
memberSignOutButton.addEventListener('click', async () => {
  clearCatalogueCache();
  siteCatalogueLoaded = false;
  games = [];
  featured = [];
  if (memberDb) await memberDb.auth.signOut();
  authorizedToken = null;
  showMemberGate('You have signed out. Sign in again with an approved group member account.');
});
if (!memberConfig.url || !memberConfig.publishableKey || !window.supabase?.createClient) {
  memberLoginButton.disabled = true;
  memberGateMessage('Google member login is not configured yet. Please contact the site owner.', true);
} else {
  memberDb = window.supabase.createClient(memberConfig.url, memberConfig.publishableKey);
  showMemberGate('Sign in with the Google account that belongs to one of the approved groups.');
  memberDb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') {
      clearCatalogueCache();
      siteCatalogueLoaded = false;
      games = [];
      featured = [];
      authorizedToken = null;
      showMemberGate('You are signed out. Sign in with an approved group member account.');
    } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
      if (event === 'SIGNED_IN') adminRedirectPromptPending = true;
      setTimeout(() => void authorizeMemberSession(session), 0);
    }
  });
  memberDb.auth.getSession().then(({ data, error }) => {
    if (error) {
      showMemberGate('Could not load your sign-in session: ' + error.message, true);
      return;
    }
    if (data.session) void authorizeMemberSession(data.session);
  });
}
