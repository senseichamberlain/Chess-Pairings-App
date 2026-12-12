// Offline cache for Chess Tournament Pairings. Bump VERSION after changing any file.
const VERSION = 'v2';
const CACHE = 'chess-pairings-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'jspdf.umd.min.js',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png',
  'big-shoulders-display-latin-600-normal.woff2', 'big-shoulders-display-latin-800-normal.woff2',
  'rethink-sans-latin-400-normal.woff2', 'rethink-sans-latin-500-normal.woff2', 'rethink-sans-latin-700-normal.woff2',
  'jetbrains-mono-latin-500-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Pages: try the network first so updates show up, fall back to the cache offline.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
