/* Garde le jeu sur l'appareil : il s'ouvre sans connexion, et se met à jour dès qu'il y en a une. */
const CACHE='recre-36',FICHIERS=['./','jeu.bin','icone.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('recre-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  const cle=e.request.mode==='navigate'?'./':e.request;
  const reseau=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(cle,k)))}return r});
  const garde=()=>caches.match(cle,{ignoreSearch:true});
  e.respondWith(Promise.race([reseau,new Promise((_,non)=>setTimeout(non,3000))]).catch(async()=>await garde()||reseau));
});
/* 30/12 */
