// روح واحد (داشبورد) — service worker.
// Keeps the dashboard shell on the phone so it opens without a network and can be
// installed from the browser. Pages and data always come from the network: the
// dashboard is a control panel, and stale branch numbers would be worse than a
// blank screen.
const CACHE = 'rw-dash-v1';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'cross-badge.png',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  '../bundle.css',
  '../kufi-700.woff2'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).catch(() => caches.match(req).then(hit => hit || caches.match('index.html')))
  );
});
