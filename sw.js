// Offline support: the app opens without internet; updates arrive on the next launch.
// Bump CACHE (v5 → v6 …) whenever you publish a change, so phones pick it up.
const CACHE = 'german-practice-v7';
const SHELL = [
  './',
  './index.html',
  './css/app.css',
  './js/app.js',
  './data/sb6.js',
  './data/sb7.js',
  './config.js',
  './audio/list.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname.endsWith('supabase.co')) return; // never cache progress data
  e.respondWith(
    caches.open(CACHE).then(async c => {
      const hit = await c.match(e.request);
      const net = fetch(e.request)
        .then(r => {
          if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
          return r;
        })
        .catch(() => hit);
      return hit || net;
    }),
  );
});
