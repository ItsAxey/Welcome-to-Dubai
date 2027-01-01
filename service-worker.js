const CACHE = 'dubai-journey-v1.1-icon-cache';
const CORE = ['./', './index.html', './service-worker.js', './favicon.ico', './favicon-32.png', './apple-touch-icon.png', './app-icon-512.png'];
const TILE_CACHE = 'dubai-map-tiles-v1';
const TILE_LIMIT = 120;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('dubai-journey-') && ![CACHE,TILE_CACHE].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function trimTiles(cache){const keys=await cache.keys();if(keys.length>TILE_LIMIT){for(const key of keys.slice(0,keys.length-TILE_LIMIT))await cache.delete(key)}}
self.addEventListener('fetch', event => {
  const request=event.request;if(request.method!=='GET')return;
  const url=new URL(request.url);
  const isTile=url.hostname.endsWith('tile.openstreetmap.org');
  const isLeaflet=url.hostname==='unpkg.com' && url.pathname.includes('/leaflet@');
  if(isTile){event.respondWith((async()=>{const cache=await caches.open(TILE_CACHE);const cached=await cache.match(request);if(cached)return cached;try{const response=await fetch(request);if(response.ok||response.type==='opaque'){await cache.put(request,response.clone());await trimTiles(cache)}return response}catch(e){return new Response('',{status:503,statusText:'Map tile unavailable offline'})}})());return}
  if(isLeaflet){event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(request);if(cached)return cached;try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response}catch(e){return new Response('',{status:503,statusText:'Map library unavailable offline'})}})());return}
  if(url.origin!==self.location.origin)return;
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}return response}).catch(()=>caches.match('./index.html'))));
});
