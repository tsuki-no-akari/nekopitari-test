const CACHE = 'nekopitari-pwa-ga-debug1';
const ASSETS = ["./", "index.html", "style.css?v=112", "game.js?v=113-ga-debug1", "app.webmanifest?v=102", "icon-192.png?v=102", "icon-512.png?v=102", "icon-180.png", "icon-maskable-512.png?v=102", "game-assets/10C.webp", "game-assets/10D.webp", "game-assets/10H.webp", "game-assets/10S.webp", "game-assets/2C.webp", "game-assets/2D.webp", "game-assets/2H.webp", "game-assets/2S.webp", "game-assets/3C.webp", "game-assets/3D.webp", "game-assets/3H.webp", "game-assets/3S.webp", "game-assets/4C.webp", "game-assets/4D.webp", "game-assets/4H.webp", "game-assets/4S.webp", "game-assets/5C.webp", "game-assets/5D.webp", "game-assets/5H.webp", "game-assets/5S.webp", "game-assets/6C.webp", "game-assets/6D.webp", "game-assets/6H.webp", "game-assets/6S.webp", "game-assets/7C.webp", "game-assets/7D.webp", "game-assets/7H.webp", "game-assets/7S.webp", "game-assets/8C.webp", "game-assets/8D.webp", "game-assets/8H.webp", "game-assets/8S.webp", "game-assets/9C.webp", "game-assets/9D.webp", "game-assets/9H.webp", "game-assets/9S.webp", "game-assets/AC.webp", "game-assets/AD.webp", "game-assets/AH.webp", "game-assets/AS.webp", "game-assets/JC.webp", "game-assets/JD.webp", "game-assets/JH.webp", "game-assets/JS.webp", "game-assets/KC.webp", "game-assets/KD.webp", "game-assets/KH.webp", "game-assets/KS.webp", "game-assets/QC.webp", "game-assets/QD.webp", "game-assets/QH.webp", "game-assets/QS.webp", "game-assets/back.webp", "game-assets/title-cover.webp"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(path => new Request(new URL(path,self.registration.scope),{cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('nekopitari-pwa-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET' || url.origin!==self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if(req.mode==='navigate') {
    event.respondWith(fetch(req).catch(()=>caches.match(new URL('index.html',self.registration.scope).href)));
    return;
  }
  event.respondWith(fetch(req).catch(()=>caches.match(req)));
});
