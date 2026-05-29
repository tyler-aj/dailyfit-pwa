/* ============================================================
   DailyFit — Service Worker
   Cache-first strategy. Caches core app files so the app
   works fully offline after the first visit.
   Bump CACHE_NAME version string to force a cache refresh.
============================================================ */

const CACHE_NAME = 'dailyfit-v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

/* Install — pre-cache all assets, activate immediately */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* Activate — remove any stale caches from previous versions */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* Fetch — serve from cache, fall back to network */
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => cached || fetch(event.request))
  );
});
