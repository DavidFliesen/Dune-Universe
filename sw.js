const CACHE='dune-universe-v1.1.1';
const ASSETS=["./","./index.html","./style.css?v=1.1.0","./app.js?v=1.1.0","./hero.webp","./manifest.webmanifest","./icon-192.png","./icon-512.png","./art/prophecy.webp","./art/part1.webp","./art/part2.webp","./art/part3.webp","./art/lynch.webp","./art/miniseries.webp","./art/children.webp","./art/documentary.webp","./art/awakening.webp","./art/spice.webp","./art/imperium.webp","./art/book-1.webp","./art/book-2.webp","./art/book-3.webp","./art/book-4.webp","./art/book-5.webp","./art/book-6.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dune-universe-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;if(req.mode==='navigate'){e.respondWith(fetch(req).catch(()=>caches.match('./index.html')));return}e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))});

