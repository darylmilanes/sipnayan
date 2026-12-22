const version='sipnayan-2.8';
const files=[...Array.from({length:10},(_,i)=>'scenes/'+i+'.webp'),'./','index.html','app.js','adventure.js','sound.js','jeepney.webp','style.css','manifest.webmanifest','favicon.ico','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sipnayan-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!files.includes(u.origin+u.pathname))return;
 e.respondWith(caches.open(version).then(async c=>(await c.match(u.origin+u.pathname))||fetch(e.request)));
};
