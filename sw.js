const CACHE = 'tesla-drop-v1';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png',   "./big-shoulders-display-latin-800-normal.woff2",  "./big-shoulders-display-latin-900-normal.woff2",  "./jetbrains-mono-latin-400-normal.woff2",  "./jetbrains-mono-latin-600-normal.woff2",  "./schibsted-grotesk-latin-400-normal.woff2",  "./schibsted-grotesk-latin-500-normal.woff2",  "./schibsted-grotesk-latin-600-normal.woff2",  "./schibsted-grotesk-latin-800-normal.woff2",  "./schibsted-grotesk-latin-900-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
