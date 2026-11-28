const CACHE = 'cerdik-v1.1-r2:' + self.registration.scope;
const APP_FILES = ['./','./index.html','./app.js?v=1.1','./lessons.js?v=1.1','./content.js','./legacy-bm.js','./math-year1.js','./extra.js','./bm.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('cerdik-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url),sameOrigin=url.origin===self.location.origin;
  if(!sameOrigin)return;
  event.respondWith(caches.open(CACHE).then(async cache=>{
    if(event.request.mode==='navigate'){
      try{const response=await fetch(event.request);if(response.ok)cache.put('./index.html',response.clone());return response;}
      catch{return (await cache.match('./index.html'))||Response.error();}
    }
    const cached=await cache.match(event.request);if(cached)return cached;
    const response=await fetch(event.request);if(response.ok&&APP_FILES.some(f=>new URL(f,self.registration.scope).pathname===url.pathname))cache.put(event.request,response.clone());return response;
  }));
});
