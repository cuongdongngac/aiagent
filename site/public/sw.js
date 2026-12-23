/* Offline-first Service Worker for the bilingual book PWA.
 * - Precache core shell + offline fallback
 * - Cache-first for static assets/images (/assets/, /figs/, /figs-vi/, /icons/)
 * - Network-first for HTML pages/navigation with fallback to cache -> /offline.html
 * - Supports SKIP_WAITING message so PwaInstall.vue can auto-install updates
 *   on mobile ("Đang cập nhật phiên bản mới...") or prompt "Đã có bản sách mới · Tải lại" on desktop.
 * Cache riêng của sách AI Agents (LangChain/LangGraph/MCP).
 * BUILD_ID là __BUILD_ID__ trong mã nguồn; scripts/stamp-build.mjs thay nó bằng
 * mã duy nhất sau mỗi lần build để trình duyệt luôn nhận ra bản mới (updatefound). */
const BUILD_ID = '__BUILD_ID__';
const CACHE_NAME = `ai-agents-langchain-langgraph-mcp-${BUILD_ID}`;
const OFFLINE_URL = '/offline.html';

const PRECACHE_URLS = [
  '/',
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/icons/icon-32.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/icons/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => undefined)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isStaticAsset(url, request) {
  if (
    request.destination === 'image' ||
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font'
  ) {
    return true;
  }
  return (
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/figs/') ||
    url.pathname.startsWith('/figs-vi/') ||
    url.pathname.startsWith('/icons/') ||
    /\.(?:js|css|png|jpg|jpeg|webp|svg|woff2?|ico|json)$/i.test(url.pathname)
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept the build stamp: the page polls /version.json over the
  // network to detect new deploys, so it must never be served from cache.
  if (url.pathname === '/version.json') return;

  // Cache-first for static assets & images
  if (isStaticAsset(url, request)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return res;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // Network-first for HTML pages & navigation
  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const offline = await caches.match(OFFLINE_URL);
          if (offline) return offline;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});
