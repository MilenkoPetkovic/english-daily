// Offline support: the app works without internet after the first visit.
// Bump VERSION whenever you change index.html or data.js so phones pick up the update.
const VERSION = 'english-daily-v1';
const SHELL = ['./', './index.html', './data.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const local = new URL(e.request.url).origin === location.origin;
  // Own files: network first (fresh when online), cache when offline. Fonts: cache first.
  e.respondWith(
    (local ? fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
              .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
           : caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return res; })))
  );
});
