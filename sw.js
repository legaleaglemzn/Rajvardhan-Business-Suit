const CACHE_NAME = 'rajvardhan-biz-v49.0.0';
const CORE = [
  './',
  './index.html',
  './styles.css?v=49.0.0',
  './app.js?v=49.0.0',
  './manifest.json?v=49.0.0',
  './icon.svg?v=49.0.0',
  './icon-192.png?v=49.0.0',
  './icon-512.png?v=49.0.0'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => Promise.allSettled(CORE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((resp) => {
        if (resp && resp.status === 200) { const cp = resp.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cp)); }
        return resp;
      })
      .catch(() => caches.match(e.request).then((c) => c || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
