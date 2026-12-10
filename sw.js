// Keeps this page in the browser, so a returning visitor gets it without a
// wait on a slow link. Nothing else is touched: every other request goes to
// the network as usual.
const CACHE = 'jao-page-v3';
// Caches of earlier versions, one of which held the language packs.
const OLD = ['jao-packs-v1', 'jao-packs-v2'];
// How long the network gets to answer a page visit, in ms. A stored page
// answers when the network fails or takes longer than this.
const PAGE_WAIT = 3000;

self.addEventListener('install', (event) => {
  // The visit that brought this worker in was answered before the worker could
  // see it, so the page is stored here. Without this the page is only kept on
  // the visit after the next one.
  event.waitUntil(keepPage().catch(() => {}));
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const name of OLD) await caches.delete(name);
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method === 'GET' && event.request.mode === 'navigate') {
    event.respondWith(page(event, event.request));
  }
});

// A visitor on a slow or dead link should still get the page, and the page is
// all that is kept. The network answers first, so a changed page is never
// missed. The stored copy answers only when the network fails or is too slow.
//
// The page is asked for with 'no-cache': the host stores it for 10 minutes, and
// without this a returning visitor keeps the page from before a deploy until
// that stored copy runs out. 'no-cache' asks the host each time if the page
// changed and takes the stored copy only when the host says it did not.
async function page(event, request) {
  const key = request.url;
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (!kept) return fetch(request); // first visit: the network is the only answer

  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PAGE_WAIT);
  try {
    const fresh = await fetch(request, { signal: stop.signal, cache: 'no-cache' });
    if (!fresh.ok) return kept;
    event.waitUntil(cache.put(key, fresh.clone()).catch(() => {}));
    return fresh;
  } catch (error) {
    return kept;
  } finally {
    clearTimeout(timer);
  }
}

// Stores the page this worker belongs to, as of now.
async function keepPage() {
  const scope = self.registration.scope;
  const cache = await caches.open(CACHE);
  const response = await fetch(scope, { cache: 'no-store' });
  if (!response.ok) return;
  const type = response.headers.get('content-type') || '';
  if (type.indexOf('html') === -1) return;
  await cache.put(scope, response.clone());
}
