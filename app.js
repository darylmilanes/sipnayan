'use strict';
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const key='sipnayan.v1', names=['Kiko','Tala','Pawi','Agila','Mingming','Bibi','Monmon'];
let db={kids:[],active:0,fx:true,music:true,mute:false},failed=false;
try{db=JSON.parse(localStorage.getItem(key))||db}catch{failed=true}
if(!db.release){db.music=true;db.release='1.2';delete db.lang;delete db.voice}
const upgrading=!['2.3','2.4','2.5','2.6','2.7','2.8'].includes(db.release);db.release='2.8';
for(const child of db.kids){
 child.opened=[...new Set([...(child.opened||[]),...(child.log||[]).map(e=>e[1]),child.round?.id].filter(id=>route.includes(id)))];
}
for(const child of db.kids){
 if(upgrading){
  const prior=route.find(i=>i<38&&!child.done.includes(i));
  if(prior!==undefined&&!child.opened.includes(prior))child.opened.push(prior)
 }
 album(child);
 const r=child.round;
 fixSavedPrompt(r);
 if(r?.id===21&&r.q.includes('₱20 bills')){r.q=r.q.replace('bills','coins');r.board='🪙'}
 if(r?.id===24&&!r.tray){r.picked=0;r.tray=[]}
 if(r?.id===3&&r.options.length!==1){r.a=3;r.b=1;r.answer=2;r.options=[2]}
}
let kid=db.kids[db.active],page=kid?'home':'new',age=4,avatar=0,locked=false,timer,notice;

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const btn=(action,label,cls='')=>`<button type="button" data-a="${action}" class="${cls}">${label}</button>`;
const icon=(a,s,label)=>`<button data-a="${a}" aria-label="${label}">${s}</button>`;
const grid=s=>`<div class="grid">${s}</div>`;
function toast(s){clearTimeout(notice);$('#toast').textContent=s;notice=setTimeout(()=>$('#toast').textContent='',2100)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db));failed=false}catch{failed=true;toast('Storage full. Progress unsaved.')}
}
function pet(i=0,m=''){
 const k=i===0,a=i===1,c=['#696fa0','#bf7848','#63d6a4','#fff6df','#ffb457','#ffe256','#995934'][i];
 const side=x=>`<g transform="translate(${x?200:0} 0) scale(${x?-1:1} 1)">
 ${i===3?'<path fill="#936447" d="M95 43L59 9L55 30L20 18L34 49L10 54L36 98Z"/>':
 i===4?'<path d="M32 75Q18 35 33 8Q55 15 79 40"/><path fill="#ff9496" stroke="none" d="M38 56L39 22L62 40Z"/>':
 i===5?'<path fill="#ffe256" d="M39 103Q0 89 20 118L12 120Q26 145 56 123Z"/>':
 i===6?'<circle cx="32" cy="83" r="28"/><circle cx="32" cy="83" r="16" fill="#ffbc91" stroke="none"/>':
 k?'<path fill="#c37b89" d="M52 68Q16 55 5 91Q16 113 45 90"/>':a?'<ellipse cx="37" cy="56" rx="28" ry="35" fill="#ffba94"/>':'<path fill="#329e82" d="M66 114Q14 108 17 147Q53 151 66 114"/>'}
 </g>`;
 return `<svg viewBox="0 0 200 172" role="img" aria-label="${names[i]}" class="pet ${m==='yay'?'yay':''}" fill="${c}" stroke="#162144" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
 ${side(0)+side(1)}
 <path fill="#ffd543" d="M55 119L100 166L145 119Z"/>
 <rect x="30" y="26" width="140" height="119" rx="60"/>
 ${k?'<path fill="#ffecc4" d="M62 46Q12 51 35 9Q-26 49 46 70ZM138 46Q188 51 165 9Q226 49 154 70Z"/><path d="M70 34Q84 5 111 14L101 23Q124 19 132 36" />':''}
 ${a?'<g fill="#ffdc94"><circle cx="69" cy="78" r="35"/><circle cx="131" cy="78" r="35"/></g>':''}
 ${i===2?'<path fill="#329e82" stroke="none" d="M82 37L100 30L118 37L111 52H89Z"/>':''}
 ${i===3?'<path fill="#be9066" d="M59 33L46 13L85 22L97 4L117 22L149 12L139 34L101 49Z"/>':
 i===4?'<path stroke="#a95a34" stroke-width="8" d="M84 32l4 11m12-13v17m16-15l-4 11"/><path d="M47 100L13 91M47 110L14 118M153 100L187 91M153 110L186 118"/>':
 i===5?'<path d="M77 31Q64 0 101 22Q127 1 119 32"/>':
 i===6?'<path fill="#ffd19b" stroke="none" d="M100 57C42 9 20 94 58 112C57 149 143 149 142 112C180 94 158 9 100 57Z"/><path d="M78 34Q71 8 111 9L101 19Q126 12 126 35"/>':''}
 <g class="eyes">${[69,131].map(x=>m==='yay'?`<path fill="none" d="M${x-12} 81q12 -20 24 0"/>`:`<ellipse cx="${x}" cy="78" rx="${a?24:15}" ry="${a?26:19}" fill="#19203b"/><circle fill="white" stroke="none" cx="${x-4}" cy="71" r="6"/>`).join('')}</g>
 <g stroke="none" fill="#ff9980"><ellipse cx="51" cy="104" rx="10" ry="6"/><ellipse cx="149" cy="104" rx="10" ry="6"/></g>
 ${k?'<ellipse cx="100" cy="116" rx="40" ry="28" fill="#ffbc8c"/><path d="M85 102l4 2m22 0l4 -2"/>':a?'<path d="M94 104h12l-6 5z"/>':''}
 ${i===4||i===6?'<path fill="#593338" d="M92 101Q100 97 108 101L100 108Z"/>':''}
 ${i===3?'<path fill="#8199bc" d="M82 109Q100 78 118 109L100 134Z"/>':i===5?'<path fill="#ff972b" d="M68 111Q100 84 132 111Q100 146 68 111Z"/>':''}
 <path fill="${m==='hint'?'none':'#ef7280'}" d="${m==='hint'?'M90 120q10 -8 20 0':'M81 116Q100 125 119 116Q101 151 81 116Z'}"/>
 </svg>`
}
function header(){
 return `<header>${page==='home'?btn('profiles',`<img width="38" style="border-radius:50%;vertical-align:middle" src="icon-192.png" alt="${'Profiles'}">`):icon('home','🏠','Home')}<b>⭐ ${fmt(kid.stars)}</b>${icon('mute',db.mute?'🔇':'🔊','Sound')}${icon('settings','⚙️','Settings')}</header>`
}
const games=['Mango Mania','Catch It!','Pawi’s Path','Banana Balance','Lobo Pop'];
const symbols=['🥭','🐟','🐢','🍌','🎈','🔢','🧺','🔺','⚖️','➕','➖','🔗','📏','🧱','🦘','🧦','⚖️','🔄','💡','🛞','🎣'];
const titles=()=>games.concat(['Numbers','Counting','Shapes','Compare','Addition','Subtraction','Number bonds','Number line','Place value','Skip counting','Odd or even','Compare numbers','Regrouping','Story problems','Jeepney Ride','Number Fishing'],extra.map(x=>x[1]));
const isGame=i=>i<5||i===19||i===20||[22,23,27,32,36,37].includes(i);
const sections=()=>['Learn','Play','Rewards','Friends'];
const pages=['learn','play','rewards','friends'];
// Animate the math, keeping the answer targets still. IDs follow the activity catalog.
const cues=[
 ['.branch','sway'],['.sequence','focus'],['.board .shape','rise'],['.crate strong','focus'],['.cloudSum','rise'],
 ['.board','focus'],['.group i','count'],['.answers .shape','focus'],['.group i','count'],['.operand','join'],
 ['.operand','split'],['.bond strong,.bond .answerSlot','focus'],['.track .here','hop'],['.digit','rise'],['.skip','hop'],
 ['.pairDot','focus'],['.board .answerSlot','focus'],['.legend span','rise'],['.board','sway'],['.ride small','rise'],
 ['.net .catchSlot','focus'],['.currency','turn'],['.cashTray strong','rise'],['.receipt>div','slide'],['.cashTray strong','slide'],
 ['.panel .grid button','shine'],['.produce','join'],['.scene svg path','clock'],['.calendar .gold','focus'],['.measure','stretch'],
 ['.measure','weigh'],['.measure','fill'],['.cake i','slice'],['.friendFace','hop'],['.fruit>div','slide'],
 ['.shareGroup','rise'],['.scene svg>*','build'],['.group i','count'],['.paint .swatch','turn'],['.scene .swatch','join']
];
let lastItem;
function animateQuestion(r){
 const first=r!==lastItem;lastItem=r;
 if(!main.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const [selector,kind]=cues[r.id];
 const run=(el,frames,delay=0,duration=380)=>el.animate(frames,{duration,delay,easing:'ease-out'});
 if(!first){
  if(r.id===12)main.querySelector('.here')?.animate([{transform:'translateY(-6px)'},{transform:'none'}],{duration:190});
  if(r.miss)main.querySelector('[role="status"],.panel p:last-of-type')?.animate([{opacity:.5},{opacity:1}],{duration:220});
  return
 }
 const parts=main.querySelectorAll(selector);
 parts.forEach((el,i)=>{
  const side=i%2?1:-1;
  const delay=Math.min(i*85,i*520/parts.length);
  if(kind==='clock'){
   const angle=Number(el.getAttribute('transform').split('(')[1].split(' ')[0]);
   // Rotate around the center of the clock face without changing its final time.
   run(el,[{transform:'translate(80px,80px) rotate('+(angle-65)+'deg) translate(-80px,-80px)'},{transform:'translate(80px,80px) rotate('+angle+'deg) translate(-80px,-80px)'}],0,500);
   return
  }
  if(kind==='shine'){run(el,[{backgroundColor:'#ffecac'},{backgroundColor:'#ecf3f6'}],delay);return}
  const paths={
   sway:['rotate(-8deg)','rotate(8deg)'],focus:['scale(.91)','scale(1.09)'],
   count:['scale(.85)','translateY(-5px) scale(1.12)'],rise:['translateY(9px)','translateY(-2px)'],
   join:['translateX('+side*13+'px)','translateX('+(-side*3)+'px)'],
   split:['translateX('+(-side*9)+'px)','translateX('+side*5+'px)'],
   hop:['translateY(0)','translateY(-8px)'],turn:['rotateY(-70deg)','rotateY(12deg)'],
   slide:['translateX(-12px)','translateX(2px)'],
   stretch:['scaleX(.45)','scaleX(1.03)'],weigh:['translateY(-9px)','translateY(4px)'],
   fill:['scaleY(.25)','scaleY(1.03)'],slice:['translateY(-9px) scale(.8)','translateY(2px)'],
   build:['translateY(-10px)','translateY(2px)']
  };
  const [from,mid]=paths[kind];
  run(el,[{transform:from,opacity:.68},{transform:mid,opacity:1},{transform:'none'}],delay)
 })
}
function show(next=page){
 const y=page===next?window.scrollY:0;
 clearTimeout(timer);locked=false;modal.close();page=next;
 document.documentElement.lang='en-US';
 main.innerHTML=(kid&&page!=='new'?header():'')+view();
 window.scrollTo(0,y);
 if(page==='studio'&&sceneIndex>=0)drawOutlines();
 if(page==='round')animateQuestion(kid.round);else lastItem=null;
}
function view(){
 if(page==='studio'&&completeSet())return studio();
 if(page==='finale'&&completeSet())return finale();
 if(page==='map')return journey();
 if(page==='collection')return collection();
 const hero=`<div class="hero">${kid?dressed():pet(0)}</div>`;
 if(page==='new')return `<h1>Sipnayan</h1><section class="panel"><h2 id="welcome">Hi, I’m ${names[avatar]}!</h2><p>Pick a friend</p>
 <div class="roster">${names.map((n,i)=>btn('avatar'+i,pet(i)+'<br>'+n,i===avatar?'selected':'pick')).join('')}</div>
 <p><input maxlength="16" placeholder="${'Nickname (optional)'}"></p>
 <h2>${'How old are you?'}</h2>
 <div class="row">${[4,5,6,7].map(n=>btn('age'+n,n,age===n?'selected':'pick')).join('')}</div>
 <div class="stack">${btn('create','Let’s play!','gold')+(kid?btn('home','Back','pick'):'')}</div></section>`;
 if(page==='home'){
  const id=focusId();
  return `<h1>Sipnayan</h1>${hero}<h2>Hi, I’m ${names[kid.avatar]}!</h2>
  ${btn('shuffle','🎲 Quick Play','gold wide')}
  ${completeSet()?btn('studio','✨ Sticker scenes','wide mint'):''}
  ${kid.round?btn('resume','Continue · '+titles()[id],'wide pick'):''}
  ${grid(btn('map','<i>🗺️</i>Adventure map','mint')+btn('rewards','<i>🏆</i>Rewards','blue'))}
  ${btn('friends','🐾 Friends','wide')}`
 }
 if(page==='round')return roundView();
 if(page==='finish')return '<h2>'+'Round complete!'+'</h2>'+btn('home','Home','gold');
 const title=`<h2>${sections()[pages.indexOf(page)]}</h2>`;
 if(page==='friends')return title+`<div class="roster full">${names.map((n,i)=>btn('friend'+i,pet(i)+`<br>${n}<small>${['Carabao','Tarsier','Sea turtle','Philippine eagle','Cat','Duckling','Monkey'][i]}</small>`,kid.avatar===i?'mint':'')).join('')}</div>`;
 if(page==='rewards')return title+btn('collection','✨ Sticker collection','gold wide')+`<section class="panel">${pet(kid.avatar,'yay')}<h2>⭐ ${fmt(kid.stars)}</h2>${[[kid.done.length,'First round'],[kid.stars>=20,'20 stars'],[[0,1,2,3,4,19,20].every(i=>kid.done.includes(i)),'All seven games'],[kid.stars>=50,'Star collector'],[kid.done.includes(22),'Store helper'],[kid.done.includes(36),'Builder'],[route.some(i=>skill(i).mastered),'Skill champion'],[kid.done.length===titles().length,'All activities']].map(([yes,s])=>`<p>${yes?'🏅':'🔒'} ${s}</p>`).join('')}</section>`;
 return journey()
}
const rand=n=>Math.floor(Math.random()*n);
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function popup(html,keep=false){
 const y=keep?modal.scrollTop:0;
 modal.innerHTML=html+btn('close','✕ Close','wide dismiss');
 if(!modal.open)modal.showModal();
 modal.scrollTop=y
}
function settings(keep=false){
 popup(`<h2>Settings</h2><div class="stack">
 ${btn('soundAll','Sound · '+(db.mute?'Off':'On'),db.mute?'pick':'mint')}
 ${['music','fx'].map((k,i)=>btn(k,['Background music','Sound effects'][i]+' · '+(db[k]?'On':'Off'),db[k]?'mint':'pick')).join('')}
 ${btn('gate','Parent dashboard','blue')}
 ${btn('install','How to install','pick')}</div>
 <strong>Sipnayan · v2.8</strong>${btn('refresh','Check for updates','wide gold')}`,keep)
}
const numberWords='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
function mangoBasket(n){
 return `<div class="orchard"><span class="branch">🌿🥭🌿</span><div class="basket">${'<i>🥭</i>'.repeat(n)}</div><strong aria-live="polite">🧺 ${n}</strong></div>`
}
function moveMango(delta){
 const r=kid.round,old=r.picked;
 r.picked=Math.max(0,Math.min(20,old+delta));
 if(old===r.picked)return;
 r.miss=0;save();
 const box=$('.basket'),branch=$('.branch');
 const fruit=delta>0?document.createElement('i'):box.lastElementChild;
 if(delta>0){fruit.textContent='🥭';box.appendChild(fruit)}
 const dest=fruit.getBoundingClientRect(),src=branch.getBoundingClientRect();
 const x=src.left+src.width/2-dest.left-dest.width/2,y=src.top-dest.top;
 const frames=[{transform:'translate('+x+'px,'+y+'px) rotate(-30deg)'},{transform:'translate(0,0) rotate(0)'}];
 if(delta<0)fruit.remove();
 const count=$('.orchard strong');count.textContent='🧺 '+r.picked;
 $('.panel [role=status]').textContent='';
 if(!box.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const fly=fruit.cloneNode(true);
 Object.assign(fly.style,{position:'fixed',left:dest.left+'px',top:dest.top+'px',pointerEvents:'none',zIndex:3,font:'22px system-ui'});
 document.body.appendChild(fly);
 if(delta>0)fruit.style.visibility='hidden';
 const animation=fly.animate(delta>0?frames:frames.reverse(),{duration:390,easing:'ease-in-out'});
 animation.onfinish=animation.oncancel=()=>{fly.remove();fruit.style.visibility=''}
}
function profiles(){
 popup(`<h2>${'Who’s playing?'}</h2><div class="stack small">${db.kids.map((p,i)=>btn('user'+i,pet(p.avatar)+esc(p.name)+' · '+p.age,'pick')).join('')}${btn('new','+ '+'Add profile','gold')}</div>`)
}
let gate;
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const act=el.dataset.a;if(!act)return;const num=Number(act.replace(/\D/g,''));
 if(locked&&act!=='home'&&act!=='mute')return;
 if(!['mute','soundAll','fx','music'].includes(act)){
  sounds.sync();if(act!=='check'&&!act.startsWith('ans'))sounds.effect(act==='less'?'low':'tap')
 }
 if((act.startsWith('start')||act.startsWith('replace'))&&!available(num))return toast('Finish the next game first.');
 if(kid&&studioAction(act,num))return;
 if(action2(act,num))return;
 if(act==='close'){modal.close();return}
 if(act.startsWith('age')||act.startsWith('avatar')){
  if(act.startsWith('age'))age=num;else {avatar=num;$('#welcome').textContent='Hi, I’m '+names[avatar]+'!'}
  el.parentNode.querySelectorAll('button').forEach(b=>b.className=b===el?'selected':'pick');return
 }
 if(act==='create'){
  kid={name:$('input').value.trim()||names[avatar],avatar,age,stars:0,done:[]};
  db.active=db.kids.push(kid)-1;save();show('home');return
 }
 if(act==='profiles')return profiles();
 if(act.startsWith('user')){kid=db.kids[num];db.active=num;save();show('home');return}
 if(['mute','soundAll','music','fx'].includes(act)){
  if(act==='mute'||act==='soundAll')db.mute=!db.mute;
  else{db[act]=!db[act];if(db[act])db.mute=false}
  if(!db.mute&&!db.music&&!db.fx&&(act==='mute'||act==='soundAll'))db.music=db.fx=true;
  save();sounds.sync();sounds.effect('tap');$('header').outerHTML=header();
  if(act!=='mute')settings(true);return
 }
 if(act==='gate'){
  let a=12+rand(9),b=5+rand(6);gate=a+b;
  popup(`<h2>${'For parents'}</h2><p>${a} + ${b} = ?</p>${grid(mix([gate,gate-1,gate+2,gate+3]).map(n=>btn('gate'+n,n,'blue')).join(''))}`);return
 }
 if(act.startsWith('gate'))return num===gate?dashboard():modal.close();
 if(act==='install')return popup(`<h2>${'Install Sipnayan'}</h2><p>iPhone · Safari<br>${'Share → Add to Home Screen → Add'}</p><p>Android · Chrome<br>⋮ → ${'Install app or Add to Home screen'}</p>${btn('settings','‹ '+'Settings','wide gold')}`);
 if(act==='settings')return settings();
 if(act==='refresh'){refresh();return}
 if(/^friend[0-9]$/.test(act)&&num<names.length){
  kid.avatar=num;save();show();toast('✓ '+names[num]);return
 }
 if(act==='resume'){if(kid.round)kid.round.quick=false;daily();return kid.round?show('round'):question(focusId())}
 if(act.startsWith('start')){
  if(kid.round?.id===num){kid.round.quick=false;save();return show('round')}
  if(kid.paused?.[num]){
   if(kid.round)kid.paused[kid.round.id]=kid.round;
   kid.round=kid.paused[num];delete kid.paused[num];kid.round.quick=false;save();return show('round')
  }
  if(kid.round)return popup(`<h2>${'Start a new round?'}</h2><p>${'Your stars are safe. This replaces the unfinished round.'}</p>${btn('replace'+num,'Start','gold wide')}`);
  return question(num)
 }
 if(act.startsWith('replace'))return question(num);
 if(act==='addStep'||act==='subStep'){
  if((act==='addStep')!==(kid.round.operation==='+'))return retry();
  kid.round.stage=1;kid.round.miss=0;save();show('round');return
 }
 if(['left','right','trade','take','resetTrade'].includes(act)){
  const r=kid.round;
  if(act==='left'||act==='right')r.pos=Math.max(0,Math.min(100,r.pos+(act==='left'?-1:1)));
  else{r.stage=act==='trade'?1:act==='take'?2:0;r.miss=0}
  save();show('round');return
 }
 if(act==='more'||act==='less')return moveMango(act==='more'?1:-1);
 if(act.startsWith('banana'))return transfer(num);
 if(act==='check'&&kid.round.id===3)return answerNow(kid.round.a);
 if(act.startsWith('ans')&&[1,20].includes(kid.round.id)&&kid.round.answer===num)return catchFish(kid.round,num,el);
 if(act==='check'||act.startsWith('ans'))return answerNow(act==='check'?(kid.round.id===12?kid.round.pos:kid.round.picked):num,el);
 if(act==='new'){age=4;avatar=0}
 show(act)
});
async function refresh(){
 modal.close();
 try{
  const reg=await navigator.serviceWorker.getRegistration();
  if(reg)await reg.update();
  const res=await fetch('./sw.js',{cache:'reload'});if(!res.ok)throw Error();
  const cache=await caches.open('sipnayan-2.8');
  await cache.addAll([...Array.from({length:10},(_,i)=>'scenes/'+i+'.webp'),'./','index.html','app.js','style.css','adventure.js','sound.js','jeepney.webp','manifest.webmanifest','favicon.ico','icon-192.png','icon-512.png'].map(x=>new Request(new URL(x,location.href),{cache:'reload'})));
  location.reload()
 }catch{toast('Check your connection')}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>toast('Offline setup unavailable'));
