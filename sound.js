// Generate local PCM clips once. Media elements can use the playback audio
// session on iOS, and start directly inside a tap without waiting for a fetch.
const sounds = (() => {
 const rate=22050;
 function clip(seconds,notes,loop=false){
  const frames=Math.round(seconds*rate),samples=new Float32Array(frames);
  for(const [start,hz,length,gain] of notes){
   const offset=Math.round(start*rate);
   for(let i=0;i<length*rate&&offset+i<frames;i++){
    const t=i/rate,phase=2*Math.PI*t*hz;
    const envelope=Math.min(1,t*180)*Math.exp(-3.4*t/length)*Math.min(1,(length-t)*50);
    samples[offset+i]+=gain*envelope*(Math.sin(phase)+.23*Math.sin(2*phase)+.08*Math.sin(3*phase))
   }
  }
  const bytes=new ArrayBuffer(44+frames*2),data=new DataView(bytes);
  function tag(i,s){for(const c of s)data.setUint8(i++,c.charCodeAt(0))}
  tag(0,'RIFF');data.setUint32(4,36+frames*2,true);tag(8,'WAVEfmt ');
  data.setUint32(16,16,true);data.setUint16(20,1,true);data.setUint16(22,1,true);
  data.setUint32(24,rate,true);data.setUint32(28,rate*2,true);data.setUint16(32,2,true);
  data.setUint16(34,16,true);tag(36,'data');data.setUint32(40,frames*2,true);
  samples.forEach((v,i)=>data.setInt16(44+i*2,Math.max(-1,Math.min(1,v))*32767,true));
  const audio=new Audio(URL.createObjectURL(new Blob([bytes],{type:'audio/wav'})));
  audio.loop=loop;audio.preload='auto';return audio
 }
 let track,clips={},ready=false,warning=false;
 function init(){
  if(ready)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  const notes=[],beat=.34;
  const melody=[64,67,69,0,67,64,62,0,60,64,65,0,64,60,0,0,62,65,69,72,71,67,62,0,64,67,64,62,60,0,0,0];
  const hz=n=>440*2**((n-69)/12);
  melody.forEach((n,i)=>{
   if(n)notes.push([i*beat,hz(n),.56,.18]);
   if(i%2===0)notes.push([i*beat,hz([48,45,41,48,50,43,48,43][i>>2]+(i%4?7:0)),.65,.12])
  });
  track=clip(beat*32,notes,true);
  clips.tap=clip(.18,[[0,660,.16,.38]]);
  clips.low=clip(.28,[[0,330,.25,.35]]);
  clips.win=clip(1.25,[523,659,784,1047,1319].map((f,i)=>[i*.16,f,.49,.36]));
  clips.triumph=clip(2.3,[523,659,784,1047,784,880,988,1047,1319].map((f,i)=>[i*.19,f,.7,.35]));
  clips.pop=clip(.16,[[0,880,.045,.42],[.02,350,.06,.5],[.04,165,.11,.48]]);
  ready=true
 }
 function warn(){if(!warning){warning=true;toast('Audio paused. Tap Sound in Settings to retry.')}}
 function play(audio,restart){
  if(restart)audio.currentTime=0;
  if(restart||audio.paused)audio.play()?.catch(e=>{if(e.name!=='AbortError')warn()})
 }
 function sync(){
  try{
   if(!ready&&(db.mute||document.hidden))return;
   init();
   if(db.music&&!db.mute&&!document.hidden)play(track,false);else track.pause();
   if(!db.fx||db.mute||document.hidden)Object.values(clips).forEach(a=>a.pause())
  }catch{warn()}
 }
 function effect(name){
  if(db.mute||!db.fx||document.hidden)return;
  try{init();play(clips[name],true)}catch{warn()}
 }
 function pause(){if(ready)[track,...Object.values(clips)].forEach(a=>a.pause())}
 return {sync,effect,pause}
})();
window.addEventListener?.('pagehide',sounds.pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)sounds.pause();else sounds.sync()});
