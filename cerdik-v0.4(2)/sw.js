const CACHE = 'cerdik-v04-1:' + self.registration.scope;
const APP_FILES = ['./', './index.html', './math-year1.js', './extra.js', './bm.js', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isAppFile = APP_FILES.some(file => new URL(file, self.registration.scope).pathname === url.pathname);
  if (url.origin !== self.location.origin || !isAppFile) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (event.request.mode === 'navigate') {
      try {
        return await fetch(event.request);
      } catch {
        return cache.match('./index.html');
      }
    }
    return (await cache.match(event.request)) || fetch(event.request);
  }));
});
