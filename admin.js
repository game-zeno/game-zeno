(()=>{'use strict';
const ADMIN='gamezeno888@gmail.com',cfg=window.GAMEZENO_SUPABASE_CONFIG||{},$=id=>document.getElementById(id);
const state={db:null,user:null,games:[],checks:new Map(),current:null,mode:'edit',busy:false,manualSafety:false,downloadCopySettings:{}};
const loginPanel=$('loginPanel'),app=$('adminApp');
function msg(el,s,bad=false){el.textContent=s||'';el.classList.toggle('error',!!bad);}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function slug(s){return s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||'cover';}
function downloadProvider(url){try{const host=new URL(url).hostname.toLowerCase().replace(/^www\./,'');if(host==='datanodes.to'||host.endsWith('.datanodes.to'))return'datanodes';if(host==='filekeeper.net'||host.endsWith('.filekeeper.net'))return'filekeeper';}catch(e){}return'';}
function parseYouTubeVideoId(value){const raw=String(value||'').trim();if(!raw)return'';if(/^[A-Za-z0-9_-]{11}$/.test(raw))return raw;try{const u=new URL(raw);let id='';if(u.hostname==='youtu.be'||u.hostname.endsWith('.youtu.be'))id=u.pathname.split('/').filter(Boolean)[0]||'';else if(u.hostname==='youtube.com'||u.hostname.endsWith('.youtube.com')||u.hostname==='youtube-nocookie.com'||u.hostname.endsWith('.youtube-nocookie.com')){id=u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/)?.[1]||'';}return/^[A-Za-z0-9_-]{11}$/.test(id)?id:'';}catch(e){return'';}}
function syncDownloadSafetyControls(){const provider=downloadProvider($('gameRedirect').value.trim()),box=$('downloadSafetyEnabled'),note=$('downloadSafetyModeNote'),video=$('downloadSafetyVideoId');if(provider){box.checked=true;box.disabled=true;video.value='';video.disabled=true;video.placeholder='Fixed host walkthrough selected automatically';note.textContent=(provider==='datanodes'?'DataNodes':'FileKeeper')+' is automatically protected with its matching walkthrough. The custom video field is not used.';}else{box.disabled=false;video.disabled=false;video.placeholder='https://youtu.be/XXXXXXXXXXX';box.checked=state.manualSafety;note.textContent='For another provider, enable the popup and add a matching walkthrough below.';}}

const DOWNLOAD_COPY_GROUPS = [
  {title:'01 / POPUP HEADER & INTRO',fields:[
    {key:'providerName',label:'Provider label',rows:1,max:80},
    {key:'hostDisplayName',label:'Host name shown below provider label',rows:1,max:120},
    {key:'topline',label:'Top line',rows:1,max:160},
    {key:'closeLabel',label:'Close button accessible label',rows:1,max:120},
    {key:'kicker',label:'Small section label',rows:1,max:120},
    {key:'title',label:'Popup heading',rows:1,max:160},
    {key:'intro',label:'Introductory paragraph',rows:3,max:900}
  ]},
  {title:'02 / VIDEO WALKTHROUGH',fields:[
    {key:'videoHeading',label:'Video section heading',rows:1,max:120},
    {key:'videoPlayerAriaLabel',label:'Video player accessible label',rows:1,max:160},
    {key:'videoLoading',label:'Loading message',rows:2,max:300},
    {key:'videoReady',label:'Ready / not yet playing message',rows:3,max:500},
    {key:'videoPlaying',label:'While video is playing',rows:2,max:350},
    {key:'videoComplete',label:'After video finishes',rows:2,max:350},
    {key:'videoError',label:'Video playback error message',rows:3,max:700}
  ]},
  {title:'03 / FILE CHECKS & IMPORTANT NOTES',fields:[
    {key:'gameLabel',label:'Game listing label',rows:1,max:80},
    {key:'fileSizeLabel',label:'Expected file size label',rows:1,max:100},
    {key:'missingSize',label:'Text when no size is recorded',rows:1,max:80},
    {key:'warningHeading',label:'Important warning heading',rows:1,max:160},
    {key:'warningBody',label:'Important warning text',rows:4,max:1200},
    {key:'reminder1',label:'Important note 1',rows:2,max:500},
    {key:'reminder2',label:'Important note 2',rows:2,max:500},
    {key:'reminder3',label:'Important note 3',rows:2,max:500}
  ]},
  {title:'04 / uBLOCK ORIGIN SUGGESTION',fields:[
    {key:'ublockEnabled',label:'Show the uBlock Origin suggestion',type:'checkbox'},
    {key:'ublockKicker',label:'Suggestion small label',rows:1,max:120},
    {key:'ublockTitle',label:'Suggestion heading',rows:1,max:160},
    {key:'ublockBody',label:'Suggestion description',rows:3,max:800},
    {key:'ublockLinkLabel',label:'Suggestion link text',rows:1,max:120},
    {key:'ublockHref',label:'Suggestion destination (same-site path)',rows:1,max:240}
  ]},
  {title:'05 / CHECKBOX ACKNOWLEDGEMENT & BUTTONS',fields:[
    {key:'ackLockedTitle',label:'Checkbox heading before video completes',rows:2,max:300},
    {key:'ackCompleteTitle',label:'Checkbox heading after video completes',rows:2,max:300},
    {key:'ackBody',label:'Checkbox acknowledgement text',rows:4,max:1000},
    {key:'cancelLabel',label:'Cancel button text',rows:1,max:80},
    {key:'proceedLabel',label:'Continue button text',rows:1,max:100},
    {key:'footnote',label:'Popup footer note',rows:3,max:700}
  ]},
  {title:'06 / BROWSER FALLBACK MESSAGES',fields:[
    {key:'missingVideoAlert',label:'Missing walkthrough message',rows:3,max:500},
    {key:'unsupportedBrowserAlert',label:'Unsupported browser message',rows:3,max:500}
  ]}
];

async function loadDownloadCopySettings(){
  const defaults=window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS||{};
  const {data,error}=await state.db.from('download_safety_settings').select('provider,settings');
  if(error)throw error;
  const rows=new Map((data||[]).map(row=>[row.provider,row.settings||{}]));
  for(const provider of ['datanodes','filekeeper']){
    state.downloadCopySettings[provider]={...(defaults[provider]||{}),...(rows.get(provider)||{})};
  }
  $('downloadCopyProvider').value='datanodes';
  renderDownloadCopyFields();
  msg($('downloadCopyStatus'),'Popup wording loaded. Choose a provider, edit the text, then save.');
}

function captureDownloadCopyForm(){
  const provider=$('downloadCopyProvider').value;
  const values={...(state.downloadCopySettings[provider]||{})};
  $('downloadCopyFields').querySelectorAll('[data-copy-key]').forEach(control=>{
    values[control.dataset.copyKey]=control.type==='checkbox'?control.checked:control.value;
  });
  state.downloadCopySettings[provider]=values;
  return values;
}

function renderDownloadCopyFields(){
  const provider=$('downloadCopyProvider').value;
  const values=state.downloadCopySettings[provider]||{};
  const container=$('downloadCopyFields');
  container.replaceChildren();
  DOWNLOAD_COPY_GROUPS.forEach((group,index)=>{
    const details=document.createElement('details');
    details.className='download-copy-group';
    details.open=index===0;
    const summary=document.createElement('summary');
    summary.textContent=group.title;
    details.append(summary);
    const grid=document.createElement('div');
    grid.className='download-copy-grid';
    group.fields.forEach(field=>{
      const wrapper=document.createElement('div');
      wrapper.className='download-copy-field'+(field.type==='checkbox'?' is-checkbox':'');
      if(field.type==='checkbox'){
        const label=document.createElement('label');
        label.className='download-copy-checkbox';
        const input=document.createElement('input');
        input.type='checkbox';
        input.checked=values[field.key]!==false;
        input.dataset.copyKey=field.key;
        const text=document.createElement('span');
        text.textContent=field.label;
        label.append(input,text);
        wrapper.append(label);
      }else{
        const label=document.createElement('label');
        label.className='field-label';
        label.textContent=field.label;
        const control=field.key==='ublockHref'?document.createElement('input'):document.createElement('textarea');
        if(control.tagName==='INPUT')control.type='text';
        else control.rows=field.rows||2;
        control.className='field-input download-copy-control';
        control.maxLength=field.max||1200;
        control.value=values[field.key]??'';
        control.dataset.copyKey=field.key;
        label.htmlFor='downloadCopy_'+field.key;
        control.id='downloadCopy_'+field.key;
        wrapper.append(label,control);
        if(field.key==='ublockHref'){
          const help=document.createElement('small');
          help.className='download-copy-help';
          help.textContent='Use a path beginning with /, for example /guide.html#ublock-origin.';
          wrapper.append(help);
        }
      }
      grid.append(wrapper);
    });
    details.append(grid);
    container.append(details);
  });
}

function restoreDownloadCopyDefaults(){
  const provider=$('downloadCopyProvider').value;
  const defaults=window.GAMEZENO_DOWNLOAD_COPY_DEFAULTS||{};
  state.downloadCopySettings[provider]={...(defaults[provider]||{})};
  renderDownloadCopyFields();
  msg($('downloadCopyStatus'),'Default wording loaded into the editor. Click Save Popup Copy to publish it.');
}

async function saveDownloadCopySettings(){
  const provider=$('downloadCopyProvider').value;
  const button=$('saveDownloadCopy');
  button.disabled=true;
  msg($('downloadCopyStatus'),'Saving '+(provider==='datanodes'?'DataNodes':'FileKeeper')+' popup wording…');
  try{
    const settings=captureDownloadCopyForm();
    for(const [key,value] of Object.entries(settings)){
      if(typeof value==='string'&&value.length>1600)throw Error('One of the text fields is too long. Keep each field under 1,600 characters.');
    }
    const href=String(settings.ublockHref||'').trim();
    if(settings.ublockEnabled&&(!href.startsWith('/')||href.startsWith('//')||href.includes('\\')||/[\\s]/.test(href))){
      throw Error('The uBlock destination must be a same-site path beginning with /, such as /guide.html#ublock-origin.');
    }
    settings.ublockHref=href;
    const {error}=await state.db.from('download_safety_settings').upsert({
      provider,
      settings,
      updated_at:new Date().toISOString(),
      updated_by:state.user?.id||null
    },{onConflict:'provider'});
    if(error)throw error;
    state.downloadCopySettings[provider]=settings;
    msg($('downloadCopyStatus'),(provider==='datanodes'?'DataNodes':'FileKeeper')+' popup wording saved. It will appear the next time the popup opens.');
  }catch(error){
    msg($('downloadCopyStatus'),error.message||'Could not save popup wording.',true);
  }finally{
    button.disabled=false;
  }
}

function when(s){return s?new Date(s).toLocaleString():'—';}
function label(s){return({working:'WORKING',not_found:'NOT FOUND',blocked:'BLOCKED / REVIEW',server_error:'SERVER ERROR',timeout:'TIMED OUT',error:'CHECK ERROR',unchecked:'NOT CHECKED',no_link:'NO LINK'})[s]||'NOT CHECKED';}
function health(g){return !g.redirect_url?'no_link':(g.link_status_override||state.checks.get(g.base_title)?.status||'unchecked');}
function needsReview(s){return['blocked','server_error','timeout','error'].includes(s);}
function configured(){const ok=!!(cfg.url&&cfg.publishableKey&&window.supabase?.createClient);$('setupHint').textContent=ok?'Only the authorised administrator email is allowed. Supabase manages your login session.':'Supabase setup pending: set the Project URL and public publishable key in supabase-config.js.';$('loginButton').disabled=!ok;return ok;}
function showLogin(){loginPanel.hidden=false;app.hidden=true;$('connectionState').textContent='SIGNED OUT';}
function showApp(){loginPanel.hidden=true;app.hidden=false;$('connectionState').textContent='ADMIN CONNECTED';$('signedInEmail').textContent=state.user.email;}
async function loadGames(){const {data,error}=await state.db.from('games').select('*').order('display_name');if(error)throw error;state.games=data||[];$('totalCount').textContent=state.games.length;renderList();renderDashboard();}
async function loadChecks(){const {data,error}=await state.db.from('link_checks').select('*').order('checked_at',{ascending:false}).limit(5000);if(error)throw error;state.checks.clear();for(const x of data||[])if(!state.checks.has(x.base_title))state.checks.set(x.base_title,x);renderDashboard();}
async function enter(session){const user=session?.user;if(!user)return;if((user.email||'').toLowerCase()!==ADMIN){await state.db.auth.signOut();showLogin();msg($('loginStatus'),'This account is not authorised for the admin dashboard.',true);return;}state.user=user;showApp();try{await loadGames();await loadChecks();}catch(e){msg($('scanStatus'),'Could not load Supabase data: '+e.message,true);}try{await loadDownloadCopySettings();}catch(e){msg($('downloadCopyStatus'),'Could not load popup wording: '+e.message,true);}}
function renderList(){const q=$('adminSearch').value.trim().toLowerCase(),list=$('gameList');list.replaceChildren();const rows=state.games.filter(g=>g.display_name.toLowerCase().includes(q)||g.base_title.toLowerCase().includes(q));for(const g of rows){const b=document.createElement('button');b.type='button';b.className='game-item'+(state.current?.base_title===g.base_title?' active':'');b.dataset.game=g.base_title;if(g.thumbnail_url){const img=document.createElement('img');img.loading='lazy';img.alt='';img.src=g.thumbnail_url;img.onerror=()=>{const f=document.createElement('span');f.className='mini-cover';f.textContent=g.display_name[0]||'G';img.replaceWith(f);};b.append(img);}else{const f=document.createElement('span');f.className='mini-cover';f.textContent=g.display_name[0]||'G';b.append(f);}const span=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=g.display_name;small.textContent=g.category+(g.file_size?' · '+g.file_size:'')+((g.download_safety_enabled||downloadProvider(g.redirect_url))?' · SAFETY GATE':'');span.append(strong,small);b.append(span);list.append(b);}if(!rows.length)list.textContent='No games found.';}
function renderDashboard(){const c={working:0,not_found:0,review:0,unchecked:0};for(const g of state.games){const s=health(g);if(s==='working')c.working++;else if(s==='not_found')c.not_found++;else if(s==='unchecked'||s==='no_link')c.unchecked++;else if(needsReview(s))c.review++;}$('workingCount').textContent=c.working;$('notFoundCount').textContent=c.not_found;$('reviewCount').textContent=c.review;$('uncheckedCount').textContent=c.unchecked;const times=[...state.checks.values()].map(x=>x.checked_at).filter(Boolean).sort();$('checkedAt').textContent=times.length?'LAST CHECK: '+when(times[times.length-1]):'NOT CHECKED YET';const filter=$('healthFilter').value;const rows=state.games.filter(g=>{const s=health(g);return filter==='all'||(filter==='not_found'&&s==='not_found')||(filter==='review'&&needsReview(s))||(filter==='working'&&s==='working')||(filter==='unchecked'&&s==='unchecked')||(filter==='no_link'&&s==='no_link');});$('healthTable').innerHTML=rows.length?rows.map(g=>{const x=state.checks.get(g.base_title),s=health(g);return'<tr><td>'+esc(g.display_name)+'</td><td>'+(g.redirect_url?'<a href="'+esc(g.redirect_url)+'" target="_blank" rel="noopener noreferrer">'+esc(g.redirect_url)+'</a>':'No destination')+(x?.detail?'<div class="table-detail">'+esc(x.detail)+'</div>':'')+'</td><td><span class="status-pill status-'+s+'">'+label(s)+'</span></td><td>'+(x?.http_status??'—')+'</td><td>'+when(x?.checked_at)+'</td></tr>';}).join(''):'<tr><td colspan="5" class="table-empty">No games in this filter.</td></tr>';$('checkAllLinks').disabled=state.busy;$('checkAllLinks').textContent=state.busy?'CHECKING LINKS + SIZES…':'CHECK ALL '+state.games.length+' LINKS + SIZES ↻';}
function preview(){const src=$('gameImage').value.trim(),img=$('coverPreview'),fallback=$('coverFallback');img.classList.remove('show');img.removeAttribute('src');fallback.hidden=false;if(src){img.onload=()=>{img.classList.add('show');fallback.hidden=true;};img.onerror=()=>{img.classList.remove('show');fallback.hidden=false;};img.src=src;}}
function selectGame(id){const g=state.games.find(x=>x.base_title===id);if(!g)return;state.current=g;state.mode='edit';state.manualSafety=!!g.download_safety_enabled;$('selectedTitle').textContent=g.display_name;$('selectedGroup').textContent=g.category;$('gameName').value=g.display_name;$('gameImage').value=g.thumbnail_url||'';$('gameRedirect').value=g.redirect_url||'';$('downloadSafetyEnabled').checked=state.manualSafety;$('downloadSafetyVideoId').value=g.download_safety_video_id||'';syncDownloadSafetyControls();$('linkStatusOverride').value=g.link_status_override||'';$('categoryFieldWrap').hidden=true;$('cancelAddGame').hidden=true;$('saveButton').textContent='SAVE CHANGES ↗';$('selectedMeta').textContent='CATALOGUE ID: '+g.base_title+' · LINK: '+label(health(g))+' · SIZE: '+(g.file_size||'NOT AVAILABLE YET');$('emptyEditor').hidden=true;$('editForm').hidden=false;$('coverUpload').value='';preview();renderList();msg($('editorStatus'),'');}
function beginAddGame(){if(state.busy)return;state.current=null;state.mode='add';state.manualSafety=false;$('selectedTitle').textContent='ADD NEW GAME';$('selectedGroup').textContent='NEW CATALOGUE ENTRY';$('gameName').value='';$('gameCategory').value='PRE-INSTALLED PC GAMES (A–Z)';$('gameImage').value='';$('gameRedirect').value='';$('downloadSafetyEnabled').checked=false;$('downloadSafetyVideoId').value='';syncDownloadSafetyControls();$('linkStatusOverride').value='';$('categoryFieldWrap').hidden=false;$('cancelAddGame').hidden=false;$('saveButton').textContent='ADD GAME ＋';$('selectedMeta').textContent='A new catalogue record will be added to Supabase and the public site.';$('emptyEditor').hidden=true;$('editForm').hidden=false;$('coverUpload').value='';preview();renderList();msg($('editorStatus'),'Add a title, choose its category, and optionally provide a cover and destination.');}
function updateProgress(done,total,sizesFound=0){$('progressPanel').hidden=false;$('progressLabel').textContent='Checked '+done+' of '+total+' games · '+sizesFound+' sizes found';$('progressValue').textContent=Math.round(done/Math.max(1,total)*100)+'%';$('progressFill').style.width=(done/Math.max(1,total)*100)+'%';}
async function checkAll(){if(state.busy)return;state.busy=true;renderDashboard();msg($('scanStatus'),'Checking destination pages for link health and verified file sizes…');const total=state.games.length,batch=40;let done=0,sizesFound=0;try{for(let offset=0;offset<total;offset+=batch){const {data,error}=await state.db.functions.invoke('check-game-links',{body:{offset,limit:batch}});if(error)throw error;if(!data||!Array.isArray(data.results))throw Error('Unexpected link-check response.');for(const r of data.results)state.checks.set(r.base_title,r);sizesFound+=Number(data.sizesFound)||0;done+=data.results.length;updateProgress(done,total,sizesFound);msg($('scanStatus'),'Checking download pages… '+done+' / '+total+' games · '+sizesFound+' sizes found so far.');renderDashboard();}await loadGames();await loadChecks();updateProgress(total,total,state.games.filter(g=>!!g.file_size).length);const n=[...state.checks.values()].filter(x=>x.status==='not_found').length;const sized=state.games.filter(g=>!!g.file_size).length;msg($('scanStatus'),'Scan complete: '+sized+' games have a verified download size. '+n+' links are marked NOT FOUND; blocked or inconclusive pages were left without a size.');}catch(e){msg($('scanStatus'),'Scan stopped after '+done+' of '+total+': '+e.message,true);}finally{state.busy=false;renderDashboard();}}
async function save(e){e.preventDefault();const isNew=state.mode==='add';if(!isNew&&!state.current)return;const b=$('saveButton');b.disabled=true;msg($('editorStatus'),isNew?'Adding game…':'Saving game changes…');try{const name=$('gameName').value.trim(),redirect=$('gameRedirect').value.trim(),category=isNew?$('gameCategory').value:state.current.category,safetyProvider=downloadProvider(redirect),safetyVideoInput=$('downloadSafetyVideoId').value.trim(),safetyVideoId=parseYouTubeVideoId(safetyVideoInput);if(safetyVideoInput&&!safetyVideoId)throw Error('Enter a valid YouTube video URL or 11-character video ID.');if(state.manualSafety&&!safetyProvider&&!safetyVideoId)throw Error('Add a host-specific YouTube walkthrough when enabling the safety popup for another provider.');if(!name)throw Error('Game name is required.');if(name.length>120)throw Error('Game name must be 120 characters or fewer.');if(isNew&&state.games.some(g=>g.base_title.trim().toLowerCase()===name.toLowerCase()||g.display_name.trim().toLowerCase()===name.toLowerCase()))throw Error('A game with this name already exists.');if(redirect&&!['http:','https:'].includes(new URL(redirect).protocol))throw Error('Redirect must use HTTP or HTTPS.');if(isNew&&!['PRE-INSTALLED PC GAMES (A–Z)','MORE PRE-INSTALLED GAMES','CLASSIC GAMES (A–Z)','EMULATOR GAMES (A–Z)'].includes(category))throw Error('Choose a valid catalogue category.');const originalImage=isNew?'':String(state.current.thumbnail_url||'').trim();let image=$('gameImage').value.trim();const f=$('coverUpload').files[0];if(f){if(!['image/png','image/jpeg','image/webp','image/gif','image/avif'].includes(f.type)||f.size>5242880)throw Error('Choose a PNG/JPG/WEBP/GIF/AVIF image no larger than 5 MB.');const path=slug(isNew?name:state.current.base_title)+'/'+Date.now()+'-'+slug(f.name);const {error}=await state.db.storage.from('game-covers').upload(path,f,{upsert:false,contentType:f.type});if(error)throw error;image=state.db.storage.from('game-covers').getPublicUrl(path).data.publicUrl;}const imageChanged=isNew?!!image:(image!==originalImage);if(imageChanged&&image&&!/^https?:\/\//i.test(image))throw Error('Thumbnail URL must begin with HTTP or HTTPS.');const previousRedirect=isNew?'':(state.current.redirect_url||'');const linkChanged=!isNew&&redirect!==previousRedirect;let data,error;if(isNew){const result=await state.db.from('games').insert({base_title:name,display_name:name,category,thumbnail_url:image,redirect_url:redirect,download_safety_enabled:state.manualSafety,download_safety_video_id:safetyVideoId||null}).select().single();data=result.data;error=result.error;}else{const updates={display_name:name,redirect_url:redirect,download_safety_enabled:state.manualSafety,download_safety_video_id:safetyVideoId||null};if(imageChanged)updates.thumbnail_url=image;if(linkChanged)Object.assign(updates,{file_size:null,file_size_bytes:null,file_size_label:null,file_size_checked_at:null});const result=await state.db.from('games').update(updates).eq('base_title',state.current.base_title).select().single();data=result.data;error=result.error;}if(error)throw error;if(isNew){state.games.push(data);state.games.sort((a,b)=>a.display_name.localeCompare(b.display_name));state.mode='edit';state.current=data;}else{const i=state.games.findIndex(g=>g.base_title===data.base_title);if(i<0)throw Error('The saved game could not be found in the current list.');state.games[i]=data;state.current=data;}state.manualSafety=!!data.download_safety_enabled;$('selectedTitle').textContent=data.display_name;$('selectedGroup').textContent=data.category;$('downloadSafetyEnabled').checked=state.manualSafety;$('downloadSafetyVideoId').value=data.download_safety_video_id||'';syncDownloadSafetyControls();$('categoryFieldWrap').hidden=true;$('cancelAddGame').hidden=true;$('saveButton').textContent='SAVE CHANGES ↗';$('gameName').value=data.display_name;$('gameImage').value=data.thumbnail_url||'';$('gameRedirect').value=data.redirect_url||'';$('coverUpload').value='';$('selectedMeta').textContent='CATALOGUE ID: '+data.base_title+' · LINK: '+label(health(data));preview();renderList();renderDashboard();const needsSizeCheck=!!redirect&&(isNew||linkChanged||!data.file_size);if(needsSizeCheck){msg($('editorStatus'),'Saved. Checking the download page for its file size…');try{const {data:scanData,error:scanError}=await state.db.functions.invoke('check-game-links',{body:{base_title:data.base_title}});if(scanError)throw scanError;if(!scanData||!Array.isArray(scanData.results)||!scanData.results.length)throw Error('The size checker did not return a result for this game.');const {data:refreshed,error:refreshError}=await state.db.from('games').select('*').eq('base_title',data.base_title).single();if(refreshError)throw refreshError;state.current=refreshed;const savedIndex=state.games.findIndex(g=>g.base_title===refreshed.base_title);if(savedIndex>=0)state.games[savedIndex]=refreshed;const checked=scanData.results[0];state.checks.set(checked.base_title,checked);$('selectedMeta').textContent='CATALOGUE ID: '+refreshed.base_title+' · LINK: '+label(health(refreshed))+' · SIZE: '+(refreshed.file_size||'NOT AVAILABLE YET');renderList();renderDashboard();msg($('editorStatus'),refreshed.file_size?'Saved. Verified file size: '+refreshed.file_size+'.':'Saved, but the download host did not provide a verifiable file size. The size was left blank rather than guessed.');}catch(checkError){msg($('editorStatus'),'Game saved, but the automatic size check failed: '+checkError.message,true);}}else{msg($('editorStatus'),isNew?'Game added successfully. It is now included in the live catalogue.':'Saved. The public site reads the updated record from Supabase.');}}catch(err){msg($('editorStatus'),err.message,true);}finally{b.disabled=false;}}
async function logout(){await state.db.auth.signOut();state.user=null;state.current=null;state.games=[];state.checks.clear();showLogin();}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();const b=$('loginButton');b.disabled=true;msg($('loginStatus'),'Signing in…');try{if(!configured())throw Error('Supabase is not configured.');const {data,error}=await state.db.auth.signInWithPassword({email:$('loginEmail').value.trim(),password:$('loginPassword').value});if(error)throw error;if((data.user?.email||'').toLowerCase()!==ADMIN){await state.db.auth.signOut();throw Error('This email is not authorised.');}await enter(data.session);}catch(err){msg($('loginStatus'),err.message,true);}finally{$('loginPassword').value='';b.disabled=!configured();}});
$('logoutButton').addEventListener('click',logout);$('addGameButton').addEventListener('click',beginAddGame);$('cancelAddGame').addEventListener('click',()=>{if(state.current)selectGame(state.current.base_title);else{$('editForm').hidden=true;$('emptyEditor').hidden=false;$('categoryFieldWrap').hidden=true;$('cancelAddGame').hidden=true;state.mode='edit';msg($('editorStatus'),'');}});$('adminSearch').addEventListener('input',renderList);$('gameList').addEventListener('click',e=>{const b=e.target.closest('[data-game]');if(b)selectGame(b.dataset.game);});$('gameImage').addEventListener('input',preview);$('gameRedirect').addEventListener('input',syncDownloadSafetyControls);$('downloadSafetyEnabled').addEventListener('change',()=>{if(!$('downloadSafetyEnabled').disabled)state.manualSafety=$('downloadSafetyEnabled').checked;});$('coverUpload').addEventListener('change',()=>{const f=$('coverUpload').files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$('coverPreview').src=r.result;$('coverPreview').classList.add('show');$('coverFallback').hidden=true;};r.readAsDataURL(f);});$('restoreCover').addEventListener('click',()=>{if(!state.current)return;$('gameImage').value=state.current.thumbnail_url||'';$('coverUpload').value='';preview();});$('editForm').addEventListener('submit',save);$('healthFilter').addEventListener('change',renderDashboard);$('checkAllLinks').addEventListener('click',checkAll);$('downloadCopyProvider').addEventListener('change',()=>{captureDownloadCopyForm();renderDownloadCopyFields();msg($('downloadCopyStatus'),'Editing '+($('downloadCopyProvider').value==='datanodes'?'DataNodes':'FileKeeper')+' wording.');});$('restoreDownloadCopyDefaults').addEventListener('click',restoreDownloadCopyDefaults);$('saveDownloadCopy').addEventListener('click',saveDownloadCopySettings);
if(configured()){state.db=window.supabase.createClient(cfg.url,cfg.publishableKey);state.db.auth.getSession().then(({data})=>{if(data.session)enter(data.session);});}else msg($('loginStatus'),'Waiting for Supabase project URL and public publishable key.',true);
})();