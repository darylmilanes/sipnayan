// Stable activity IDs follow the original 21 lessons.
const extra=[
 ['🪙','Peso coins and bills'],['🏪','Corner Store'],['🧺','Market Adventure'],['💵','Count the change'],['🛍️','Shopping budget'],['🥭','Island stories'],
 ['🕰️','Clock Quest'],['📆','Calendar'],['📏','Length'],['⚖️','Weight'],['🥛','Capacity'],['🍰','Rice Cake Slices'],['🍌','Share equally'],['🍍','Equal groups'],['➗','Division'],['🛖','Build a Bamboo House'],['🎉','Festival Hunt'],['🌈','Color Hunt'],['🎨','Paint Lab']
];
const places=[
 ['🌾','Banaue rice fields','Kiko needs help counting the harvest.',[0,6,38,5,1,3,8,20]],
 ['🏖️','Palawan beach','Pawi needs a trail of shapes to reach the sea.',[7,39,2,14,15,16,12]],
 ['<img class="miniJeep" src="jeepney.webp" alt="Jeepney">','Manila streets','Help Tala get the passengers to town and count their shells.',[9,10,11,19,4,13,17,18]],
 ['🏝️','Cebu market','Kiko is shopping for a picnic. Help him pay.',[21,22,23,24,25,26]],
 ['🛖','Bohol village','Build a house with Pawi and get ready for the guests.',[36,29,30,31,27,28]],
 ['🎊','Davao festival','Tala wants everyone to get a fair share of the treats.',[32,33,34,35,37]]
];
const route=places.flatMap(p=>p[3]);
const zone=id=>places.findIndex(p=>p[3].includes(id));
const guides=[0,2,1,0,2,1];
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const season=()=>['New Year','Flower Festival','Summer picnic','Summer picnic','Harvest Festival','Independence Day','Town fiesta','Town fiesta','Lantern season','MassKara Festival','Lantern season','Christmas'][new Date().getMonth()];
function historyFor(id){return (kid.log||[]).filter(e=>e[1]===id)}
function skill(id){
 const all=historyFor(id),recent=all.slice(-10),solo=recent.filter(e=>!e[2]).length;
 const rate=solo/(recent.length||1);
 return {all,solo,rate,mastered:recent.length>=8&&rate>=.8,last:all.at(-1)?.[0]||0}
}
function difficulty(id){
 const s=skill(id);
 return Math.max(0,Math.min(3,kid.age-4+(s.all.length<5?0:s.rate>=.9?1:s.rate<.6?-1:0)))
}
function plan(){
 const weak=route.filter(id=>skill(id).all.length>=3&&skill(id).rate<.7).sort((a,b)=>skill(a).rate-skill(b).rate);
 const review=route.filter(id=>skill(id).last&&Date.now()-skill(id).last>3*86400000).sort((a,b)=>skill(a).last-skill(b).last);
 // Recommend concrete activities first. Advanced trails stay available for exploration.
 const stages=[
  [6,5,0,1,7,8,3,2,37,38,39],
  [20,9,10,11,12,19,4,36,33,21],
  [14,15,16,13,18,22,23,26,27,28,29,30,31],
  [17,24,25,32,34,35]
 ];
 const ready=stages.slice(0,kid.age-3).flat();
 const next=ready.find(i=>!kid.done.includes(i))??ready.find(i=>!skill(i).mastered)??route.find(i=>!kid.done.includes(i))??6;
 return {weak,review,next,pick:weak[0]??review[0]??next}
}
function daily(){
 if(kid.day?.date!==dateKey()||!available(kid.day.id)){
  kid.day={date:dateKey(),id:focusId(),done:false};save()
 }
 return kid.day
}
function record(r){
 const assisted=!!(r.help||r.miss);
 (kid.log??=[]).push([Date.now(),r.id,+assisted,r.miss||0]);
 if(kid.log.length>6000)kid.log.shift();
 if(r.n===4&&daily().id===r.id)kid.day.done=true
}
const foods=['🥭 mango','🍌 banana','🍍 pineapple','🥥 coconut','🥖 bread roll','🍚 rice bowl','🍢 barbecue stick','🥚 egg','🌽 ear of corn','🍠 sweet potato','🧃 juice box','✏️ pencil','📓 notebook'];
// Product names are drawn from the local store catalog. Keep the picture
// separate so the first spoken word determines the article.
function productPhrase(item,capital=false){
 const [picture,...words]=item.split(' ');
 const name=words.join(' ');
 const article=/^[aeiou]/i.test(name)?'an':'a';
 return (capital?picture+' A'+article.slice(1)+' '+name:article+' '+name+' '+picture)
}
const fmt=n=>n.toLocaleString('en-US');
function quantity(n,one,many=one+'s'){return fmt(n)+' '+(n===1?one:many)}
function fixSavedPrompt(r){
 if(!r?.q)return;
 if(r.id===21){
  const commas=(_,v)=>'₱'+fmt(Number(v));
  r.q=r.q.replace(/₱(\d{4,})/g,commas);
  r.hint=r.hint.replace(/₱(\d{4,})/g,commas)
 }
 for(const food of foods){
  r.q=r.q.replace('on a '+food+'.','on '+productPhrase(food)+'.');
  if(r.q.startsWith(food+' costs'))r.q=r.q.replace(food,productPhrase(food,true))
 }
 r.q=r.q.replace(/\b1 mangoes\b/g,'1 mango').replace(/\b1 bananas\b/g,'1 banana')
}
const pesos=[1,5,10,20,50,100,200,500,1000];
const paints=['red','yellow','blue','orange','green','purple','white','pink','light blue'];
const inks=['#df303d','#ffdc20','#2568db','#ff8621','#179755','#8a45cf','#ffffff','#ff99c8','#85dafa'];
function swatch(i){return '<span class="swatch" role="img" aria-label="'+paints[i]+'" style="background:'+inks[i]+'"></span>'}
function makeExtra(id,n,L,task=poolFor(id,n,L)[rand(poolFor(id,n,L).length)]){
 const max=[5,10,15,20][L],pick=a=>a[rand(a.length)];
 let [a,b]=task,q='',board='',hint='',answer=0,labels=[],options=[],unit='',data=[];
 const food=pick(foods),m=season();
 switch(id){
 case 21:{
  const bank=n%2===1;
  const value=a;answer=b;
  q=`How many ₱${fmt(value)} ${bank?'bills':'coins'} make ₱${fmt(value*answer)}?`;
  board=bank?'💵':'🪙';hint=`Keep adding ₱${fmt(value)} until you reach the total.`;break
 }
 case 22:
  answer=a;q=`Pay exactly ₱${answer} for the ${food}.`;hint='Start with the largest coin or bill that fits.';break;
 case 23:
  q='How much do both items cost?';board=`${food} ₱${a} + ${pick(foods.filter(f=>f!==food))} ₱${b}`;answer=a+b;hint='Add the two prices.';unit='₱';break;
 case 24:{
  const cash=[10,20,50,100][L];q=`${productPhrase(food,true)} costs ₱${a}. The customer pays ${money(cash)}. How much change should you give back?`;answer=cash-a;hint='Count up from the price to the amount paid.';unit='₱';break
 }
 case 25:
  q=`You had ₱${a+b}. You spent ₱${a} on ${productPhrase(food)}. Which item can you still buy?`;
  labels=[`🥛 ₱${1+rand(b)}`,`🍍 ₱${b+1}`,`🥪 ₱${b+3}`];hint='Take away what you spent. Compare what is left with each price.';break;
 case 26:
  q=`At the town market, Ana packs ${quantity(a,'mango','mangoes')} and ${quantity(b,'banana')}. How many pieces of fruit does she pack in all?`;answer=a+b;board='🥭 🍌';hint='Count both kinds of fruit together.';break;
 case 27:{
  data=[a,b];
  const time=h=>`${(h-1)%12+1}:${String(b).padStart(2,'0')}`;
  q='What time does the clock show?';labels=[time(a),time(a+1),time(a+2),time(a+3)];hint='Read the short hand for hours. Count by fives for the long hand.';break
 }
 case 28:{
  const year=new Date().getFullYear(),month=task[0],date=new Date(year,month,1),days=new Date(year,month+1,0).getDate();
  a=task[1];const day=(date.getDay()+a-1)%7;
  const week=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  q=`What day of the week is ${date.toLocaleString('en-US',{month:'long'})} ${a}, ${year}?`;
  data=[date.getDay(),days,a];labels=[week[day],week[(day+1)%7],week[(day+6)%7]];hint='Follow the date up to the top of its column.';break
 }
 case 29:case 30:case 31:{
  const [thing,u]=[['ribbon','cm'],['rice','kg'],['water','L']][id-29];
  if(n===0){
   q='Which unit measures the '+['length of a pencil','weight of a bag of rice','capacity of a water jug'][id-29]+'?';
   labels=['cm','kg','L'];answer=id-29;hint='Think about a ruler, a scale, or a measuring cup.';
  }else{
   const compare=n%2===1;
   q=compare?['What is the difference in length between the ribbons?','What is the difference in weight between the bags of rice?','What is the difference between the two amounts of water?'][id-29]:'How much '+thing+' is there in all?';
   if(compare&&a===b)b++;
   board=a+' '+u+' and '+b+' '+u;
   answer=compare?Math.abs(a-b):a+b;unit=' '+u;
   hint=compare?'Subtract the smaller amount from the larger one.':'Add the amounts together.'
  }
  break
 }
 case 32:
  q='What fraction of the rice cake is yellow?';data=[a,b];labels=[a+'/'+b,b+'/'+b,a+'/'+(b+1)];hint='Count the yellow pieces first. Then count all equal pieces.';break;
 case 33:case 34:case 35:

  q=id===33?`Share ${a*b} bananas equally among ${a} friends. How many bananas does each friend get?`:id===34?`There are ${a} groups of ${quantity(b,'pineapple')}. How many pineapples are there in all?`:`${a*b} ÷ ${a} = ?`;
  answer=id===34?a*b:b;data=[a,b];hint=id===34?'Add the same amount for each group.':'Give one to each group. Keep going until none are left.';break;
 case 36:
  q='Pick a '+['triangle for the roof','square for the wall','rectangle for the door','circle for the window','rectangle for the steps'][n]+'.';
  labels=['▲','■','▬','●'];answer=[0,1,2,3,2][n];hint='Count the straight sides. Compare their lengths.';break;
 case 38:{
  const colors=[a,...mix([0,1,2,3,4,5].filter(v=>v!==a)).slice(0,Math.min(3,L+1))];
  answer=colors[0];options=mix(colors);q='Find the '+paints[answer]+' paint.';
  hint=['Think of a ripe tomato.','Think of a ripe banana.','Think of a clear sky.','Think of a carrot.','Think of a leaf.','Think of an eggplant.'][answer];break
 }
 case 39:{
  const recipes=[[0,1,3],[1,2,4],[0,2,5],[0,6,7],[2,6,8]];
  const recipe=recipes[a];data=mix(recipe.slice(0,2));answer=recipe[2];
  options=mix([answer,...mix([3,4,5,7,8].filter(v=>v!==answer)).slice(0,2)]);q='Mix these paints. What color do you get?';
  hint=['Think of a pumpkin.','Think of grass.','Think of grapes.','','White makes red lighter.','White makes blue lighter.'][answer-3];break
 }
 case 37:
  const target=new Date().getMonth()===11?'⭐':'🌸';
  answer=a;
  q=m+'! Count only the '+(target==='⭐'?'stars.':'flowers.');
  data=mix([...Array(answer).fill(target),...Array(2+rand(4)).fill('🎈')]);
  hint='Skip the balloons. Count the other pictures.';break
 }
 if(labels.length)options=mix(labels.map((_,i)=>i));
 else if(!options.length){
  const pool=Array.from({length:11},(_,i)=>answer-5+i).filter(v=>v>0&&v!==answer);
  options=mix([answer,...mix(pool).slice(0,Math.min(3,L+1))])
 }
 return {id,n,q,board,hint,answer,options,labels,data,unit,miss:0,picked:0}
}
function picture(r){
 const [a,b,c]=r.data;
 switch(r.id){
 case 21:return '<span class="currency">'+esc(r.board)+'</span> '+esc(r.q.split(' ')[2]);
 case 23:return marketSum(r);
 case 26:return '<span class="produce">🥭</span><span class="produce">🍌</span>';
 case 29:case 30:case 31:{
  const icon=['📏','⚖️','🥛'][r.id-29];
  return (r.board||icon).split(' and ').map(v=>'<span class="measure">'+esc(v)+'</span>').join(' and ')
 }
 case 27:return `<svg width="170" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="white" stroke="#238478" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<text text-anchor="middle" x="${80+60*Math.sin(i*Math.PI/6)}" y="${85-60*Math.cos(i*Math.PI/6)}" font-size="14">${i||12}</text>`).join('')}<path d="M80 80V48" transform="rotate(${30*a+b/2} 80 80)" stroke="#192745" stroke-width="7"/><path d="M80 80V29" transform="rotate(${6*b} 80 80)" stroke="#e34c51" stroke-width="4"/></svg>`;
 case 28:return '<div class="calendar">'+['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>'<b>'+d+'</b>').join('')+'<i></i>'.repeat(a)+Array.from({length:b},(_,i)=>`<span class="${i+1===c?'gold':''}">${i+1}</span>`).join('')+'</div>';
 case 32:return `<div class="cake">${Array.from({length:b},(_,i)=>`<i class="${i<a?'gold':'blue'}"></i>`).join('')}</div>`;
 case 33:return '<span class="friendFace">🙂</span>'.repeat(a);
 case 35:return '<div class="sharing">'+Array.from({length:a},()=>'<span class="shareGroup">🧺</span>').join('')+'</div>';
 case 34:return `<div class="fruit">${('<div>'+'🍍'.repeat(b)+'</div>').repeat(a)}</div>`;
 case 36:return cottage(r.n);
 case 38:return '🖌️';
 case 39:return swatch(a)+' + '+swatch(b)+' = '+slot;
 case 37:return typeof a==='string'?'<div class="group">'+r.data.map(x=>'<i>'+x+'</i>').join('')+'</div>':group(a,new Date().getMonth()===11?'⭐':'🌸');
 default:return esc(r.board)
 }
}
function cottage(n){
 return `<svg viewBox="0 0 200 145" width="190"><rect y="121" width="200" height="24" rx="10" fill="#8bce90"/>${['<path fill="#df993a" d="M16 63L100 6L184 63Z"/>','<rect x="67" y="63" width="66" height="66" fill="#bb753e"/>','<rect x="74" y="88" width="20" height="41" fill="#633c2c"/>','<circle cx="114" cy="85" r="11" fill="#aff4ff"/>','<rect x="66" y="127" width="36" height="8" fill="#925335"/>'].slice(0,n).join('')}</svg>`
}
function marketSum(r){
 // Recover the same two prices for a saved earlier v2.3 round.
 const lines=r.board.split(' + ').map(line=>line.split(' ₱'));
 return `<div class="receipt">${lines.map(([item,price],i)=>`<div><span>${esc(item)}</span><b>${i?'+':''}</b><strong>₱${esc(price)}</strong></div>`).join('')}
 <div class="total"><span>Total</span><b></b>${slot}</div></div>`
}
function checkout(r){
 const giving=r.id===24,budget=r.id===25;
 const prompt=budget?'You chose the milk. Pay exactly '+r.labels[0].split(' ')[1]+'.':r.q;
 const tray=r.tray||[];
 return `<section class="panel counter"><h2>${giving?'You’re the cashier!':'You’re shopping!'}</h2>
 <p>${esc(prompt)}</p><div class="cashTray"><strong>${giving?'Change':'Payment'} · ₱${r.picked}</strong>
 <div>${tray.length?tray.slice(-7).map(v=>'<span>'+money(v)+'</span>').join(' '):'Tap the coins or bills below.'}</div></div>
 ${grid(pesos.slice(0,5).map(v=>btn('pay'+v,money(v),'pick')).join('')+btn('undo','↶ Undo','pink'))}
 ${r.miss?'<p>💡 '+(r.picked>r.answer?'Too much. Take some back.':'Add a little more.')+'</p>':''}
 ${btn('check',giving?'Give change':'Pay','wide mint')}${r.picked?btn('empty','Clear','wide pick'):''}</section>`
}
function money(v){return (v<=20?'🪙':'💵')+' ₱'+fmt(v)}

function extraView(r){
 if(r.id===22||r.id===24||(r.id===25&&r.stage))return checkout(r);
 let choices=grid(r.options.map(v=>btn('ans'+v,r.labels.length?esc(r.labels[v]):r.unit==='₱'?'₱'+v:v+r.unit,'pick')).join(''));
 if(r.id===38||r.id===39)choices=grid(r.options.map(v=>btn('ans'+v,swatch(v)+(r.id===39?'<br>'+paints[v]:''),'paint')).join(''));
 return `<section class="panel"><h2>${r.id===35?esc(r.q).replace('?',slot):esc(r.q)}</h2><div class="board scene">${picture(r)||extra[r.id-21][0]}</div>${r.miss?'<p>💡 '+esc(r.hint)+'</p>':''}${choices}</section>`
}
const stickers=['🥭','🐚','🚐','🥥','🌺','🦋','🦜','🐬','🌈','🏆',
 '🐢','🦀','🐳','🦑','🐡','🐠','🪸','🦭','🐙','🐧',
 '🌴','🍍','🍉','🍌','🌻','🌵','🪷','🍓','🍒','🥑',
 '🐒','🐣','🐼','🐝','🦊','🐯','🐘','🐶','🐱','🐰',
 '🪁','🚀','🎡','🍦','🎨','🎸','🛸','👑','💎','🌟'];
function album(child){
 if(!Array.isArray(child.stamps))child.stamps=stickers.map((_,i)=>+(i<10&&child.stars>=5*(i+1)));
 return child.stamps
}
function award(){
 const book=album(kid),ids=stickers.map((_,i)=>i),missing=ids.filter(i=>!book[i]);
 const pool=missing.length?missing:ids,index=pool[rand(pool.length)];
 book[index]=(book[index]||0)+1;
 kid.latest=index;
 return `<div class="prize"><span>${stickers[index]}</span><b>${book[index]===1?'New sticker!':'Sticker × '+fmt(book[index])}</b><small>${book.filter(Boolean).length} of ${stickers.length} collected</small></div>`
}
function collection(){
 const book=album(kid),count=book.filter(Boolean).length;
 return `<h2>Sticker collection</h2>${completeSet()?btn('studio','✨ Sticker scenes','wide gold'):''}<section class="panel"><b>${count} of ${stickers.length} collected</b>
 <p>Finish five questions to earn a surprise sticker!</p>
 <div class="album">${stickers.map((s,i)=>book[i]?`<div class="stamp ${i===kid.latest?'latest':''}">${s}${book[i]>1?'<small>×'+fmt(book[i])+'</small>':''}</div>`:'<div class="stamp blank">?</div>').join('')}</div></section>`
}
function dressed(){return pet(kid.avatar)}
// First unfinished activity plus completed and previously started activities.
function nextLevel(){return route.find(id=>!kid.done.includes(id))}
function available(id){
 return route.includes(id)&&(id===nextLevel()||kid.done.includes(id)||kid.round?.id===id||kid.opened?.includes(id))
}
function focusId(){return kid.round?.id??nextLevel()??plan().pick}
function journey(){
 const next=nextLevel();
 return `<h2>Adventure map</h2><p>${kid.done.length} of ${route.length} complete</p>
 <div class="islands">${places.map(([icon,name,,ids],i)=>{
  const unlocked=ids.some(available);
  const label=`<i>${icon}</i>${name}<small>${unlocked?ids.filter(x=>kid.done.includes(x)).length+' / '+ids.length:'🔒 Locked'}</small>`;
  return unlocked?btn('zone'+i,label,'island'):'<div class="island shut">'+label+'</div>'
 }).join('')}</div>
 <p>${next===undefined?'All trails unlocked!':'Finish one round to unlock the next game.'}</p>`
}
function visit(i){
 const [icon,name,story,ids]=places[i],done=ids.every(id=>kid.done.includes(id));
 const open=ids.filter(available),focus=focusId();
 if(!open.length)return;
 popup(`<div class="land land${i}">${pet(guides[i],done?'yay':'')}<h2>${icon} ${name}</h2><p>${done?'You helped '+names[guides[i]]+' finish this trail!':story}</p></div>${open.map(id=>btn('start'+id,(kid.done.includes(id)?'⭐ ':'▶ ')+titles()[id],focus===id?'wide gold':'wide pick')).join('')}`)
}
function trackTime(){
 if(!kid||document.hidden||page!=='round'||locked||modal.open||Date.now()-lastTouch>90000)return;
 const days=kid.minutes??={},key=dateKey();
 days[key]=(days[key]||0)+5;
 save();
 if(kid.reminder&&days[key]% (kid.reminder*60)===0)popup('<h2>Time for a stretch!</h2><p>Rest your eyes and take a little break.</p>'+btn('home','Go home','mint wide'))
}
let lastTouch=Date.now();
function summary(start,end){
 const rows=(kid.log||[]).filter(e=>e[0]>=start&&e[0]<end);
 const secs=Object.entries(kid.minutes||{}).reduce((s,[day,v])=>s+(day>=dateKey(new Date(start))&&day<=dateKey(new Date(end-1))?v:0),0);
 return [rows.length,rows.filter(e=>!e[2]).length,Math.round(secs/60)]
}
function periods(){
 const now=new Date(),y=now.getFullYear(),m=now.getMonth(),d=now.getDate(),w=d-(now.getDay()+6)%7;
 return [['Today',d,d+1],['This week',w,w+7],['Last week',w-7,w],['This month',1,32],['Last month',0,1]].map(([s,a,b],i)=>[s,...summary(+new Date(y,m-(i===4?1:0),i===4?1:a),+new Date(y,m+(i===3?1:0),i===3?1:b))])
}
function rows(){
 return route.map(i=>{
  const s=skill(i),solo=s.all.filter(e=>!e[2]).length;
  return [titles()[i],solo,s.all.length-solo,s.mastered?'Mastered':s.all.length?'Learning':'New',difficulty(i)+1]
 })
}
function dashboard(keep=false){
 const p=plan();
 popup(`<h2>${esc(kid.name)} · Age ${kid.age}</h2><p>⭐ ${fmt(kid.stars)} · ${quantity(route.filter(i=>skill(i).mastered).length,'skill')} mastered</p>
 <div class="stats">${periods().map(([s,total,solo,min])=>`<p><b>${s}</b><br>${fmt(solo)} of ${fmt(total)} solved independently · ${fmt(min)} min</p>`).join('')}</div>
 <p>Active play time is approximate. Weeks start Monday. Reports use the latest 6,000 answers since v2.0.</p>
 ${available(p.pick)?btn('start'+p.pick,'Practice · '+titles()[p.pick],'wide mint'):''}
 <h3>Break reminder</h3>${grid([0,10,15,30].map(n=>btn('remind'+n,n?n+' min':'Off',(kid.reminder||0)===n?'gold':'pick')).join(''))}
 <div class="stack">${[['report','Download report (CSV)'],['sheet','Print practice sheet'],['cert','Achievement certificate'],['backup','Back up profiles and progress'],['restore','Restore profiles']].map(([a,l])=>btn(a,l,'blue')).join('')}</div>
 <p>Backups include progress and rewards. Unfinished rounds restart after import.</p><h3>Skill reports</h3><p>Mastery needs at least 8 answers and 80% independent success over the last 10.</p>
 ${rows().map(([name,x,y,state,l],j)=>`<details><summary>${name} · ${state}</summary><p>${fmt(x)} independent · ${fmt(y)} assisted · Level ${l}</p>${available(route[j])&&route[j]!==p.pick?btn('start'+route[j],'Practice','mint'):''}</details>`).join('')}`,keep)
}
function download(name,text,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function printPage(cert){
 if(cert&&!kid.done.length)return popup('<p>Finish one round to earn a certificate.</p>');
 const cap=[5,10,50,100][kid.age-4];
 const problems=Array.from({length:10},(_,i)=>{
  const a=1+rand(cap-1),b=1+rand(i%2?a:cap-a);
  return `<p>${i+1}.　${a} ${i%2?'−':'+'} ${b} = ______</p>`
 }).join('');
 popup(`<article><b>SIPNAYAN · ${dateKey()}</b><h2>${cert?'🏆 Certificate of Achievement':'Math practice'}</h2><h2>${esc(kid.name)}</h2>${cert?`<p>Completed ${quantity(kid.done.length,'activity','activities')} and earned ${quantity(kid.stars,'star')}!</p><p>${titles()[kid.done.at(-1)]}</p>`:problems}</article>${btn('print','Print or save as PDF','wide mint')}`)
}
let pending;
function parseBackup(str){
 const obj=JSON.parse(str),int=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
 if(obj.format!=='sipnayan2'||!Array.isArray(obj.kids)||!obj.kids.length)throw Error();
 return obj.kids.map(p=>{
  if(typeof p.name!=='string'||p.name.length>16||!int(p.age-4,3)||typeof p.age!=='number'||!int(p.avatar,names.length-1)||!int(p.stars,1e9)||!Array.isArray(p.done)||!p.done.every(i=>int(i,route.length-1)))throw Error();
  const k={name:p.name,age:p.age,avatar:p.avatar,stars:p.stars,done:[...new Set(p.done)],minutes:{},log:[]};
  for(const [key,max] of Object.entries({room:5,hat:4,growth:5,reminder:60}))if(int(p[key],max))k[key]=p[key];
  for(const [day,v] of Object.entries(p.minutes||{}))if(/^\d{4}-\d\d-\d\d$/.test(day)&&int(v,86400))k.minutes[day]=v;
  for(const [time,id,help,tries] of p.log||[]){
   if(!int(time,1e14)||!int(id,route.length-1)||!int(help,1)||!int(tries,1e6))throw Error();
   k.log.push([time,id,help,tries])
  }
  if(p.day?.date===dateKey()&&int(p.day.id,route.length-1))k.day={date:p.day.date,id:p.day.id,done:!!p.day.done};
  if(Array.isArray(p.stamps))k.stamps=stickers.map((_,i)=>int(p.stamps[i],1e9)?p.stamps[i]:0);
  if(int(p.latest,stickers.length-1))k.latest=p.latest;
  album(k);restoreLearning(p,k);
  k.opened=Array.isArray(p.opened)?p.opened.filter(i=>int(i,route.length-1)):[];return k
 })
}
function chooseBackup(){
 const input=document.createElement('input');input.type='file';input.accept='.json';
 input.onchange=async()=>{
  try{
   pending=parseBackup(await input.files[0].text());
   popup(`<p>Add ${quantity(pending.length,'saved profile')}? Existing profiles stay here. Unfinished rounds restart.</p>${btn('import','Add profiles','wide gold')}`)
  }catch{pending=null;popup('<p>Choose a valid Sipnayan backup.</p>')}
 };
 input.click()
}
function completeSet(){
 return route.every(id=>kid.done.includes(id))&&stickers.every((_,i)=>album(kid)[i]>0)
}
function quickPlay(){
 const remaining=route.filter(id=>!kid.done.includes(id));
 const pool=remaining.length?remaining:route;
 let choices=pool.filter(id=>!kid.rotation?.includes(id));
 if(!choices.length){kid.rotation=[];choices=[...pool]}
 const avoid=kid.round?.id??kid.lastGame;
 const others=choices.filter(id=>id!==avoid);
 if(others.length)choices=others;
 const id=choices[rand(choices.length)];
 if(kid.round?.id===id){kid.round.quick=true;save();show('round');return}
 if(kid.round)(kid.paused??={})[kid.round.id]=kid.round;
 if(kid.paused?.[id]){
  kid.round=kid.paused[id];delete kid.paused[id];kid.round.quick=true;save();show('round')
 }else{
  question(id,0,false);kid.round.quick=true;save();show('round')
 }
}
function finishButtons(id,quick){
 if(completeSet())return btn('studio','✨ Sticker scenes','gold wide');
 if(quick)return '<p>Get ready for the next game!</p>';
 const next=nextLevel();
 return (next===undefined?btn('shuffle','🎲 Quick Play','gold'):btn('start'+next,'Next · '+titles()[next],'mint'))+btn('start'+id,'Play again','gold')
}
// [sticker index, center x %, center y %] on the square artwork.
const pictures=[
 ['Space Treasure',[[41,22,32],[49,48,16],[46,75,36],[47,43,69],[48,84,68]]],
 ['Island Day',[[40,59,18],[20,19,42],[3,30,77],[11,76,68],[1,54,87]]],
 ['Coral Reef',[[10,33,22],[14,69,30],[15,48,49],[13,22,62],[16,71,76]]],
 ['Polar Bay',[[12,22,43],[19,81,36],[7,52,53],[17,78,81],[18,27,77]]],
 ['Fruit Stand',[[0,23,53],[21,51,48],[23,78,54],[22,37,82],[29,68,84]]],
 ['Garden Friends',[[5,30,24],[33,72,20],[26,69,45],[4,22,72],[24,79,76]]],
 ['Jungle Walk',[[6,25,20],[30,76,28],[32,28,55],[36,61,60],[35,40,81]]],
 ['Backyard Buddies',[[34,29,45],[31,61,46],[37,77,72],[38,43,74],[39,16,75]]],
 ['Town Fair',[[8,47,16],[42,23,46],[45,58,51],[43,82,66],[2,36,84]]],
 ['Art Studio',[[44,84,39],[25,28,44],[9,52,61],[27,24,77],[28,74,82]]]
];
let chosen=-1,resetGate=null,sceneIndex=-1,order=[],grab=null;
const matched=i=>kid.pictures?.[i]||[];
const solved=i=>matched(i).length===5;
const albumComplete=()=>pictures.every((_,i)=>solved(i));
function openPicture(i){
 sceneIndex=i;chosen=-1;
 order=mix(pictures[i][1].map(([v])=>v));
 show('studio');window.scrollTo(0,0)
}
function pictureBoard(i){
 const [name,items]=pictures[i];
 return `<div class="pictureBoard" style="background-image:url('scenes/${i}.webp')" role="group" aria-label="${name}">${items.map(([v,x,y])=>{
 const done=matched(i).includes(v);
 return `<button class="outline ${done?'placed':''}" data-a="spot${v}" data-piece="${v}" style="left:${x}%;top:${y}%" aria-label="${stickers[v]} ${done?'matched':'outline'}" ${done?'disabled':''}>${done?stickers[v]:'<canvas width="160" height="160"></canvas>'}</button>`
 }).join('')}</div>`
}
// Make a hollow silhouette from the same device emoji used for the sticker.
// The light fill and two contrasting edges keep it visible over busy artwork.
function drawOutlines(){
 for(const canvas of document.querySelectorAll('.outline canvas')){
  const v=Number(canvas.parentElement.dataset.piece);
  const mask=document.createElement('canvas');mask.width=mask.height=160;
  const pen=mask.getContext('2d'),ctx=canvas.getContext('2d');
  pen.font='114px system-ui';pen.textAlign='center';pen.textBaseline='middle';
  pen.fillText(stickers[v],80,82);
  for(const [width,color] of [[10,'#193154'],[6,'white']]){
   pen.globalCompositeOperation='source-in';pen.fillStyle=color;pen.fillRect(0,0,160,160);
   for(let k=0;k<24;k++){
    const angle=k*Math.PI/12;ctx.drawImage(mask,Math.cos(angle)*width,Math.sin(angle)*width)
   }
  }
  ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=.66;ctx.drawImage(mask,0,0)
 }
}
function studio(){
 if(sceneIndex<0)return `<h2>Sticker scenes</h2><p>Choose a picture. Match five stickers!</p>
 ${grid(pictures.map(([name],i)=>`<button class="previewPic" data-a="theme${i}"><img src="scenes/${i}.webp" alt="">${name}<small>${solved(i)?'⭐ Complete':matched(i).length+' / 5'}</small></button>`).join(''))}
 ${kid.art?.tiles?.some(v=>v!=null)?btn('legacy','View my original scene','wide pick'):''}
 ${albumComplete()?btn('display','See my achievement','wide gold'):''}`;
 const i=sceneIndex,done=solved(i),filled=matched(i);
 return `<h2>${pictures[i][0]} · ${filled.length}/5</h2>
 <p>${done?'You finished the picture!':'Drag a sticker to its outline, or tap both.'}</p>
 ${pictureBoard(i)}
 ${done?btn(albumComplete()?'display':'another',albumComplete()?'🏆 All scenes complete!':'Next picture →','wide gold'):
 '<div class="pieceRack">'+order.map(v=>filled.includes(v)?'<span>✓</span>':btn('stamp'+v,stickers[v],'piece')).join('')+'</div>'}
 ${btn('studio','All scenes','wide mint')}`
}
function selectPiece(v){
 chosen=v;
 for(const el of document.querySelectorAll('.piece'))el.classList.toggle('chosenPiece',el.dataset.a==='stamp'+v)
}
function placePiece(v,target){
 const i=sceneIndex;
 if(i<0||page!=='studio'||!pictures[i][1].some(([id])=>id===target)||matched(i).includes(target))return;
 if(v!==target){sounds.effect('low');toast(v<0?'Pick a sticker first.':'Try another outline.');return}
 ((kid.pictures??={})[i]??=[]).push(v);
 chosen=-1;save();show();
 const placed=$('.placed[data-piece="'+v+'"]');
 placed?.classList.add('snapIn');
 sounds.effect(solved(i)?'triumph':'win')
}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.piece');
 if(!el||!e.isPrimary||e.button!==0||grab)return;
 el.setPointerCapture(e.pointerId);
 grab={el,id:e.pointerId,v:Number(el.dataset.a.slice(5)),x:e.clientX,y:e.clientY}
});
document.addEventListener('pointermove',e=>{
 if(!grab||grab.id!==e.pointerId)return;
 const g=grab;
 if(!g.ghost&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;
 if(!g.ghost){
  selectPiece(g.v);g.ghost=document.createElement('span');g.ghost.className='dragPiece';
  g.ghost.textContent=stickers[g.v];document.body.appendChild(g.ghost)
 }
 g.ghost.style.left=e.clientX+'px';g.ghost.style.top=e.clientY+'px'
});
function dropPiece(e){
 if(!grab||grab.id!==e.pointerId)return;
 const g=grab;grab=null;
 if(!g.ghost)return;
 g.ghost.remove();
 if(!g.el.isConnected)return;
 g.el.onclick=event=>event.stopPropagation();setTimeout(()=>g.el.onclick=null,400);
 if(e.type!=='pointerup')return;
 const hole=document.elementFromPoint(e.clientX,e.clientY)?.closest('.outline');
 if(hole)placePiece(g.v,Number(hole.dataset.piece))
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,dropPiece);
function finale(){
 return `<h2>🏆 Sticker champion!</h2><p>${esc(kid.name)} · 10 pictures · 50 stickers</p>
 ${pictureBoard(sceneIndex<0?0:sceneIndex)}
 ${btn('studio','See my pictures','wide mint')+btn('shuffle','🎲 Quick Play','wide gold')+btn('parentReset','Start over with a parent','wide pick')}`
}
function studioAction(act,num){
 if(act==='shuffle'){quickPlay();return true}
 if(!completeSet())return false;
 if(act==='studio'){sceneIndex=-1;chosen=-1;show('studio');window.scrollTo(0,0);return true}
 if(page==='studio'){
  if(act.startsWith('theme')&&pictures[num])openPicture(num);
  else if(act.startsWith('stamp'))selectPiece(chosen===num?-1:num);
  else if(act.startsWith('spot'))placePiece(chosen,num);
  else if(act==='another')openPicture(pictures.findIndex((_,i)=>!solved(i)));
  else if(act==='display'&&albumComplete()){sounds.effect('triumph');show('finale')}
  else if(act==='legacy'&&kid.art)popup('<div class="canvas exhibit scene'+kid.art.theme+'">'+Array.from({length:16},(_,i)=>'<span>'+(stickers[kid.art.tiles[i]]||'')+'</span>').join('')+'</div>');
  else return false;
  return true
 }
 if(page!=='finale'||!albumComplete())return false;
 if(act==='parentReset'){
  const a=21+rand(20),b=12+rand(12);resetGate=a+b;
  popup('<h2>For parents</h2><p>'+a+' + '+b+' = ?</p>'+grid(mix([resetGate,resetGate-2,resetGate+3,resetGate+5]).map(v=>btn('verify'+v,v,'pick')).join('')));return true
 }
 if(act.startsWith('verify')){
  if(resetGate!==num){modal.close();resetGate=null;return true}
  resetGate='confirmed';
  popup('<h2>Reset '+esc(kid.name)+'?</h2><p>This clears this child’s games, stars, history, stickers and scene. Other players keep their progress.</p>'+btn('backup','Back up first','wide blue')+btn('resetPlayer','Reset this player','wide pink'));return true
 }
 if(act==='resetPlayer'&&resetGate==='confirmed'&&modal.open){
  const {name,age,avatar,reminder}=kid;
  const next={name,age,avatar,reminder,stars:0,done:[]};
  db.kids[db.active]=next;save();
  if(failed){db.kids[db.active]=kid;return true}
  kid=next;resetGate=null;show('home');return true
 }
 return false
}
function restoreLearning(p,k){
 k.pictures={};
 pictures.forEach(([,items],i)=>{
  const ids=p.pictures?.[i];
  if(Array.isArray(ids))k.pictures[i]=items.map(([v])=>v).filter(v=>ids.includes(v))
 });
 k.history={};
 for(const id of route){
  const h=p.history?.[id];if(!h)continue;
  const clean=xs=>Array.isArray(xs)?[...new Set(xs.filter(x=>typeof x==='string'&&x.length<200))].slice(-15000):[];
  k.history[id]={used:clean(h.used),review:clean(h.review),rounds:Number.isSafeInteger(h.rounds)?h.rounds:0}
 }
 k.rotation=route.filter(id=>Array.isArray(p.rotation)&&p.rotation.includes(id));
 if(route.includes(p.lastGame))k.lastGame=p.lastGame;
 if(p.art&&Array.isArray(p.art.tiles))k.art={theme:[0,1,2].includes(p.art.theme)?p.art.theme:0,tiles:p.art.tiles.slice(0,16).map(i=>Number.isInteger(i)&&stickers[i]?i:null)}
}

function action2(act,num){
 lastTouch=Date.now();
 if(act==='dashboard')return true;
 else if(act.startsWith('remind')){kid.reminder=num;save();dashboard(true)}
 else if(act==='report'){
  const values=[['Period','Answers','Independent','Minutes'],...periods(),[],['Skill','Independent','Assisted','Status','Level'],...rows()];
  download('Sipnayan-'+dateKey()+'.csv',values.map(v=>v.join(',')).join('\r\n'),'text/csv')
 }
 else if(act==='sheet'||act==='cert')printPage(act==='cert');
 else if(act==='print')window.print();
 else if(act==='backup')download('Sipnayan-backup.json',JSON.stringify({format:'sipnayan2',kids:db.kids.map(({round,paused,...p})=>p)}),'application/json');
 else if(act==='restore')chooseBackup();
 else if(act==='import'&&pending){
  const copy={...db,kids:db.kids.concat(pending)};
  try{localStorage.setItem(key,JSON.stringify(copy));db.kids=copy.kids;pending=null;profiles()}
  catch{popup('<p>There is not enough space to restore these profiles.</p>')}
 }
 else if(act.startsWith('zone'))visit(num);
 else if(act.startsWith('pay')||act==='empty'||act==='undo'){
  const r=kid.round;
  if(!r.tray){r.tray=[];let total=r.picked;for(const v of [50,20,10,5,1])while(total>=v){r.tray.push(v);total-=v}}
  if(act==='empty')r.tray=[];
  else if(act==='undo')r.tray.pop();
  else if(r.picked+num<=999)r.tray.push(num);
  r.picked=r.tray.reduce((sum,v)=>sum+v,0);r.miss=0;save();show('round')
 }
 else if(act==='hint'){
  const r=kid.round;r.help=true;save();popup('<p>💡 '+esc(r.id===25&&r.stage?'Add coins to match the price.':r.id>=21?r.hint:lesson(r)[2])+'</p>')
 }
 else return false;
 return true
}
