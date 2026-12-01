const CACHE='riming-word-game-v2';
const ROOT=new URL('./',self.location.href).href;
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('riming-word-game-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return; if(r.mode==='navigate'&&r.url.startsWith(ROOT)){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(new URL('index.html',ROOT).href,res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('index.html',ROOT).href))));return;} if(r.url.startsWith(ROOT)||r.destination==='font'){e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==='opaque')await c.put(r,res.clone());return res;}));}});
