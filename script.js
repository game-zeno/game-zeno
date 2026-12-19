/*
 * Game Zeno catalogue replica
 * Catalogue titles and sections are transcribed from the public reference page.
 * To keep outbound destinations legitimate, each title opens an official-store search,
 * not third-party game archives or installer mirrors.
 */
const sourceGroups = {
  "PRE-INSTALLED PC GAMES (A–Z)": `
007 First Light|7 Days To Die|A Difficult Game About Climbing|A Little to the Left|A Plague's Tale - Innocence|A Plague's Tale - Requiem|Ace Combat 7 - Skies Unknown|Age of Empires|Age of Empires II|Age of Empires III|Age of Empires IV|Alan Wake|Alan Wake 2|Alien Isolation|Amnesia: The Bunker|Armored Core VI - Fires of Rubicon|Assassin's Creed|AC II|AC III|AC IV - Black Flag|Assassin's Creed Black Flag Resynced|AC - Brotherhood|AC - Mirage|AC - Odyssey|AC - Origins|AC - Revelations|AC - Rogue|AC - Shadows|AC - Syndicate|AC - Unity|AC - Valhalla|Assetto Corsa Competizione|Astroneer|Attack on Titan|Attack on Titan 2|Balatro|Baldur's Gate 3|Batman - Arkham Asylum|Batman - Arkham Knight|Battle Realms - Zen Edition|Battlefield 1|Battlefield V|Bendy and the Ink Machine|Bendy and the Dark Revival|BeamNG Drive|Bioshock|Black Myth: Wukong|Blasphemous|Blasphemous 2|Borderlands|Borderlands 2|Brothers - Remake|Bully|Burnout Paradise|Call of Duty|Call of Duty 2|COD - Advanced Warfare|COD - Black Ops|COD - Black Ops II|COD - Black Ops III|COD - Ghosts|COD - Infinite Warfare|COD - Modern Warfare|COD - Modern Warfare 2|COD - Modern Warfare 3|Call of Duty: Modern Warfare 4|COD - World at War (VPN Multiplayer)|COD - WWII|Celeste|Chrono Trigger|Cities Skylines|Cities Skylines II|Civilization V|C&C - Generals Zero Hour|C&C - Red Alert 2|C&C - Red Alert 3|C&C 3 - Tiberium Wars|Company of Heroes|Company of Heroes 2|Company of Heroes 3|Contraband Police|Counter Strike 1.6|Counter Strike - Extreme|Crash Bandicoot 4 - It's About Time|Crimson Desert|Cult of the Lamb|Cuphead|Cyberpunk 2077|Danganronpa - Trigger Happy Havoc|Dark Souls|Dark Souls 2|Dark Souls 3|Dave the Diver|Days Gone|Dead Cells|Dead Island|Dead Island 2|Dead Rising|Dead Rising 2|Dead Rising 3|Dead Rising 4|Dead Space|Dead Space 2|Dead Space 3|Deadpool|Death Stranding - Director's Cut|Death Stranding 2 - On the Beach|Deliver At All Costs|Deltarune|Detroit - Become Human|Devil May Cry 1-3|Devil May Cry 4|Devil May Cry 5|Diablo|Diablo II|Dispatch|Do Not Feed the Monkeys|Don't Starve|DOOM Eternal|Doki Doki Literature Club Plus!|DBZ - Kakarot|Dragon Ball: Sparking! ZERO|Dragon Ball: XenoVerse|Dredge|Driver San Fransisco|Dungreed|Dying Light|Dying Light 2|Dying Light - The Beast|Elden Ring|Euro Truck Simulator 2|Expedition 33|F1 2020|Fable Anniversary|Factorio|Fallout 4|Far Cry|Far Cry 2|Far Cry 3|Far Cry 4|Far Cry 5|Far Cry 6|Far Cry Primal|FIFA 23|FTF - Home Alone|FTF - Northwood Hitchhike|FTF - Carson House|FTF - Ironbark Lookout|FTF - Woodbury Getaway|FNAF|FNAF 2|FNAF 3|FNAF 4|FNAF - Sister Location|FNAF - Security Breach|FNAF - Into the Pit|FF - I-VI Remastered|FF VII Remake Integrade|FF VII Rebirth|Forager|Forza Horizon 6|Frostpunk|Gears Of War|Geometry Dash|Get to Work|Getting Over It with Bennett Foddy|Ghost of Tsushima|God of War|God of War - Ragnarok|GTA III|GTA - Vice City|GTA - San Andreas|GTA IV|GTA V|Hades|Halo - The Master Chief Collection|Happy Game|Harvest Moon - Light of Hope|Harvest Moon - One World|Harvest Moon - The Winds of Anthos|High on Life|Hitman: Blood Money|Hitman: World of Assasination|Hogwarts Legacy|Hollow Knight|Hollow Knight - Silksong|House Flipper|Horizon Forbidden West|Horizon Zero Dawn|Hotline Miami|Hotline Miami 2 - Wrong Number|InZOI|Jump Force|Kingdoms of Amalur Re-Reckoning|Kingdom Come: Deliverance II|Left 4 Dead|Left 4 Dead 2|Legionbound|LEGO City - Undercover|LEGO Marvel Super Heroes|LEGO Star Wars The Complete Saga|Lies Of P|Limbo|Little Nightmares|Little Nightmares II|Little Nightmares III|Life is Strange Remastered|Life is Strange - Before the Storm Remastered|Life is Strange - True Colors|MADDEN NFL 20|Mafia|Mafia II|Mafia III|Manhunt|Manhunt 2|MARVEL vs CAPCOM - Fighting Collection Arcade Classics|Marvel's Guardians of the Galaxy|Marvel's Spider-Man Miles Morales|Marvel's Spider-Man Remastered|Marvel's Spider-Man 2|Max Payne|Max Payne 2|Medal of Honor: Airborne|Medal of Honor (2010)|Metal Gear Rising - Revengeance|Metal Gear Solid V - The Phantom Pain|Metal Gear Solid - Snake Eater|Metaphor: ReFantazio|Microsoft Flight Simulator|Minecraft|Minecraft Dungeons|Minecraft Dungeons II|Minecraft Story Mode|Minecraft Story Mode - Season Two|Mirror's Edge|Monster Hunter Rise: Sunbreak|Mortal Kombat X|MotoGP 26|Mount and Blade Warband|Mount and Blade II - Bannerlord|Mouse: P.I For Hire|Naruto - UNS|Naruto - UNS 2|Naruto - UNS 3|Naruto - UNS 4|NBA 2K14|NBA 2K16|NBA 2K19|NBA 2K23|NBA 2K27|NFS Carbon|NFS Heat|NFS - Hot Pursuit|NFS MW 2005|NFS MW 2012|NFS ProStreet|NFS Rivals|NFS Shift|NFS Underground|NFS Underground 2|NieR Automata|NINJA GAIDEN 2 Black|NINJA GAIDEN 4|NINJA GAIDEN - Ragebound|No, I'm not a Human|Not A Hero|OMORI|One Piece Odyssey|Only Up!|Outlast|Outlast 2|Oxygen Not Included|Papers, Please|Pentiment|Portal|PRAGMATA|Prince of Persia - The Forgotten Sands|Prison Architect|Project Zomboid|Prototype|Prototype 2|Ready or Not|Red Dead Redemption 2|Red Dead Redemption|Resident Evil 0|Resident Evil|Resident Evil 2|Resident Evil 3|Resident Evil 4|Resident Evil 5|Resident Evil 6|Resident Evil 7 - Biohazard|Resident Evil Village|Resident Evil Requiem|Resident Evil - Revelations|Resident Evil Revelations 2|RimWorld|Rise of the Tomb Raider|Schedule I|Sekiro: Shadows Die Twice|Shadow of the Tomb Raider|SIFU|Silent Hill Homecoming|Silent Hill 2|Silent Hill f|Sleeping Dogs|SNK vs. Capcom: SVC Chaos|Sons of the Forest|Spec Ops: The Line|Splinter Cell - Chaos Theory|Stardew Valley|State of Decay|State of Decay 2|STElNS;GATE|Stray|Street Fighter 30th Anniversary Collection|Street Fighter V|Stronghold - Definitive Edition|Stronghold Crusader|Subnautica|Subnautica Below Zero|Suikoden I & II HD Remaster|Tales from the Borderlands|TEKKEN 8|Terraria|Tetris - Forever|The Binding of Isaac|The Evil Within|The Evil Within 2|The Elder Scrolls IV: Oblivion Remastered|The Elder Scrolls V: Skyrim Legendary Edition|The Escapists|The Forest|The House of the Dead (Remake)|The King is Watching|The Last Of Us Part 1|The Last Of Us Part II - Remastered|The Lord of the Rings - The Battle for Middle Earth|The Lord of the Rings - The Battle for Middle Earth II|The NOexistenceN of you AND me|The Precinct|The Sims - Legacy Collection|The Sims 2 - Legacy Collection|The Sims 3|The Sims 4|The Walking Dead - Definitive Edition|The Witcher 3 - Wild Hunt|The Witcher 3 Wild Hunt Remastered|This War of Mine|To the Moon|Tomb Raider|Totally Accurate Battle Simulator|Transformers - Fall of Cybertron|Transformers - War for Cybertron|Ultimate Marvel Vs. Capcom 3|Uncharted - Legacy of Thieves Collection|Undertale|Ultimate Spider-man|Unleaving|Until Then|Warcraft III|Warhammer 40k - Space Marines|Warhammer 40k - Space Marines 2|Watch Dogs|Watch Dogs 2|What Remains of Edith Finch|World War Z - Aftermath|WWE 2K25|Zombie Army - Trilogy
  `,
  "MORE PRE-INSTALLED GAMES": `
Baldi's Basics Plus|Bum Simulator|Heretic + Hexen|IDLE BOSS RUSH|Misao|NEEDY STREAMER OVERLOAD|Qliphah in Providences Shadow|Quarantine Zone The Last Check|Refuted Wind|Slay The Princess|Spider-man: Web of Shadows|Sixty Four|Supermarket Simulator
  `,
  "CLASSIC GAMES (A–Z)": `
Alchemy|Alice Greenfingers|Amazing Adventures: The Lost Tomb|Amazing Adventures 2: Around the World|Amazing Adventures 3: The Caribbean Secret|Amazing Adventures 4: The Forgotten Dynasty|Amazing Adventures 5: Riddle of the Two Knights|AstroPop Deluxe|Bejeweled Deluxe|Bejeweled 2 Deluxe|Bejeweled 3|Bejeweled Blitz|Bejeweled Twist|Bookworm Adventures Deluxe|Bookworm Adventures Volume 2|Bookworm Deluxe|Diner Dash 2 - Restaurant Rescue|Family Feud|Feeding Frenzy|Feeding Frenzy 2: Shipwreck Showdown Deluxe|Peggle Deluxe|Peggle Nights Deluxe - Expanded Edition|Peggle - World Of Warcraft Edition|Plants vs. Zombies|Zuma Deluxe|Zuma's Revenge
  `,
  "EMULATOR GAMES (A–Z)": `
Animal Crossing - New Horizons|Demon Slayer - The Hinokami Chronicles|Fight Night Champions|Kirby's Return to Dream Land|Mario Kart 8 Deluxe|Persona 3 Portable|Persona 4 Golden|Persona 5 Royal|Pokemon Legends - Arceus|Super Mario Bros. Wonder|Super Smash Bros. Ultimate|The Legend Of Zelda - Breath of the Wild
  `
};

