// Keeps the language packs this browser has downloaded, so a returning
// visitor does not download them again. Nothing else is touched: every other
// request goes to the network as usual.
const CACHE = 'jao-packs-v2';
const OLD = ['jao-packs-v1'];
const LIMIT = 12; // packs kept; the oldest go first

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const name of OLD) await caches.delete(name);
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.hostname !== 'loqui.jao.life' || !url.pathname.startsWith('/data/')) return;
  event.respondWith(respond(url.href, event.request));
});

async function respond(key, request) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (kept) return kept;

  const response = await fetch(request);
  if (response.ok) {
    // A failed store is harmless: the visitor still gets the pack now.
    cache.put(key, response.clone()).then(() => trim()).catch(() => {});
  }
  return response;
}

// A visitor who tries many languages must not fill the phone: keep the newest
// few packs and drop the rest.
async function trim() {
  const cache = await caches.open(CACHE);
  const keys = await cache.keys();
  if (keys.length <= LIMIT) return;
  for (const key of keys.slice(0, keys.length - LIMIT)) {
    await cache.delete(key);
  }
}
