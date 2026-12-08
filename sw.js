// Use the network first; fall back to the saved copy when offline.
self.addEventListener('install',e=>e.waitUntil(caches.open('split-v1').then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open('split-v1').then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
