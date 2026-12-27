const CACHE = 'calc-v1';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512_1.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
// pehle internet se lo, net na ho to saved copy
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));
