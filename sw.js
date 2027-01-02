/* Garde le jeu sur l'appareil : il s'ouvre aussitôt, même sans connexion. Une nouvelle version se télécharge derrière, sans faire attendre. */
const V='60',CACHE='recre-'+V,IMG='recre-images',FICHIERS=[new Request('./',{cache:'reload'}),'jeu2.bin?v='+V,'icone.png','scan.js?v=1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('recre-')&&k!==CACHE&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname)||u.pathname.endsWith('/sw.js'))return;
  /* Les grosses images ont leur propre réserve : elles ne se retéléchargent que si elles changent. */
  if(u.pathname.endsWith('/front.bin'))return e.respondWith(caches.open(IMG).then(async c=>{const g=await c.match(e.request);if(g)return g;const r=await fetch(e.request);if(r.ok){const k=r.clone();e.waitUntil(c.keys().then(l=>Promise.all(l.map(x=>c.delete(x)))).then(()=>c.put(e.request,k)))}return r}));
  const v=u.searchParams.get('v');if(v&&v!==V)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
