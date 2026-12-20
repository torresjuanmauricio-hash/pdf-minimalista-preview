/* PDF Minimalista v1 — offline app shell.
   Documents are never cached here and never leave the device.
   Only the app files and PDF.js support files (fonts/cmaps/wasm) are cached. */
const CACHE = 'pdf-minimalista-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './vendor/pdf.min.mjs',
  './vendor/pdf.worker.min.mjs',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isShell = url.origin === self.location.origin;
  const isPdfjsSupport = url.hostname === 'cdn.jsdelivr.net' &&
    url.pathname.includes('/pdfjs-dist@');
  if (!isShell && !isPdfjsSupport) return;

  event.respondWith(
    caches.match(req, {ignoreSearch: isShell}).then(cached => {
      const network = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      // App shell: cache first (instant + offline), refresh in background.
      // PDF.js support files: cache first too, they are version-pinned.
      return cached || network;
    })
  );
});
