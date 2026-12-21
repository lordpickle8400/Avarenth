// Keeps the app shell available so Meridian Worlds installs and opens like an app.
// Network first, so updates show up right away; the cache is only a fallback.
// Supabase data is never cached here.
const CACHE = 'avarenth-v518';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './loader.js',
  './packs/avarenth.js',
  './campaigns/dornish-isles.js',
  './rules.js',
  './items.js',
  './travel.js',
  './npcs.js',
  './app.js',
  './config.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    // no-cache: always ask GitHub Pages whether the file changed, instead of trusting the phone's 10-minute copy.
    fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }))
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
