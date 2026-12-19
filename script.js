/*
 * Game Zeno catalogue
 * Replace or extend the entries below with your real catalogue.
 * Add an authorized publisher/store URL in officialUrl to show a source link.
 */
const games = [
  {title:'A Plague Tale: Requiem',category:'Adventure',description:'A cinematic adventure following two siblings through a dangerous world.',officialUrl:'',featured:true,palette:'plague',glyph:'A'},
  {title:'Assassin’s Creed Mirage',category:'Action / Adventure',description:'Explore a richly detailed historic setting in this action-adventure experience.',officialUrl:'',featured:false,palette:'mirage',glyph:'M'},
  {title:'Baldur’s Gate 3',category:'Role-playing',description:'A story-rich role-playing adventure built around choices and exploration.',officialUrl:'',featured:true,palette:'baldur',glyph:'B'},
  {title:'Call of Duty: Modern Warfare',category:'Action',description:'A modern military action game. Check the official publisher page for editions and requirements.',officialUrl:'',featured:false,palette:'duty',glyph:'C'},
  {title:'Cyberpunk 2077',category:'Role-playing',description:'An open-world role-playing adventure set in a futuristic city.',officialUrl:'',featured:true,palette:'cyber',glyph:'C'},
  {title:'Days Gone',category:'Action / Adventure',description:'An open-world survival action adventure.',officialUrl:'',featured:false,palette:'days',glyph:'D'},
  {title:'Dying Light 2',category:'Action / Survival',description:'A first-person action adventure with parkour and survival elements.',officialUrl:'',featured:false,palette:'dying',glyph:'2'},
  {title:'Elden Ring',category:'Action RPG',description:'Explore a vast fantasy world in this action role-playing game.',officialUrl:'',featured:true,palette:'elden',glyph:'E'},
  {title:'F1 24',category:'Racing',description:'A Formula racing experience featuring official teams and drivers.',officialUrl:'',featured:false,palette:'f1',glyph:'F'},
  {title:'Fallout 4',category:'Role-playing',description:'Explore a post-apocalyptic open world and shape your own story.',officialUrl:'',featured:false,palette:'fallout',glyph:'4'},
  {title:'Forza Horizon 5',category:'Racing',description:'An open-world driving experience set in a vibrant landscape.',officialUrl:'',featured:true,palette:'forza',glyph:'5'},
  {title:'God of War',category:'Action / Adventure',description:'A myth-inspired action adventure about a father and son.',officialUrl:'',featured:false,palette:'god',glyph:'G'},
  {title:'Grand Theft Auto V',category:'Action / Open World',description:'An open-world action game set in the city of Los Santos.',officialUrl:'',featured:true,palette:'gta',glyph:'V'},
  {title:'Hades',category:'Action / Roguelike',description:'Battle through the underworld in this fast-paced action game.',officialUrl:'',featured:false,palette:'hades',glyph:'H'},
  {title:'Hogwarts Legacy',category:'Action RPG',description:'Explore a magical world in an open-world action role-playing adventure.',officialUrl:'',featured:false,palette:'hogwarts',glyph:'H'},
  {title:'Hollow Knight',category:'Action / Platformer',description:'Explore a beautifully hand-drawn underground kingdom.',officialUrl:'',featured:false,palette:'hollow',glyph:'H'},
  {title:'It Takes Two',category:'Co-op Adventure',description:'A cooperative adventure designed around two-player teamwork.',officialUrl:'',featured:false,palette:'ittakes',glyph:'2'},
  {title:'Just Cause 4',category:'Action / Open World',description:'An open-world action game built around creative movement and physics.',officialUrl:'',featured:false,palette:'just',glyph:'4'},
  {title:'Mortal Kombat 11',category:'Fighting',description:'A fighting game with cinematic story and competitive modes.',officialUrl:'',featured:false,palette:'mortal',glyph:'11'},
  {title:'Red Dead Redemption 2',category:'Action / Adventure',description:'An open-world western adventure with a detailed story and world.',officialUrl:'',featured:true,palette:'reddead',glyph:'R'},
  {title:'Resident Evil 4',category:'Horror / Action',description:'A survival-horror action adventure.',officialUrl:'',featured:false,palette:'resident',glyph:'4'},
  {title:'Sekiro: Shadows Die Twice',category:'Action',description:'A challenging action adventure set in a reimagined historical Japan.',officialUrl:'',featured:false,palette:'sekiro',glyph:'S'},
  {title:'Stardew Valley',category:'Simulation / RPG',description:'Build a new life, grow a farm, and get to know the local community.',officialUrl:'',featured:false,palette:'stardew',glyph:'S'},
  {title:'The Witcher 3: Wild Hunt',category:'Role-playing',description:'A story-driven fantasy role-playing adventure in a vast open world.',officialUrl:'',featured:true,palette:'witcher',glyph:'W'},
  {title:'Uncharted: Legacy of Thieves',category:'Action / Adventure',description:'A cinematic action-adventure collection.',officialUrl:'',featured:false,palette:'uncharted',glyph:'U'},
  {title:'Valorant',category:'Tactical Shooter',description:'A character-based tactical shooter. Visit the official site for access details.',officialUrl:'',featured:false,palette:'valorant',glyph:'V'},
  {title:'Watch Dogs: Legion',category:'Action / Open World',description:'An open-world action game set in a near-future city.',officialUrl:'',featured:false,palette:'watchdogs',glyph:'W'},
  {title:'The Long Dark',category:'Survival',description:'A thoughtful wilderness survival experience.',officialUrl:'',featured:false,palette:'longdark',glyph:'L'},
  {title:'XCOM 2',category:'Strategy',description:'A turn-based tactical strategy game.',officialUrl:'',featured:false,palette:'xcom',glyph:'X'},
  {title:'Yakuza: Like a Dragon',category:'Role-playing',description:'A story-focused role-playing game set in modern Japan.',officialUrl:'',featured:false,palette:'yakuza',glyph:'Y'},
  {title:'The Elder Scrolls V: Skyrim',category:'Role-playing',description:'Explore a large fantasy world filled with quests and discoveries.',officialUrl:'',featured:false,palette:'skyrim',glyph:'V'}
];

