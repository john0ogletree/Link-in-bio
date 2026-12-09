// Keeps the language packs this browser has downloaded, so a returning
// visitor does not download them again. Nothing else is touched: every other
// request goes to the network as usual.
const CACHE = 'jao-packs-v2';
const OLD = ['jao-packs-v1'];
const LIMIT = 12; // packs kept; the oldest go first
// How long a "this pack is current" answer is trusted, in ms. One page asks
// for the same pack twice; the second ask must not cost another question.
const FRESH_FOR = 10000;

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
  event.respondWith(respond(event, url.href, event.request));
});

async function respond(event, key, request) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (kept) return (await replaced(event, cache, key, kept)) || kept;

  const response = await fetch(request);
  if (response.ok) {
    // A failed store is harmless: the visitor still gets the pack now. The
    // browser may end the worker as soon as the answer is in, so the store
    // has to be declared work of this event.
    event.waitUntil(cache.put(key, response.clone()).then(() => trim()).catch(() => {}));
  }
  return response;
}

// The store must not hide a republished pack from a returning visitor, so the
// stored copy is checked against the server before it is handed over. A HEAD
// costs a few hundred bytes; the pack itself comes down again only when the
// server says it changed.
const seen = new Map();

async function replaced(event, cache, key, kept) {
  const at = seen.get(key);
  if (at && Date.now() - at < FRESH_FOR) return null;

  let head;
  try {
    head = await fetch(key, { method: 'HEAD', cache: 'no-store' });
  } catch (error) {
    return null; // no link: the stored copy still answers
  }
  if (!head.ok) return null;

  const stamp = head.headers.get('last-modified');
  const was = kept.headers.get('last-modified');
  const size = head.headers.get('content-length');
  const had = kept.headers.get('content-length');

  // The host answers from more than one edge, and the same file can carry a
  // slightly different stamp on each. So only a newer stamp is a new version:
  // an older one is a stale edge and must not push the pack backwards.
  const newer = stamp && was && Date.parse(stamp) > Date.parse(was);
  const unknown = (!stamp || !was) && size && had && size !== had;

  if (!newer && !unknown) {
    seen.set(key, Date.now());
    return null;
  }

  try {
    const fresh = await fetch(key, { cache: 'no-store' });
    if (!fresh.ok) return null;
    event.waitUntil(cache.put(key, fresh.clone()).then(() => trim()).catch(() => {}));
    seen.set(key, Date.now());
    return fresh;
  } catch (error) {
    return null;
  }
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