const featuredTitles = [
  'Call of Duty: Modern Warfare 4',
  'Prison Architect',
  'Qliphah in Providences Shadow',
  'Quarantine Zone The Last Check',
  'Slay The Princess',
  'Spider-man: Web of Shadows'
];
const groupNames = Object.keys(sourceGroups);
const tabNames = ['ALL GAMES', ...groupNames];
const parseGroup = (group) => sourceGroups[group].split('|').map(s => s.trim()).filter(Boolean);
const games = groupNames.flatMap(group => parseGroup(group).map(title => ({ title, group, glyph: title.replace(/^The /i,'')[0] || 'G' })));
const allTitles = new Set(games.map(game => game.title));
const featured = featuredTitles.map(title => games.find(game => game.title === title)).filter(Boolean);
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
let activeGroup = groupNames[0];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

/*
 * The source page's outbound buttons lead to external game archive hosts.
 * This version keeps the same one-click outbound behavior, but routes visitors
 * to a store search for the named title instead of reproducing archive mirrors.
 */
function officialDestination(game) {
  const title = game.title;
  if (game.group === 'EMULATOR GAMES (A–Z)') {
    return 'https://www.google.com/search?q=' + encodeURIComponent(title + ' official publisher store');
  }
  return 'https://store.steampowered.com/search/?term=' + encodeURIComponent(title);
}
function openLinkAttrs(game) {
  return `href="${officialDestination(game)}" target="_blank" rel="noopener noreferrer" aria-label="Find official store page for ${escapeHtml(game.title)}"`;
}
function renderTabs() {
  catalogueTabs.innerHTML = tabNames.map(group => {
    const count = group === 'ALL GAMES' ? games.length : parseGroup(group).length;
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
function gameCard(game, index) {
  const colours = ['#526f4c', '#7c5c43', '#4e6871', '#7a4e50', '#65734b', '#655a83', '#8a6c3e'];
  return `<a class="catalogue-card" ${openLinkAttrs(game)}>
    <span class="catalogue-initial" style="--initial-bg:${colours[index % colours.length]}">${escapeHtml(game.glyph)}</span>
    <span class="catalogue-game-text"><strong title="${escapeHtml(game.title)}">${escapeHtml(game.title)}</strong><small>${escapeHtml(game.group.replace(' (A–Z)','').toUpperCase())}</small></span>
    <span class="catalogue-open" aria-hidden="true">↗</span>
  </a>`;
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
  newGamesGrid.innerHTML = featured.map((game, index) => `
    <a class="new-game-card" ${openLinkAttrs(game)}>
      <div class="game-poster" style="--poster:${['linear-gradient(135deg,#9b4641,#28343a)','linear-gradient(135deg,#597f6d,#24353b)','linear-gradient(135deg,#7561a0,#262b3c)','linear-gradient(135deg,#a06d42,#2e3432)','linear-gradient(135deg,#6c598e,#272d3e)','linear-gradient(135deg,#4c7582,#26383c)'][index]}">
        <div class="poster-orb"></div><div class="poster-glyph">${escapeHtml(game.glyph)}</div>
        <span class="poster-label">GAME ZENO / NEWLY ADDED</span><strong class="poster-title">${escapeHtml(game.title.toUpperCase())}</strong>
      </div>
      <div class="new-card-info"><div><small>PC GAME / ${escapeHtml(game.group.replace(' (A–Z)','').toUpperCase())}</small><strong>${escapeHtml(game.title)}</strong></div><span class="round-arrow" aria-hidden="true">↗</span></div>
    </a>`).join('');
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
document.getElementById('year').textContent = new Date().getFullYear();
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    gameSearch.focus();
    document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
  }
});
renderNewGames();
renderCatalogue();
