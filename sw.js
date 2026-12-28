const version = 'zore-plan-31229034'
const assets = ["./","./index.html","./plan.html","./manifest.webmanifest","./assets/icons/192.png","./assets/icons/512.png","./vendor/preact.txt","./vendor/htm.txt","./app-31229034.js","./app-31229034.css"]
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(version)
  await cache.addAll(assets)
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const name of await caches.keys()){
    if(name.startsWith('zore-plan-') && name!==version) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const request=event.request
  if(new URL(request.url).pathname.endsWith('/update.json')) return
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope)) return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    try{
      const response=await fetch(request)
      if(response.ok) await cache.put(request,response.clone())
      return response
    }catch{
      return await cache.match(request)||Response.error()
    }
  })())
})
