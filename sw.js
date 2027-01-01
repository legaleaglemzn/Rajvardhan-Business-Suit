const CACHE_NAME = 'rajvardhan-biz-v84.0.0';
const CORE = [
  './',
  './index.html',
  './styles.css?v=84.0.0',
  './app.js?v=84.0.0',
  './manifest.json?v=84.0.0',
  './icon.svg?v=84.0.0',
  './icon-192.png?v=84.0.0',
  './icon-512.png?v=84.0.0'
];

// ATOMIC INSTALL: Only activate new version if ALL critical core assets return HTTP 200 OK!
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const critical = ['./index.html', './styles.css?v=84.0.0', './app.js?v=84.0.0', './manifest.json?v=84.0.0'];
    for (const url of critical) {
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp || resp.status !== 200) throw new Error('Incomplete deploy: ' + url);
      const cp1 = resp.clone();
      const bare = url.split('?')[0];
      const cp2 = bare !== url ? resp.clone() : null;
      await cache.put(url, cp1);
      if (cp2) await cache.put(bare, cp2);
    }
    await Promise.allSettled(CORE.filter(u => !critical.includes(u)).map(async (u) => {
      try {
        const r = await fetch(u, { cache: 'no-store' });
        if (r && r.status === 200) await cache.put(u, r.clone());
      } catch (err) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME && k.startsWith('rajvardhan-biz-')).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (url.searchParams.has('chk')) return;

  e.respondWith((async () => {
    try {
      const resp = await fetch(e.request, { cache: 'no-cache' });
      if (resp && resp.status === 200) {
        const cp = resp.clone();
        const cpBare = url.search ? resp.clone() : null;
        caches.open(CACHE_NAME).then((c) => {
          c.put(e.request, cp).catch(() => {});
          if (cpBare) c.put(url.pathname, cpBare).catch(() => {});
        }).catch(() => {});
        return resp;
      }
      const cached = await caches.match(e.request) || await caches.match(url.pathname);
      if (cached) return cached;
      return resp;
    } catch (err) {
      const cached = await caches.match(e.request) || await caches.match(url.pathname);
      if (cached) return cached;
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      return new Response('', { status: 503 });
    }
  })());
});