if(failed)toast('Storage unavailable');
const shape=x=>`<span role="img" aria-label="${shapes[x]}" class="shape s${x}"></span>`;
const slot='<span class="answerSlot">?</span>';
const shapes=['circle','square','triangle','teardrop','rectangle'];
const group=(n,s)=>`<div class="group">${'<i>'.concat(s,'</i>').repeat(n)}</div>`;
const guide=id=>guides[zone(id)];
// Compare the actual task, ignoring shuffled choices and mutable play state.
function itemKey(r){
 const {id,a,b,answer,operation,seq,q,data,board}=r;
 if([0,1,5,6,15].includes(id))return String(a);
 if([2,20].includes(id))return seq.join(',');
 if([3,8].includes(id))return [a,b].sort((x,y)=>x-y).join(',');
 if([7,37,38,39].includes(id))return String(answer);
 if(id===13)return a+':'+r.n%2;
 if(id===27||id===32)return data.join(',');
 if(id===26)return q.match(/\d+/g).join(',');
 if(id===23||id===22||id===24||id===25)return (q+' '+board).match(/\d+/g).join(',');
 if(id>=21)return q+'|'+board;
 return [a,operation,b].join(':')
}
// A pool entry identifies the math task. Shuffling answer buttons, changing
// fruit, or swapping left and right baskets does not make a new question.
const decks=new Map();
function poolFor(id,n,L){
 const variant=id===36?n:[4,12,13,17,18,19,20,21].includes(id)?n%2:id===16?+(n===2):[29,30,31].includes(id)?(n?n%2+1:0):0;
 const tag=[id,L,variant,new Date().getFullYear()].join('/');
 if(decks.has(tag))return decks.get(tag);
 const deck=[],max=[5,10,15,20][L],limit=[10,20,50,100][L];
 const add=(...args)=>deck.push(args);
 const range=(end,fn,start=1)=>{for(let i=start;i<=end;i++)fn(i)};
 if([0,1,5,6,37].includes(id))range(id===37?Math.min(max,10):max,add);
 else if(id===2||id===20){
  const size=id===2?(L===3?3:2):(L<2?3:4);
  function visit(list,from){
   if(list.length===size){deck.push(list);return}
   range(id===2?4:max,v=>{if(!list.includes(v))visit([...list,v],id===2?0:v+1)},from)
  }
  visit([],id===2?0:1)
 }else if(id===3)range(Math.max(4,L+3),a=>range(a-1,d=>add(a,d)),2);
 else if([7,38,39].includes(id))range(id===38?5:4,add,0);
 else if(id===8)range(max,a=>range(a-1,b=>add(a,b)));
 else if([4,9,10,12,18,19].includes(id)){
  const plus=id===9||(id!==10&&n%2===0),cap=id===19?Math.min(max,15):id===4?max:limit;
  range(cap-(id===10?0:1),a=>range(Math.min(id===12?5:cap,plus?cap-a:a),b=>add(a,b)))
 }else if(id===11)range(limit,a=>range(a-1,b=>add(a,b)),3);
 else if(id===13)range(Math.min(99,Math.max(19,limit)),add,10);
 else if(id===14)for(const step of (L?[2,5,10]:[2]))range(5,i=>add(i*step,step),0);
 else if(id===15)range(limit,add,0);
 else if(id===16)range(limit,a=>{if(n===2)add(a,a);else range(limit,b=>{if(a!==b)add(a,b)},0)},0);
 else if(id===17)range(Math.max(1,limit/10-1),t=>range(7,o=>{
  if(n%2)range(9,b=>add(10*t+o,b),o+1);
  else range(limit===10?o+1:9,b=>add(10*t-1-o,b),o+1)
 },0));
 else if(id===21)for(const v of (n%2?pesos.slice(4,6+L*2):pesos.slice(0,4)))range(L+2,k=>add(v,k));
 else if(id===22)range(max*2+10*L,add,2+10*L);
 else if(id===24)range([10,20,50,100][L]-1,add);
 else if(id===27)range(12,h=>[0,30,15,45].slice(0,L+1).forEach(m=>add(h,m)));
 else if(id===28)range(11,m=>range(new Date(new Date().getFullYear(),m+1,0).getDate(),d=>add(m,d)),0);
 else if(id===32)for(const b of [2,4,3,6].slice(0,Math.max(3,L+1)))range(b-1,a=>add(a,b));
 else if([33,34,35].includes(id))range(L+3,a=>range(L+3,b=>add(a,b)),2);
 else if(id===36||([29,30,31].includes(id)&&!n))add(n);
 else range(max,a=>range(max,b=>{if(!([29,30,31].includes(id)&&n%2&&a===b))add(a,b)}));
 decks.set(tag,deck);return deck
}
function pickTask(id,n,level,seen){
 const deck=poolFor(id,n,level);
 const memory=(kid.history??={})[id]??={used:[],review:[],rounds:0};
 const recent=new Map(memory.used.map((key,i)=>[key,i]));
 const due=memory.review.length>0&&memory.rounds%3===2&&n===3;
 const order=mix(Array.from(deck.keys()));
 let best,rank=Infinity;
 for(const i of order){
  const r=generateItem(id,n,level,deck[i]),key=itemKey(r);
  if(seen.includes(key))continue;
  const age=recent.get(key);
  const review=due&&memory.review.includes(key)&&age!==undefined&&age<recent.size-5;
  const score=review?-2:age===undefined?-1:Math.floor(age/3);
  if(score<rank){best=r;rank=score}
  if(score===-2||(!due&&score===-1))break;
 }
 if(!best)throw Error('No eligible task for '+id);
 return best
}
function rememberTask(r){
 const memory=(kid.history??={})[r.id]??={used:[],review:[],rounds:0};
 const key=r.seen?.at(-1)??itemKey(r);
 memory.used=memory.used.filter(k=>k!==key);memory.used.push(key);
 memory.review=memory.review.filter(k=>k!==key);
 if(r.help||r.miss)memory.review.push(key);
 if(r.n===4)memory.rounds++
}