const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const alphabetFilter=document.getElementById('alphabetFilter');
const catalogueGrid=document.getElementById('catalogueGrid');
const newGamesGrid=document.getElementById('newGamesGrid');
const gameSearch=document.getElementById('gameSearch');
const gameSort=document.getElementById('gameSort');
const gameCount=document.getElementById('gameCount');
const emptyState=document.getElementById('emptyState');
const gameDialog=document.getElementById('gameDialog');
let activeLetter='ALL';

const paletteMap={
  plague:'linear-gradient(135deg,#75624f,#282a29)',mirage:'linear-gradient(135deg,#9b7445,#263b3a)',baldur:'linear-gradient(135deg,#794c3b,#222d39)',
  duty:'linear-gradient(135deg,#70756c,#252b2d)',cyber:'linear-gradient(135deg,#b17b32,#4b3039)',days:'linear-gradient(135deg,#5f593d,#26332e)',
  dying:'linear-gradient(135deg,#a45c30,#282c2a)',elden:'linear-gradient(135deg,#8a7144,#272f2c)',f1:'linear-gradient(135deg,#a03f38,#292d34)',
  fallout:'linear-gradient(135deg,#487c80,#28363a)',forza:'linear-gradient(135deg,#579e95,#35445a)',god:'linear-gradient(135deg,#6e7775,#353e47)',
  gta:'linear-gradient(135deg,#8f6348,#344a45)',hades:'linear-gradient(135deg,#a64b29,#36252a)',hogwarts:'linear-gradient(135deg,#776b8c,#293342)',
  hollow:'linear-gradient(135deg,#567b85,#29353b)',ittakes:'linear-gradient(135deg,#967a4c,#374c4b)',just:'linear-gradient(135deg,#588078,#33414a)',
  mortal:'linear-gradient(135deg,#a04d33,#32252a)',reddead:'linear-gradient(135deg,#9c5637,#3b302a)',resident:'linear-gradient(135deg,#65736b,#252c2c)',
  sekiro:'linear-gradient(135deg,#9a5542,#2e3335)',stardew:'linear-gradient(135deg,#70a267,#334d44)',witcher:'linear-gradient(135deg,#8e6741,#34353b)',
  uncharted:'linear-gradient(135deg,#977e54,#344c4f)',valorant:'linear-gradient(135deg,#9b464e,#303036)',watchdogs:'linear-gradient(135deg,#66858b,#292e34)',
  longdark:'linear-gradient(135deg,#758c94,#33434b)',xcom:'linear-gradient(135deg,#688171,#293a3d)',yakuza:'linear-gradient(135deg,#9d4544,#342b37)',skyrim:'linear-gradient(135deg,#767c86,#333943)'
};
const initials=['#526f4c','#7c5c43','#4e6871','#7a4e50','#65734b','#655a83','#8a6c3e'];

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function getOrderedGames(){
  const query=gameSearch.value.trim().toLowerCase();
  return games.filter(game=>{
    const matchesLetter=activeLetter==='ALL'||game.title.toLocaleUpperCase().startsWith(activeLetter);
    const matchesQuery=!query||`${game.title} ${game.category} ${game.description}`.toLowerCase().includes(query);
    return matchesLetter&&matchesQuery;
  }).sort((a,b)=>gameSort.value==='za'?b.title.localeCompare(a.title):a.title.localeCompare(b.title));
}
function gameCard(game,index){
  return `<article class="catalogue-card">
    <span class="catalogue-initial" style="--initial-bg:${initials[index%initials.length]}">${escapeHtml(game.glyph||game.title[0])}</span>
    <div class="catalogue-game-text"><strong title="${escapeHtml(game.title)}">${escapeHtml(game.title)}</strong><small>${escapeHtml(game.category.toUpperCase())}</small></div>
    <button class="catalogue-open" data-game="${escapeHtml(game.title)}" aria-label="View ${escapeHtml(game.title)} details">↗</button>
  </article>`;
}
function renderAlphabet(){
  const available=new Set(games.map(game=>game.title[0].toUpperCase()));
  alphabetFilter.innerHTML=`<button class="letter-button ${activeLetter==='ALL'?'active':''}" data-letter="ALL">ALL</button>`+alphabet.map(letter=>
    `<button class="letter-button ${activeLetter===letter?'active':''}" data-letter="${letter}" ${available.has(letter)?'':'disabled'}>${letter}</button>`
  ).join('');
}
function renderCatalogue(){
  const result=getOrderedGames();
  gameCount.textContent=String(result.length).padStart(2,'0');
  catalogueGrid.innerHTML=result.map(gameCard).join('');
  emptyState.hidden=result.length!==0;
  catalogueGrid.hidden=result.length===0;
  renderAlphabet();
}
function renderNewGames(){
  const featured=games.filter(game=>game.featured).slice(0,3);
  newGamesGrid.innerHTML=featured.map(game=>`
    <article class="new-game-card">
      <div class="game-poster" style="--poster:${paletteMap[game.palette]||'linear-gradient(135deg,#62736b,#28343a)'}">
        <div class="poster-orb"></div><div class="poster-glyph">${escapeHtml(game.glyph||game.title[0])}</div>
        <span class="poster-label">GAME ZENO / FEATURED</span><strong class="poster-title">${escapeHtml(game.title.toUpperCase())}</strong>
      </div>
      <div class="new-card-info"><div><small>PC GAME / ${escapeHtml(game.category.toUpperCase())}</small><strong>${escapeHtml(game.title)}</strong></div><button class="round-arrow" data-game="${escapeHtml(game.title)}" aria-label="View ${escapeHtml(game.title)} details">↗</button></div>
    </article>`).join('');
}
function openGame(title){
  const game=games.find(item=>item.title===title);
  if(!game)return;
  document.getElementById('dialogTitle').textContent=game.title;
  document.getElementById('dialogDescription').textContent=game.description;
  document.getElementById('dialogMeta').innerHTML=`<span>PC GAME</span><span>${escapeHtml(game.category.toUpperCase())}</span>`;
  document.getElementById('dialogArt').style.background=paletteMap[game.palette]||'linear-gradient(120deg,#314934,#121c1d)';
  const link=document.getElementById('officialLink');
  const hint=document.getElementById('dialogHint');
  if(game.officialUrl){link.href=game.officialUrl;link.hidden=false;hint.hidden=true;}
  else{link.hidden=true;hint.hidden=false;}
  gameDialog.showModal();
}

