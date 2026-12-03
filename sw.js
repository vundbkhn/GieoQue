const CACHE_VERSION = 'hai-que-binh-an-v1.3.6';
const CORE_ASSETS = [
  './',
  './index.html',
  './bg.png',
  './bgm.mp3',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './manifest.json',
  './version.json'
];

function isFreshFirst(url, request) {
  return request.mode === 'navigate' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/version.json') ||
    url.pathname.endsWith('/sw.js') ||
    url.pathname.endsWith('/');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      Promise.all(CORE_ASSETS.map((asset) =>
        fetch(new Request(asset, { cache: 'reload' })).then((res) => {
          if (!res || !res.ok) throw new Error('precache failed: ' + asset);
          return cache.put(asset, res);
        }).catch((err) => {
          // Chi index.html la bat buoc; thieu tai nguyen khac (nhac, anh...) khong duoc chan viec cai SW
          if (asset === './index.html' || asset === './') throw err;
        })
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);

  const isFont = reqUrl.hostname.includes('fonts.googleapis.com') || reqUrl.hostname.includes('fonts.gstatic.com');
  if (reqUrl.origin !== location.origin && !isFont) return;

  if (reqUrl.origin === location.origin && isFreshFirst(reqUrl, event.request)) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request.mode === 'navigate' ? './index.html' : event.request, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(event.request, { ignoreSearch: true }).then((hit) =>
            hit || caches.match('./index.html', { ignoreSearch: true })
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, responseClone));
        }
        return networkResponse;
      }).catch(() => undefined);
    })
  );
});
