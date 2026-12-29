/* Keeps visited pages readable without a connection.
   Pages, styles and scripts: network first, so edits appear at once.
   Images and fonts: cache first. Rename the cache if one is replaced under the same filename. */
const CACHE='vgl-5';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','issues.html','calendar.html','calendar.js','contact.html','styles.css','site.js','motion.js','archivo-display.woff2','archivo-text.woff2','vgl-logo-192.webp'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('vgl-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const keep=res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res};
  if(/\.(webp|jpg|png|woff2)$/.test(u.pathname))
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(keep)));
  else
    e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(hit=>hit||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
