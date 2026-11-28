const CACHE='2avt-offline-v31';
const assets=['./','./index.html','./logo.png','./manifest.webmanifest','https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const url of assets){const response=await fetch(new Request(url,{cache:'reload',mode:url.startsWith('https:')?'no-cors':'same-origin'}));if(!response.ok&&response.type!=='opaque')throw Error(url);await cache.put(url,response);}await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith((async()=>{const cache=await caches.open(CACHE);if(event.request.mode==='navigate'){try{return await fetch(event.request)}catch{return await cache.match('./index.html')}}return await cache.match(event.request)||await fetch(event.request);})());});