alphabetFilter.addEventListener('click',event=>{
  const button=event.target.closest('[data-letter]');
  if(!button||button.disabled)return;
  activeLetter=button.dataset.letter;
  renderCatalogue();
});
gameSearch.addEventListener('input',renderCatalogue);
gameSort.addEventListener('change',renderCatalogue);
catalogueGrid.addEventListener('click',event=>{
  const button=event.target.closest('[data-game]');
  if(button)openGame(button.dataset.game);
});
newGamesGrid.addEventListener('click',event=>{
  const button=event.target.closest('[data-game]');
  if(button)openGame(button.dataset.game);
});
document.getElementById('clearFilters').addEventListener('click',()=>{
  activeLetter='ALL';gameSearch.value='';gameSort.value='az';renderCatalogue();
});
document.getElementById('menuToggle').addEventListener('click',()=>{
  const button=document.getElementById('menuToggle');
  const nav=document.getElementById('primaryNav');
  const open=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));
  button.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
document.getElementById('primaryNav').addEventListener('click',event=>{
  if(event.target.closest('a')){
    document.getElementById('primaryNav').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded','false');
  }
});
document.getElementById('year').textContent=new Date().getFullYear();
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){
    event.preventDefault();gameSearch.focus();
    document.getElementById('library').scrollIntoView({behavior:'smooth'});
  }
});
renderNewGames();
renderCatalogue();
