'use strict';
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const key='sipnayan.v1', names=['Kiko','Tala','Pawi'];
let db={kids:[],active:0,voice:true,fx:true,music:false,mute:false},failed=false;
try{db=JSON.parse(localStorage.getItem(key))||db}catch{failed=true}
let kid=db.kids[db.active],page=kid?'home':db.lang?'new':'lang',age=4,avatar=0,locked=false,timer,notice;
const t=(en,fil)=>db.lang==='fil'?fil:en;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const btn=(action,label,cls='')=>`<button type="button" data-a="${action}" class="${cls}">${label}</button>`;
const icon=(a,s,label)=>`<button data-a="${a}" aria-label="${label}">${s}</button>`;
const grid=s=>`<div class="grid">${s}</div>`;
function toast(s){clearTimeout(notice);$('#toast').textContent=s;notice=setTimeout(()=>$('#toast').textContent='',2100)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db));failed=false}catch{failed=true;toast(t('Storage full. Progress unsaved.','Hindi na-save ang laro.'))}
}
function pet(i=0,m=''){
 const k=i===0,a=i===1,c=k?'#696fa0':a?'#bf7848':'#63d6a4';
 const side=x=>`<g transform="translate(${x?200:0} 0) scale(${x?-1:1} 1)">
 ${k?'<path fill="#c37b89" d="M52 68Q16 55 5 91Q16 113 45 90"/>':a?'<ellipse cx="37" cy="56" rx="28" ry="35" fill="#ffba94"/>':'<path fill="#329e82" d="M66 114Q14 108 17 147Q53 151 66 114"/>'}
 </g>`;
 return `<svg viewBox="0 0 200 172" role="img" aria-label="${names[i]}" class="pet ${m==='yay'?'yay':''}" fill="${c}" stroke="#162144" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
 ${side(0)+side(1)}
 <path fill="#ffd543" d="M55 119L100 166L145 119Z"/>
 <rect x="30" y="26" width="140" height="119" rx="60"/>
 ${k?'<path fill="#ffecc4" d="M62 46Q12 51 35 9Q-26 49 46 70ZM138 46Q188 51 165 9Q226 49 154 70Z"/><path d="M70 34Q84 5 111 14L101 23Q124 19 132 36" />':''}
 ${a?'<g fill="#ffdc94"><circle cx="69" cy="78" r="35"/><circle cx="131" cy="78" r="35"/></g>':''}
 ${i===2?'<path fill="#329e82" stroke="none" d="M82 37L100 30L118 37L111 52H89Z"/>':''}
 <g class="eyes">${[69,131].map(x=>m==='yay'?`<path fill="none" d="M${x-12} 81q12 -20 24 0"/>`:`<ellipse cx="${x}" cy="78" rx="${a?24:15}" ry="${a?26:19}" fill="#19203b"/><circle fill="white" stroke="none" cx="${x-4}" cy="71" r="6"/>`).join('')}</g>
 <g stroke="none" fill="#ff9980"><ellipse cx="51" cy="104" rx="10" ry="6"/><ellipse cx="149" cy="104" rx="10" ry="6"/></g>
 ${k?'<ellipse cx="100" cy="116" rx="40" ry="28" fill="#ffbc8c"/><path d="M85 102l4 2m22 0l4 -2"/>':a?'<path d="M94 104h12l-6 5z"/>':''}
 <path fill="${m==='hint'?'none':'#ef7280'}" d="${m==='hint'?'M89 120q10 9 22 -2':'M81 116Q100 125 119 116Q101 151 81 116Z'}"/>
 </svg>`
}
let ctx,musicLoop,step=0;
function tone(f,d=.12,v=.065){
 if(!ctx||db.mute)return;
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)
}
function music(){
 clearInterval(musicLoop);
 if(db.music&&!db.mute)musicLoop=setInterval(()=>{
 if(!document.hidden&&!window.speechSynthesis?.speaking)tone([392,494,587,659,587,494,440,330][step++%8],.8,.025)
 },560)
}
function speak(s,manual=false){
 if(db.mute||!db.voice)return;
 const fallback=()=>{if(manual)toast(t('English voice unavailable','Walang boses sa Filipino'))};
 if(!window.speechSynthesis)return fallback();
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(s);
 u.lang=t('en-US','fil-PH');u.rate=.85;
 const voice=speechSynthesis.getVoices().find(v=>t(/^en/i,/^(fil|tl)/i).test(v.lang));
 if(voice)u.voice=voice;
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fallback()};
 speechSynthesis.speak(u)
}
function header(){
 return `<header>${page==='home'?btn('profiles',`<img width="38" style="border-radius:50%;vertical-align:middle" src="icon-192.png" alt="${t('Profiles','Mga manlalaro')}">`):icon('home','🏠',t('Home','Tahanan'))}<b>⭐ ${kid.stars}</b>${icon('mute',db.mute?'🔇':'🔊',t('Sound','Tunog'))}${icon('gate','⚙️',t('Parents','Magulang'))}</header>`
}
const games=['Mangga Mania','Huli Mo!','Pawi’s Path','Banana Balance','Lobo Pop'];
const symbols=['🥭','🐟','🐢','🍌','🎈','🔢','🧺','🔺','⚖️','➕','➖'];
const titles=()=>games.concat(t(['Numbers','Counting','Shapes','Compare','Addition','Subtraction'],['Mga numero','Pagbilang','Mga hugis','Paghahambing','Pagdaragdag','Pagbabawas']));
const sections=()=>t(['Learn','Play','Rewards','Friends'],['Matuto','Maglaro','Gantimpala','Kaibigan']);
const pages=['learn','play','rewards','friends'];
const languages=()=>grid(btn('en','English',db.lang==='en'?'gold':'pick')+btn('fil','Filipino',db.lang==='fil'?'gold':'pick'));
function show(next=page){
 clearTimeout(timer);locked=false;window.speechSynthesis?.cancel();modal.close();page=next;
 document.documentElement.lang=db.lang||'en';
 main.innerHTML=(kid&&page!=='new'?header():'')+view();
 window.scrollTo(0,0);
 if(page==='round')speak(promptText());
}
function view(){
 const hero=`<div class="hero">${pet(kid?.avatar||0)}</div>`;
 if(page==='lang')return `<h1>Sipnayan</h1>${hero}<section class="panel"><h2>Choose a language</h2>Pumili ng wika${languages()}</section>`;
 if(page==='new')return `<h1>Sipnayan</h1><section class="panel"><h2>${t('Pick a friend','Pumili ng kaibigan')}</h2>
 <div class="row small">${names.map((n,i)=>btn('avatar'+i,pet(i)+n,i===avatar?'selected':'pick')).join('')}</div>
 <p><input maxlength="16" placeholder="${t('Nickname (optional)','Palayaw (opsyonal)')}"></p>
 <h2>${t('How old are you?','Ilang taon ka na?')}</h2>
 <div class="row">${[4,5,6,7].map(n=>btn('age'+n,n,age===n?'selected':'pick')).join('')}</div>
 <div class="stack">${btn('create',t('Let’s play!','Tara, laro!'),'gold')+btn(kid?'home':'lang',t('Back','Bumalik'),'pick')}</div></section>`;
 if(page==='home')return `<h1>Sipnayan</h1>${hero}<h2>${t('Hi','Kumusta')}, ${esc(kid.name)}!</h2>
 ${btn('resume','▶ '+(kid.round?t('Continue','Ituloy'):t('Start here','Magsimula rito')),'gold wide')}
 ${grid(sections().map((s,i)=>btn(pages[i],`<i>${['📚','🎮','🏆','🐾'][i]}</i>${s}`,['mint','pink','','blue'][i])).join(''))}`;
 if(page==='round')return roundView();
 if(page==='finish')return '<h2>'+t('Round complete!','Tapos na ang laro!')+'</h2>'+btn('home',t('Home','Tahanan'),'gold');
 const title=`<h2>${sections()[pages.indexOf(page)]}</h2>`;
 if(page==='friends')return title+`<div class="stack">${names.map((n,i)=>btn('friend'+i,pet(i)+`<br>${n} · ${t(['Carabao','Tarsier','Sea turtle'],['Kalabaw','Tarsier','Pawikan'])[i]}`,kid.avatar===i?'mint':'')).join('')}</div>`;
 if(page==='rewards')return title+`<section class="panel">${pet(kid.avatar,'yay')}<h2>⭐ ${kid.stars}</h2>${[[kid.done.length,t('First round','Unang laro')],[kid.stars>=20,t('20 stars','20 bituin')],[games.every((_,i)=>kid.done.includes(i)),t('All five games','Limang laro')],[kid.done.length===11,t('All activities','Lahat ng gawain')]].map(([yes,s])=>`<p>${yes?'🏅':'🔒'} ${s}</p>`).join('')}</section>`;
 return title+'<div class="stack">'+titles().map((s,i)=>(i<5)===(page==='play')?btn('start'+i,`<span>${symbols[i]}</span>${s} ${kid.done.includes(i)?'⭐':''}`,'list'):'').join('')+'</div>'
}
const rand=n=>Math.floor(Math.random()*n);
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function question(id,n=0,render=true){
 const level=kid.age-4,max=[5,10,15,20][level],count=level===0?2:level===1?3:4;
 let a=1+rand(max),b=1+rand(max-1),answer=a,options=[],seq=[],operation='';
 if(id===2||id===7){
  const pool=mix([0,1,2,3]);
  const pattern=level<2?[0,1]:level===2?[0,0,1]:[0,1,2];
  seq=Array.from({length:5},(_,j)=>pool[pattern[j%pattern.length]]);
  answer=id===2?pool[pattern[5%pattern.length]]:pool[0];
  options=mix(pool.slice(0,count))
 }else if(id===3||id===8){
  if(b>=a)b++;
  answer=n%2?Math.min(a,b):Math.max(a,b);options=[a,b]
 }else if([4,9,10].includes(id)){
  operation=id===10||(id===4&&n%2)?'−':'+';
  a=1+rand(max-1);b=1+rand(operation==='+'?max-a:a);
  answer=operation==='+'?a+b:a-b
 }
 if(!options.length){
  const pool=Array.from({length:max+1},(_,i)=>i).filter(v=>v!==answer&&(operation||v));
  options=mix([answer,...mix(pool).slice(0,count-1)])
 }
 kid.round={id,n,a,b,answer,operation,options,seq,picked:0,miss:0};save();if(render)show('round')
}
const shape=x=>`<span role="img" aria-label="${shapes()[x]}" class="shape s${x}"></span>`;
const shapes=()=>t(['circle','square','triangle','teardrop'],['bilog','parisukat','tatsulok','hugis-patak']);
function promptText(){
 const {id,a,b,n,answer,operation}=kid.round;
 if(id===0)return t(`Pick ${a} mangoes.`,`Pumitas ng ${a} mangga.`);
 if(id===1)return t(`Catch number ${a}!`,`Hulihin ang bilang na ${a}!`);
 if(id===2)return t('Which shape comes next?','Anong hugis ang susunod?');
 if(id===3||id===8)return n%2?t('Which group has fewer?','Alin ang mas kaunti?'):t('Which group has more?','Alin ang mas marami?');
 if(id===5)return t(`Find number ${a}.`,`Hanapin ang bilang na ${a}.`);
 if(id===6)return t('How many coconuts?','Ilang niyog ang narito?');
 if(id===7)return t(`Find the ${shapes()[answer]}.`,`Hanapin ang ${shapes()[answer]}.`);
 return t(`What is ${a} ${operation==='+'?'plus':'minus'} ${b}?`,`Ano ang ${a} ${operation==='+'?'dagdagan ng':'bawasan ng'} ${b}?`)
}
const group=(n,s)=>`<div class="group">${Array.from({length:n},(_,i)=>`<i>${s}</i>`).join('')}</div>`;
const guide=id=>[2,7].includes(id)?2:[0,1,5,6].includes(id)?1:0;
function roundView(){
 const {id,n,a,b,options,seq,operation,miss,picked,answer}=kid.round;
 const fruit=id===3?'🍌':'🐚';
 let board='',choices='';
 if(id===0){
  board=`🧺 ${picked} / ${a}`;
  choices=`<div class="row">${btn('less','− 1','pick')+btn('more','🥭 +1','gold')}</div>${btn('check',t('Done','Tapos na'),'mint wide')}`
 }else if(id===3||id===8){
  choices='<div class="stack">'+options.map(v=>btn('ans'+v,group(v,fruit)+(miss||kid.age>5?v:''),'pick')).join('')+'</div>'
 }else{
  if(id===2)board=seq.map(shape).join(' ')+' ?';
  if(id===6)board=group(a,'🥥');
  if(id===1)board='🎣 '+a;
  if(id===5)board=group(a,'⭐');
  if(operation)board=`${a} ${operation} ${b} = ?`;
  if(id===7)board=shape(answer);
  choices=`<div class="answers grid">${options.map(v=>btn('ans'+v,[2,7].includes(id)?shape(v):v,id===4?'balloon':id===1?'fish':'pick')).join('')}</div>`
 }
 const hint=miss?(id===0?(picked<a?t('Add more','Dagdagan pa'):t('Take some out','Bawasan pa')):t('Look for','Hanapin')+' '+([2,7].includes(id)?shape(answer):answer)):'';
 return `<div class="meter"><div style="width:${20*(n+1)}%"></div></div>
 <div class="row small"><span>${pet(guide(id),miss?'hint':'')}</span><b>${n+1} / 5</b>${icon('repeat','🔈',t('Repeat','Ulitin'))}</div>
 <section class="panel"><h2>${promptText()}</h2>
 ${board?`<div class="board">${board}</div>`:''}
 ${operation&&(kid.age<6||miss)?`<p>${'🟡'.repeat(operation==='+'?a:answer)}${operation==='+'?' + ':' '}${(operation==='+'?'🟢':'❌').repeat(b)}</p>`:''}
 <p role="status">${hint?'💡 '+hint:''}</p>${choices}</section>
 ${btn(id<5?'play':'learn','‹ '+sections()[id<5?1:0],'wide')}`
}
function answerNow(v,el){
 const r=kid.round;
 if(locked||!r)return;
 if(v!==r.answer){
  if(db.fx)tone(294,.28);r.miss++;save();show('round');
  speak(t('Try again.','Subukan ulit.'));return
 }
 locked=true;el.classList.add('right');kid.stars++;
 const {id,n}=r;
 kid.round=null;
 if(n===4&&!kid.done.includes(id))kid.done.push(id);
 if(n<4){
  // Persist the next question before any celebration can be interrupted.
  question(id,n+1,false)
 }else save();
 if(db.fx){tone(660);setTimeout(()=>tone(880,.32),130)}
 const msg=n===4?t('Round complete!','Tapos na ang laro!'):t('Great job!','Ang galing!');
 main.innerHTML=header()+`<section class="panel">${pet(guide(id),'yay')}<h2>${msg}</h2><p>⭐ +1</p>${n===4?`<p>${'⭐'.repeat(5)}</p><div class="stack">${btn('start'+id,t('Play again','Laruin ulit'),'gold')+btn('rewards',sections()[2],'mint')+btn('home',t('Home','Tahanan'))}</div>`:''}</section>`;
 speak(msg);
 if(n<4)timer=setTimeout(()=>show('round'),950);
 else{page='finish';locked=false}
}
function popup(html){
 modal.innerHTML=html+btn('close',t('Close','Isara'),'wide pick');
 if(!modal.open)modal.showModal()
}
function settings(){
 popup(`<h2>${t('Parent settings','Para sa magulang')}</h2>Sipnayan v1.0${languages()}
 <div class="stack">${['voice','fx','music'].map((k,i)=>btn(k,t(['Voice','Effects','Music'],['Boses','Tunog','Musika'])[i]+' '+(db[k]?'✓':'—'),db[k]?'mint':'pick')).join('')}
 ${btn('install',t('How to install','Paano i-install'),'gold')+btn('refresh',t('Refresh app','I-refresh ang app'),'blue')}</div>`)
}
function profiles(){
 popup(`<h2>${t('Who’s playing?','Sino ang maglalaro?')}</h2><div class="stack small">${db.kids.map((p,i)=>btn('user'+i,pet(p.avatar)+esc(p.name)+' · '+p.age,'pick')).join('')}${btn('new','+ '+t('Add profile','Magdagdag',''),'gold')}</div>`)
}
let gate;
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const act=el.dataset.a,num=Number(act.replace(/\D/g,''));
 if(locked&&act!=='home')return;
 try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();music()}ctx.resume()}catch{}
 if(db.fx)tone(520,.08);
 if(act==='close'){modal.close();return}
 if(act==='en'||act==='fil'){
  db.lang=act;save();
  if(page==='lang')show('new');else{show();settings()}return
 }
 if(act.startsWith('age')||act.startsWith('avatar')){
  if(act.startsWith('age'))age=num;else avatar=num;
  el.parentNode.querySelectorAll('button').forEach(b=>b.className=b===el?'selected':'pick');return
 }
 if(act==='create'){
  kid={name:$('input').value.trim()||names[avatar],avatar,age,stars:0,done:[]};
  db.active=db.kids.push(kid)-1;save();show('home');return
 }
 if(act==='profiles')return profiles();
 if(act.startsWith('user')){kid=db.kids[num];db.active=num;save();show('home');return}
 if(act==='mute'){db.mute=!db.mute;window.speechSynthesis?.cancel();save();music();$('header').outerHTML=header();return}
 if(act==='gate'){
  let a=12+rand(9),b=5+rand(6);gate=a+b;
  popup(`<h2>${t('For parents','Para sa magulang')}</h2><p>${a} + ${b} = ?</p>${grid(mix([gate,gate-1,gate+2,gate+3]).map(n=>btn('gate'+n,n,'blue')).join(''))}`);return
 }
 if(act.startsWith('gate'))return num===gate?settings():modal.close();
 if(['voice','music','fx'].includes(act)){
  db[act]=!db[act];if(!db.voice)window.speechSynthesis?.cancel();music();save();settings();return
 }
 if(act==='install')return popup(`<h2>${t('Install Sipnayan','I-install ang Sipnayan')}</h2><p>iPhone · Safari<br>${t('Share → Add to Home Screen → Add','Ibahagi → Add to Home Screen → Idagdag')}</p><p>Android · Chrome<br>⋮ → ${t('Install app or Add to Home screen','I-install ang app o Idagdag sa Home screen')}</p>${btn('settings','‹ '+t('Settings','Mga setting'),'wide gold')}`);
 if(act==='settings')return settings();
 if(act==='refresh'){refresh();return}
 if(act.startsWith('friend')){
  kid.avatar=num;save();show();speak(t('Hello! I am ','Kumusta! Ako si ')+names[num]);toast('✓ '+names[num]);return
 }
 if(act==='resume')return kid.round?show('round'):question([6,5,9,4][kid.age-4]);
 if(act.startsWith('start')){
  if(kid.round?.id===num)return show('round');
  if(kid.round)return popup(`<h2>${t('Start a new round?','Magsimula ulit?')}</h2><p>${t('Your stars are safe. This replaces the unfinished round.','Mananatili ang mga bituin mo. Papalitan ang naunang laro.')}</p>${btn('replace'+num,t('Start','Simulan'),'gold wide')}`);
  return question(num)
 }
 if(act.startsWith('replace'))return question(num);
 if(act==='repeat'){if(db.mute||!db.voice)toast(t('Voice is off','Naka-off ang boses'));else speak(promptText(),true);return}
 if(act==='more'||act==='less'){
  const r=kid.round;r.picked=Math.min(20,Math.max(0,r.picked+(act==='more'?1:-1)));r.miss=0;save();
  $('.board').textContent='🧺 '+r.picked+' / '+r.a;$('[role=status]').textContent='';speak(String(r.picked));return
 }
 if(act==='check'||act.startsWith('ans'))return answerNow(act==='check'?kid.round.picked:num,el);
 if(act==='new'){age=4;avatar=0}
 show(act)
});
async function refresh(){
 modal.close();
 try{
  const reg=await navigator.serviceWorker.getRegistration();
  if(reg)await reg.update();
  const res=await fetch('./sw.js',{cache:'reload'});if(!res.ok)throw Error();
  const cache=await caches.open('sipnayan-1.0');
  await cache.addAll(['./','index.html','app.js','style.css','manifest.webmanifest','favicon.ico','icon-192.png','icon-512.png'].map(x=>new Request(new URL(x,location.href),{cache:'reload'})));
  location.reload()
 }catch{toast(t('Check your connection','Tingnan ang koneksyon'))}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>toast(t('Offline setup unavailable','Hindi handa sa offline')));
show();
if(failed)toast(t('Storage unavailable','Hindi ma-save ang laro'));
