// Sayfayı değiştirirsen sürümü artır (index.html içindeki #ver ile aynı olsun), telefon yenisini alsın.
const C='barkod-v1.14',F=['./','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('barkod-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request))||fetch(e.request)))});
