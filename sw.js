const CACHE = 'calc-v2';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512_1.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
// pehle internet se lo aur copy save karo, net na ho to saved copy
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => {
    if (r.ok && e.request.method === 'GET') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request))
));
