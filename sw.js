// オフラインでも あそべるように ぜんぶ ほぞんしておく
const CACHE = 'asobou-v18';
const FILES = ['./', './index.html', './shinkansen.html', './cooking.html', './fumikiri.html', './senro.html', './arai.html', './cake.html', './iromaze.html', './nuigurumi.html', './xmas.html', './stickers.html', './common.js', './voice/list.js',
  './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ネットがあれば あたらしいのを、なければ ほぞんしたのを つかう
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
