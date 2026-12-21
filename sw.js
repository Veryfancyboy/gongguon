'use strict';
const prefix='ggon:'+self.registration.scope+':',rev=prefix+'20261221.7',core=["index.html","app.css","app.js","core.js","art.js","book.js","offers.js","journal.js","metrics.js","editorial.js","road.webp","data.js","icon.svg","icon-192.png","icon-512.png","apple-touch-icon.png","maskable.png","app.webmanifest","pretendard.woff2","OFL.txt","thumbs.js"];
const url=f=>new URL(f,self.registration.scope).href;
const assets=new Set(core.map(url));
self.addEventListener('install',ev=>ev.waitUntil((async()=>{const c=await caches.open(rev);await c.addAll(core.map(f=>new Request(url(f),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==rev)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',ev=>{const r=ev.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
const u=new URL(r.url);u.hash='';
// Navigation fragments select the screen in app.js; only the document needs to be cached.
if(r.mode==='navigate'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL(url('index.html')).pathname))u.search='';
if(u.search)return;
if(r.url===url('list.json'))return;
const key=u.href===self.registration.scope?url('index.html'):u.href;
if(/^photo-[a-f0-9]{20}\.webp$/.test(key.slice(self.registration.scope.length))){
 ev.respondWith((async()=>{const c=await caches.open(rev);const hit=await c.match(key);if(hit)return hit;
   const res=await fetch(r);if(res.ok&&res.headers.get('content-type')?.includes('image/webp')){try{await c.put(key,res.clone())}catch{}}return res;
 })());return;
}
if(!assets.has(key))return;
ev.respondWith((async()=>{const c=await caches.open(rev);const stored=await c.match(key);return stored||fetch(r)})());
});
