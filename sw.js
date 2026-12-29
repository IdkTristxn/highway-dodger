const NAME='highway-dodger-1';
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const LOCAL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(NAME);await c.addAll(LOCAL);
 await fetch(THREE_URL,{mode:'no-cors'}).then(r=>c.put(THREE_URL,r)).catch(()=>{}); /* cached on first use if this fails */
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* the game's own files: newest when online, saved copy when offline. Library and fonts: saved copy first. */
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const mine=new URL(r.url).origin===location.origin;
 e.respondWith((async()=>{
  const c=await caches.open(NAME),saved=await c.match(r);
  if(!mine&&saved)return saved;
  try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}
  catch(err){if(saved)return saved;throw err}
 })());
});
