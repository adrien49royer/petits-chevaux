/* Garde le jeu sur l'appareil : il s'ouvre aussitôt, même sans connexion. Une nouvelle version se télécharge derrière, sans faire attendre. */
const V='58',CACHE='recre-'+V,FICHIERS=[new Request('./',{cache:'reload'}),'jeu2.bin?v='+V,'icone.png','scan.js?v=1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('recre-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname)||u.pathname.endsWith('/sw.js'))return;
  const v=u.searchParams.get('v');if(v&&v!==V)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