function question(id,n=0,render=true,seen=[]){
 if(!n){kid.opened??=[];if(!kid.opened.includes(id))kid.opened.push(id)}
 const level=difficulty(id);
 const r=pickTask(id,n,level,seen),key=itemKey(r);
 r.seen=[...seen,key];
 kid.round=r;
 save();if(render)show('round')
}
function generateItem(id,n,level,task=poolFor(id,n,level)[rand(poolFor(id,n,level).length)]){
 const max=[5,10,15,20][level],limit=[10,20,50,100][level],count=level+2>4?4:level+2;
 if(id>=21)return makeExtra(id,n,level,task)
 let [a,b]=task,answer=a,options=[],seq=[],operation='';
 if(id===3){
  answer=a;
  const shift=(rand(2)?1:-1)*b;
  a=answer+shift;b=answer-shift;options=[answer]
 }else if(id===2||id===7){
  const pool=[...task,...mix([0,1,2,3,4].filter(v=>!task.includes(v)))];
  const pattern=level<2?[0,1]:level===2?[0,0,1]:[0,1,2];
  seq=Array.from({length:5},(_,j)=>pool[pattern[j%pattern.length]]);
  answer=id===2?pool[pattern[5%pattern.length]]:pool[0];
  options=mix(pool.slice(0,count))
 }else if(id===8){
  if(rand(2))[a,b]=[b,a];
  answer=n%2?Math.min(a,b):Math.max(a,b);options=[a,b]
 }else if([4,9,10,12,17,18,19].includes(id)){
  operation=id===10||(id!==9&&n%2)?'−':'+';
  answer=operation==='+'?a+b:a-b
 }else if(id===11){
  answer=a-b
 }else if(id===13){

  answer=n%2?a%10:Math.floor(a/10)
 }else if(id===14){
  answer=a+4*b;options=mix([answer,...mix([a+2*b,a+3*b,a+5*b,a+6*b]).slice(0,count-1)])
 }else if(id===15){
  answer=a%2;options=[0,1]
 }else if(id===16){
  answer=a>b?0:a<b?1:2;options=[0,1,2]
 }else if(id===20){
  options=mix([...task]);
  seq=[...options].sort((x,y)=>n%2?y-x:x-y);answer=seq[0]
 }
 if(!options.length){
  const ceiling=id===13?9:[0,1,5,6].includes(id)?max:100;
  const pool=Array.from({length:ceiling+1},(_,i)=>i).filter(v=>v!==answer&&Math.abs(v-answer)<=5&&(operation||v||id===13));
  options=mix([answer,...mix(pool).slice(0,count-1)])
 }
 return {id,n,a,b,answer,operation,options,seq,picked:0,miss:0,stage:0,pos:a,net:[]};
}
function lesson(r){
 const {id,n,a,b,operation:op,stage,pos,seq,picked}=r,add=op==='+';
 const sum=`<span class="operand">${a}</span> ${op} <span class="operand">${b}</span> = ${slot}`;
 const countTip='Count each item once.';
 const mathTip=add?'Count forward from the first number.':'Count back from the first number.';
 switch(id){
 case 0:return [`Pick ${numberWords[a]} ${a===1?'mango':'mangoes'}.`,mangoBasket(picked),'Use + to pick one or − to put one back.'];
 case 1:return ['Catch the missing number.','','Count one step after the first number.'];
 case 5:return ['Find the number.',numberWords[a],'Read the word and find the matching number.'];
 case 2:return ['What comes next?',seq.map(shape).join(' ')+' '+slot,'Find the part that repeats.'];
 case 3:return ['Balance the baskets.','','Move a banana from the bigger group to the smaller group.'];
 case 8:return [n%2?'Which group has fewer shells?':'Which group has more shells?','',countTip];
 case 6:return ['How many coconuts are there?',group(a,'🥥').replace('class="group"','class="group coconuts"'),countTip];
 case 7:return [`Find the ${shapes[r.answer]}.`,'',['Look for a round edge with no corners.','Look for four equal sides.','Count three straight sides.','Look for one point and a curved bottom.','Look for two long sides and two short sides.'][r.answer]];
 case 11:return ['Find the missing part.',`<div class="bond"><strong>${a}</strong><br>╱　╲<br>${b} + ${slot}</div>`,'Take the known part away from the total.'];
 case 12:{
  const start=Math.max(0,Math.min(94,pos-3));
  return [`Start at ${a}. Move ${quantity(b,'step')} to the ${add?'right':'left'}.`,`<div class="track">${Array.from({length:7},(_,i)=>`<span class="${start+i===pos?'here':''}">${start+i}</span>`).join('')}</div>`,'Each tap moves one space.']
 }
 case 13:return [`Which digit is in the ${n%2?'ones':'tens'} place?`,String(a).split('').map(d=>'<span class="digit">'+d+'</span>').join(''),'Read from the right. Ones come first, then tens.'];
 case 14:return [`Count by ${b}s. What comes next?`,[...([a,a+b,a+2*b,a+3*b].map(x=>'<span class="skip">'+x+'</span>')),slot].join(' · '),`Add ${b} to the last number.`];
 case 15:return ['Odd or even?','<span class="pairDot">'+a+'</span>','Can you make pairs without leaving one out?'];
 case 16:return ['Choose the sign.',`${a} ${slot} ${b}`,'The open side faces the bigger number. Use = for a tie.'];
 case 17:return ['Trade tens and ones.',sum,'Ten dots make one bar. A bar can also open into ten dots.'];
 case 18:return [`Mia has ${quantity(a,'shell')}. She ${add?'gets':'gives away'} ${b}${add?' more':''}. How many does she have now?`,stage?sum:'🐚',[mathTip,'Does Mia have more or fewer now?'][stage?0:1]];
 case 19:return ['How many passengers are on the jeepney now?',`<div class="ride"><img src="jeepney.webp" alt="Colorful Philippine jeepney"><b>${a} passenger${a===1?'':'s'}</b><small>${b} ${b===1?'gets':'get'} ${add?'on':'off'}.</small></div>`,add?'Count the new passengers too.':'Count back once for each rider who leaves.'];
 case 20:return [n%2?'Catch the fish from the largest number to the smallest.':'Catch the fish from the smallest number to the largest.',`🎣 ${r.net.join(' · ')||'…'}`,'Compare the numbers still in the water.'];
 default:return ['Solve it.',sum,mathTip]
 }
}
function fishView(r){
 const ordered=r.id===20;
 const slots=ordered?r.seq.length:1;
 const target=ordered?'':`<div class="sequence">${r.a-1}　?　${r.a+1}</div>`;
 const net=Array.from({length:slots},(_,i)=>'<span class="catchSlot">'+(r.net[i]??'')+'</span>').join('');
 const pond=r.options.map(v=>`<button data-a="ans${v}" class="fish" ${r.net.includes(v)?'disabled':''}><b>${v}</b></button>`).join('');
 return `<section class="panel fishing"><h2>${lesson(r)[0]}</h2>${target}<div class="net">🎣 ${net}</div><div class="answers grid pond">${pond}</div><div class="fishHint" role="status">${r.miss?'💡 '+lesson(r)[2]:''}</div></section>`
}
function catchFish(r,v,button){
 const slot=document.querySelectorAll('.catchSlot')[r.net.length];
 if(!slot||!button.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return answerNow(v,button);
 locked=true;
 const from=button.getBoundingClientRect(),to=slot.getBoundingClientRect();
 const x=to.left+to.width/2-from.left-from.width/2,y=to.top+to.height/2-from.top-from.height/2;
 const fish=button.querySelector('b');
 button.style.zIndex=2;
 const flight=fish.animate([{transform:'translate(0,0)'},{transform:'translate('+x*.55+'px,'+(y-28)+'px) rotate(15deg) scale(.8)'},{transform:'translate('+x+'px,'+y+'px) scale(.45)'}],{duration:490,fill:'forwards',easing:'ease-in-out'});
 flight.onfinish=flight.oncancel=()=>{
  if(!button.isConnected||kid.round!==r||page!=='round')return;
  locked=false;answerNow(v,button)
 }
}
function balanceView(r){
 const sides=[r.a,r.b].map((count,i)=>`<div class="crate" data-side="${i}"><strong>${count}</strong><div class="bunch">${Array.from({length:count},()=>`<button class="banana" data-a="banana${i}" aria-label="Move one banana ${i?'left':'right'}">🍌</button>`).join('')}</div></div>`).join('');
 return `<section class="panel"><h2>Make both baskets equal.</h2><p>Drag or tap a banana to move it.</p><div class="baskets">${sides}</div><p role="status">${r.miss?'Move one from the bigger group.':''}</p>${btn('check','Check','wide mint')}</section>`
}
function transfer(side){
 const r=kid.round;
 if(page!=='round'||locked||r?.id!==3||!(side?r.b:r.a))return;
 r.a+=side?1:-1;r.b+=side?-1:1;r.miss=0;
 save();show('round')
}
let drag;
document.addEventListener('pointerdown',e=>{
 const item=e.target.closest('.banana');
 if(!item||drag||locked||!e.isPrimary||e.button!==0)return;
 item.setPointerCapture(e.pointerId);
 drag={item,id:e.pointerId,x:e.clientX,y:e.clientY,side:Number(item.dataset.a.at(-1)),round:kid.round}
});
document.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId||!drag.item.isConnected)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<6)return;
 drag.moved=true;drag.item.style.transform='translate('+dx+'px,'+dy+'px) scale(1.15)';
 drag.item.classList.add('moving');
 const rect=document.querySelectorAll('.crate')[1-drag.side].getBoundingClientRect();
 document.querySelectorAll('.crate')[1-drag.side].classList.toggle('over',e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom)
});
function drop(e){
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;
 if(!d.moved||!d.item.isConnected)return;
 const dest=document.querySelectorAll('.crate')[1-d.side],rect=dest.getBoundingClientRect();
 dest.classList.remove('over');d.item.classList.remove('moving');d.item.style.transform='';
 // Ignore the synthetic click that can follow a drag, including a missed drop.
 d.item.onclick=ev=>ev.stopPropagation();setTimeout(()=>d.item.onclick=null,400);
 if(e.type==='pointerup'&&kid.round===d.round&&e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){
  sounds.sync();sounds.effect('tap');transfer(d.side)
 }
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,drop);
function unlockScene(stop,next,reward,quick){
 const end=next===undefined,place=end?null:places[zone(next)];
 return `<section class="panel victory" role="status"><div class="rays">✨ 🏆 ✨</div><h2>${stop[1]} complete!</h2><p>⭐⭐⭐⭐⭐ · +1 star</p>${reward}<div class="parade">${names.map((_,i)=>pet(i,'yay')).join('')}</div>
 <div class="reveal land${end?5:zone(next)}"><b>${end?'All adventures complete!':'New adventure unlocked!'}</b><div class="postcard">${end?'🏅':place[0]}</div><h2>${end?'Island champion':place[1]}</h2><p>${end?'You finished every trail in Sipnayan!':place[2]}</p></div>
 ${quick||end?finishButtons(stop[3].at(-1),quick):btn('start'+next,'Explore '+place[1]+' →','wide gold')}</section>`
}

