// 先抓網路最新版，離線時用快取；V 要和 index.html 裡的 ?v= 一起加一
const V = 3, C = 'house-decor-' + V;
const FILES = ['./', 'index.html', `style.css?v=${V}`, `app.js?v=${V}`, 'icon.svg', 'icon-192.png', 'manifest.webmanifest', ...['studio', 'one', 'two', 'three', 'wa', 'town', 'family', 'cottage'].flatMap((n) => [`img/${n}.webp`, `img/${n}-0.webp`]), ...['rail', 'roof', 'living', 'bed', 'kitchen', 'bath', 'study', 'kids', 'deco', 'wallart', 'fest', 'green', 'yard', 'struct', 'door', 'win'].map((n) => `img/t-${n}.webp`)];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('house-decor-') && n !== C).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
