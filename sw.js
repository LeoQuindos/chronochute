const APP_CACHE = 'chrono-chute-app-4f715bc0';
const AUDIO_CACHE = 'chrono-chute-audio-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './chrono_chute.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map((url) =>
          cache.add(url).catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('chrono-chute-app-') && key !== APP_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const isAudio = path.includes('/audio/');
  const isIcon = path.includes('/icons/');
  const isNavOrShell =
    req.mode === 'navigate' ||
    path.endsWith('/') ||
    path.endsWith('/index.html') ||
    path.endsWith('/chrono_chute.html') ||
    path.endsWith('/manifest.webmanifest') ||
    path.endsWith('.html');

  if (isAudio || isIcon) {
    const cacheName = isAudio ? AUDIO_CACHE : APP_CACHE;
    event.respondWith(
      caches.open(cacheName).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const netRes = await fetch(req);
        if (netRes && netRes.ok) {
          cache.put(req, netRes.clone()).catch(() => {});
        }
        return netRes;
      })
    );
    return;
  }

  if (isNavOrShell) {
    event.respondWith(
      caches.open(APP_CACHE).then(async (cache) => {
        try {
          const netRes = await fetch(req);
          if (netRes && netRes.ok) {
            cache.put(req, netRes.clone()).catch(() => {});
          }
          return netRes;
        } catch (_) {
          return (
            (await cache.match(req)) ||
            (await cache.match('./index.html')) ||
            (await cache.match('./'))
          );
        }
      })
    );
  }
});