function roundView(){
 const r=kid.round,z=zone(r.id);
 return '<div class="land land'+z+'"><small>'+places[z][0]+' '+titles()[r.id]+' · '+names[guide(r.id)]+'</small></div>'+
 (r.id>=21?'<div class="row small">'+pet(guide(r.id),r.miss?'hint':'')+'<b>'+(r.n+1)+' / 5</b></div>'+extraView(r):classicView())+
 btn('hint','💡 Hint','wide gold')
}
// Each unit keeps its identity as it moves between columns.
function regroupView(r){
 const {a,b,operation:op,stage}=r,add=op==='+',tens=Math.floor(a/10);
 const loose=a%10+(add?b:0),fixed=tens-(add?0:1);
 const bar=x=>Array.from({length:10},(_,i)=>tile(x*13+5,115-11*i,'rod')).join('');
 function tile(x,y,cls,style=''){
  return `<i class="${cls}" style="left:${x}px;top:${y}px;${style}"></i>`
 }
 function dot(i){return [143+(i%5)*19,12+Math.floor(i/5)*30]}
 let tiles=Array.from({length:fixed},(_,i)=>bar(i)).join('');
 const rest=add?loose-10:loose;
 for(let i=0;i<10;i++){
  const [x,y]=dot(rest+i),bx=fixed*13+5,by=115-11*i;
  const rod=add?stage>0:!stage;
  const remove=!add&&stage===2&&rest+i>=rest+10-b;
  const motion=`--x:${rod?x-bx:bx-x}px;--y:${rod?y-by:by-y}px;--lag:${i*65}ms`;
  tiles+=tile(rod?bx:x,rod?by:y,(rod?'rod':'unit')+(stage===1?' exchanging':'')+(remove?' removed':'')+(!stage&&add&&rest+i>=a%10?' incoming':''),motion)
 }
 for(let i=0;i<rest;i++){const [x,y]=dot(i);tiles+=tile(x,y,'unit')}
 const caption=!stage?(add?
  `Start with ${a}. Add ${quantity(b,'purple dot')}. Now there are ${loose} loose dots. Let's group 10.`:
  `We need to take away ${b}, but ${loose===1?'only 1 dot is loose':loose?'only '+loose+' dots are loose':'no dots are loose'}. Open one bar.`):
  add?`10 dots made one new bar. Count by tens, then add the loose dots.`:
  stage===1?`One bar became 10 dots. Now there are ${loose+10} loose dots.`:
  `We took away ${quantity(b,'dot')}. Count the bars and the dots left.`;
 const ready=add?stage>=1:stage===2;
 return `<section class="panel regroup"><h2>${a} ${op} ${b} = ${slot}</h2><small>One bar = 10 dots · One dot = 1</small>
 <div class="legend"><span>Tens</span><span>Ones</span></div><div class="mat">${tiles}</div>
 <p aria-live="polite">${caption}</p>
 ${!stage?btn('trade',add?'Join 10 dots':'Open one bar','gold wide'):!ready?btn('take','Take away '+b,'gold wide'):grid(r.options.map(v=>btn('ans'+v,v,'pick')).join(''))}
 ${stage?btn('resetTrade','↺ See it again','wide pick'):''}</section>`
}
function balloonView(r){
 return `<section class="panel sky"><h2>Pop the answer!</h2>
 <div class="cloudSum">${r.a} ${r.operation} ${r.b} = ${slot}</div>
 <div class="floatField">${r.options.map((v,i)=>`<button class="orb" data-a="ans${v}" style="--paint:${['#ff8695','#ffd44c','#77eac8','#c5acff'][i]};--offset:-${i*.67}s"><b>${v}</b><i></i></button>`).join('')}</div>
 <div class="fiesta">${r.miss?'Try another balloon!':'🎪　🎡　🎪'}</div></section>`
}
function popBalloon(button){
 const rect=button.getBoundingClientRect();
 const burst=document.createElement('div');burst.className='popBurst';
 burst.style.left=rect.left+rect.width/2+'px';burst.style.top=rect.top+rect.height/2+'px';
 burst.innerHTML=Array.from({length:12},(_,i)=>`<i style="--angle:${30*i}deg;background:${['#f83e73','#6252c9','#ffae00','#00987d'][i%4]}"></i>`).join('');
 document.body.appendChild(burst);button.classList.add('popped');sounds.effect('pop');setTimeout(()=>burst.remove(),500)
}

