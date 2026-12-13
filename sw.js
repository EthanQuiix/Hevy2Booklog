/* Hevy2Booklog : service worker.
   Garde une copie des fichiers du site pour qu'il s'ouvre hors ligne et s'installe comme une appli.
   Il ne touche qu'aux fichiers du site : les appels à api.hevyapp.com passent sans être interceptés,
   et tes séances restent dans le stockage du navigateur, pas dans ce cache.
   Stratégie : réponse immédiate depuis le cache, puis mise à jour en arrière-plan. */
const CACHE = 'hevy2booklog-v2';
const FILES = [
  './',
  './index.html',
  './css/fonts.css',
  './css/style.css',
  './js/i18n.js',
  './js/hevy.js',
  './js/demo.js',
  './js/progress.js',
  './js/app.js',
  './js/insights.js',
  './js/routines.js',
  './js/share.js',
  './js/views.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './fonts/Barlow-400-latin-ext.woff2',
  './fonts/Barlow-400-latin.woff2',
  './fonts/Barlow-500-latin-ext.woff2',
  './fonts/Barlow-500-latin.woff2',
  './fonts/Barlow-600-latin-ext.woff2',
  './fonts/Barlow-600-latin.woff2',
  './fonts/BarlowCondensed-500-latin-ext.woff2',
  './fonts/BarlowCondensed-500-latin.woff2',
  './fonts/BarlowCondensed-600-latin-ext.woff2',
  './fonts/BarlowCondensed-600-latin.woff2',
  './fonts/BarlowCondensed-700-latin-ext.woff2',
  './fonts/BarlowCondensed-700-latin.woff2',
  './fonts/IBMPlexMono-400-latin-ext.woff2',
  './fonts/IBMPlexMono-400-latin.woff2',
  './fonts/IBMPlexMono-500-latin-ext.woff2',
  './fonts/IBMPlexMono-500-latin.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      const fresh = fetch(req)
        .then((res) => {
          if (res.ok) c.put(req, res.clone());
          return res;
        })
        .catch(() => hit);
      return hit || fresh;
    })
  );
});
