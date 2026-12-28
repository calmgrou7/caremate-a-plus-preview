/* 곁에노트(GyeotNote) — 오프라인 캐시 서비스워커
 * 캐시 버전(CACHE_VERSION)을 바꾸면 activate에서 예전 캐시를 모두 지운다.
 * 로고·아이콘을 바꿀 때는 반드시 이 버전 문자열을 함께 올린다.
 */
const CACHE_VERSION = 'gyeotnote-a2-v1-20261229';
const CACHE_NAME = CACHE_VERSION;

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/logo-a2-horizontal.svg',
  './assets/logo-a2-horizontal-dark.svg',
  './assets/logo-a2-mark.svg',
  './assets/favicon-32.png',
  './assets/apple-touch-icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-512-maskable.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (url.pathname.indexOf(scopePath) !== 0) return;

  if (request.mode === 'navigate') {
    // 네트워크 우선(항상 최신 index.html), 오프라인이면 캐시된 index.html로 대체
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  // 정적 자산(로고·아이콘·매니페스트): 캐시 우선, 없으면 네트워크에서 받아 캐시에 저장
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(request).then(response => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