function classicView(){
 const r=kid.round,{id,n,options,miss,stage}=r;
 if(id===3)return balanceView(r);
 if(id===4)return balloonView(r);
 if(id===17)return regroupView(r);
 if(id===1||id===20)return fishView(r);
 const [prompt,board,hint]=lesson(r);
 let choices='';
 if(id===0||id===12){
  choices=`<div class="row">${id===0?btn('less','− Put back','pick')+btn('more','+ Pick one','gold'):btn('left','←','blue')+btn('right','→','blue')}</div>${btn('check','Done','mint wide')}`
 }else if(id===8){
  choices='<div class="stack">'+options.map(v=>btn('ans'+v,group(v,'🐚'),'pick')).join('')+'</div>'
 }
 else if(id===18&&!stage)choices=grid(btn('addStep','Add','mint')+btn('subStep','Subtract','blue'));
 else{
  const label=v=>[2,7].includes(id)?shape(v):id===15?['Even','Odd'][v]:id===16?['&gt;','&lt;','='][v]:v;
  choices=`<div class="answers grid">${options.map(v=>btn('ans'+v,label(v),'pick')).join('')}</div>`;

 }
 return `<div class="meter"><div style="width:${20*(n+1)}%"></div></div>
 <div class="row small"><span>${pet(guide(id),miss?'hint':'')}</span><b>${n+1} / 5</b></div>
 <section class="panel"><h2>${prompt}</h2>
 ${board!==''?`<div class="board">${board}</div>`:''}
 <p role="status">${miss?'💡 '+hint:''}</p>${choices}</section>
 `
}
function retry(){
 sounds.effect('low');
 kid.round.help=true;kid.round.miss++;save();show('round')
}
// Reveal grouping only after the child has solved the problem.
function showGroups(r,reduce){
 const board=main.querySelector('.board');
 if(!board)return 0;
 const parity=r.id===15;
 const groups=parity?Array.from({length:Math.ceil(r.a/2)},(_,i)=>i*2+1<r.a?'● ●':'●'):
  Array.from({length:r.data[0]},()=> (r.id===33?'🍌':'●').repeat(r.answer));
 const icon=r.id===33?'🙂 ':r.id===35?'🧺 ':'';
 const caption=parity?`<small>${r.a} is ${r.a%2?'odd. One dot is left over.':'even. No dots are left over.'}</small>`:'';
 board.innerHTML='<div class="solvedGroups">'+groups.map(g=>'<span class="'+(parity?(g==='●'?'soloDot':'dotPair'):'')+'">'+icon+g+'</span>').join('')+'</div>'+caption;
 if(!reduce)board.querySelectorAll('span').forEach((el,i)=>el.animate([
  {transform:'translateY(-8px) scale(.75)',opacity:0},{transform:'none',opacity:1}
 ],{duration:380,delay:i*Math.min(190,1300/groups.length),fill:'backwards'}));
 return parity?3400:2300
}
function paintAnswer(r){
 const scene=$('.scene');
 scene.style.setProperty('--result',inks[r.answer]);
 const label='<strong class="paintName">'+paints[r.answer]+'</strong>';
 if(r.id===38){
  scene.innerHTML='<div class="canvasPaint"><i></i><span>🖌️</span>'+label+'</div>'
 }else{
  scene.innerHTML='<div class="paintMix">'+r.data.map(v=>swatch(v)).join('')+'<i></i>'+label+'</div>'
 }
 return 2600
}
function confirmChoice(r,button){
 if(!button?.animate)return 0;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(r.id===1||r.id===20)return 1050;
 if(r.id===38||r.id===39)return paintAnswer(r);
 const box=$('.answerSlot');
 const groupTime=[15,33,35].includes(r.id)?showGroups(r,reduce):0;
 if(r.id===4&&!reduce)popBalloon(button);
 if(box){
  const src=button.getBoundingClientRect(),dest=box.getBoundingClientRect();
  const dx=src.left+src.width/2-dest.left-dest.width/2,dy=src.top+src.height/2-dest.top-dest.height/2;
  if(r.id===2)box.innerHTML=shape(r.answer);
  else box.textContent=button.textContent.trim();
  box.classList.add('solved');
  if(!reduce)box.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.8)',background:'#fffdf5',color:'#18274a'},
   {transform:'scale(1.14)',offset:.72},{transform:'scale(1)'}],{duration:r.id===4?700:450,easing:'ease-out'});
  return groupTime||(r.id===4?1900:1450)
 }
 const target=({0:'.basket',3:'.baskets',12:'.here',22:'.cashTray',24:'.cashTray',25:'.cashTray'})[r.id];
 const element=(target&&$(target))||button;
 element.classList.add('correctPick');
 if(!reduce&&r.id!==0)element.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:440});
 return groupTime||1200
}
function answerNow(v,button){
 const r=kid.round;
 if(locked||!r)return;
 if(v!==r.answer)return retry();
 if(r.id===25&&!r.stage){
  r.stage=1;r.answer=Number(r.labels[v].split('₱')[1]);r.miss=0;r.picked=0;r.tray=[];
  sounds.effect('tap');save();show('round');return
 }
 if(r.id===20){
  r.net.push(v);
  if(r.net.length<r.seq.length){
   r.answer=r.seq[r.net.length];r.miss=0;save();show('round');
   sounds.effect('tap');return
  }
  // Replace the last flying fish with the same settled slot as earlier picks.
  main.innerHTML=header()+roundView()
 }
 locked=true;
 const wait=confirmChoice(r,button);
 album(kid);kid.stars++;rememberTask(r);record(r);
 const {id,n,quick}=r;
 if(n===4){
  kid.lastGame=id;
  if(quick)(kid.rotation??=[]).push(id)
 }
 kid.round=null;
 const fresh=n===4&&!kid.done.includes(id);
 if(fresh)kid.done.push(id);
 const stop=places[zone(id)],cleared=n===4&&stop[3].every(i=>kid.done.includes(i));
 const grand=fresh&&cleared;
 const reward=n===4?award():'';
 if(n<4){question(id,n+1,false,r.seen||[itemKey(r)]);kid.round.quick=!!quick}save();
 if(wait){timer=setTimeout(celebrate,wait);return}
 celebrate();
 function celebrate(){
 sounds.effect(grand?'triumph':'win');
 const confetti=Array.from({length:grand?86:42},(_,i)=>`<i style="left:${rand(98)}%;background:${['#eb6384','#ffbc08','#14846e','#7363ed'][i%4]};animation-delay:${rand(450)}ms"></i>`).join('');
 main.innerHTML=header()+`<div class="confetti" aria-hidden="true">${confetti}</div>`+(grand?unlockScene(stop,nextLevel(),reward,quick):`<section class="panel" role="status">${pet(guide(id),'yay')}<h2>${kid.stars%25===0?'🏆 '+fmt(kid.stars)+' stars!':n===4?'Round complete!':'Great job!'}</h2><p>⭐ +1</p>${id===36?cottage(n+1):''}${reward}${n===4?`<p>⭐⭐⭐⭐⭐</p>${cleared?'<p>'+names[guide(id)]+' finished the '+stop[1]+' trail with you!</p>':''}<div class="stack">${finishButtons(id,quick)}</div>`:''}</section>`);
 window.scrollTo(0,0);
 if(n<4){timer=setTimeout(()=>show('round'),2300);return}
 page='finish';
 // Put the spotlight after the confetti, then restore the round summary.
 const panel=main.querySelector?.('.panel');
 if(panel)panel.inert=true;
 timer=setTimeout(()=>{
  const spotlight=document.createElement('div');
  spotlight.className='spotlight';
  spotlight.setAttribute('role','status');
  spotlight.innerHTML=reward;
  main.appendChild(spotlight);
  timer=setTimeout(()=>{
   spotlight.remove();locked=false;
   if(panel)panel.inert=false;
   if(quick&&!completeSet())quickPlay()
  },3000)
 },2200)
 }
}
setInterval(trackTime,5000);
show();
