/* Almohamady Hub — Lightweight Service Worker (v4) */
const CACHE_NAME = 'almohamady-hub-v4';
const STATIC_ASSETS = [
  './',
  './index.html',
  './shared.css?v=19',
  './shared.js?v=17',
  './manifest.json',
  './icon-512.png',
  './og-preview.webp',
  './404.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Always go straight to network for backend API calls
  if (url.hostname.includes('tryasp.net') || url.hostname.includes('workers.dev')) return;

  // Network-first for HTML pages so updates show immediately
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./404.html')))
    );
    return;
  }

  // Cache-first for same-origin static assets (CSS, JS, images)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        });
      })
    );
  }
});
