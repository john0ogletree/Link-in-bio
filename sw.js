// Keeps the language packs this browser has downloaded, so a returning
// visitor does not download them again. Nothing else is touched: every other
// request goes to the network as usual.
const CACHE = 'jao-packs-v2';
const OLD = ['jao-packs-v1'];
const LIMIT = 12; // packs kept; the oldest go first
const PACK_HOST = 'loqui.jao.life';
const PACK_PATH = '/data/';
// How long a "this pack is current" answer is trusted, in ms. One page asks
// for the same pack twice; the second ask must not cost another question.
const FRESH_FOR = 10000;
// The freshness question must never hold the pack back: a slow host gets this
// long, and the stored copy answers if it does not reply in time.
const ASK_WAIT = 2000;

function isPack(url) {
  return url.hostname === PACK_HOST && url.pathname.startsWith(PACK_PATH);
}

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const name of OLD) await caches.delete(name);
    await dropOtherStores();
  })());
});

// The page asks for this as it opens, so a store the translate library made
// while the page was loading goes as well.
self.addEventListener('message', (event) => {
  if (event.data === 'drop-packs') {
    event.waitUntil(dropOtherStores().catch(() => {}));
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method === 'GET' && isPack(url)) {
    event.respondWith(respond(event, url.href, event.request));
    return;
  }

  // Opening the page is the good moment to look for new versions: the check
  // runs beside the page, so by the time a language is picked the store is
  // current and the pack arrives with no wait.
  if (event.request.mode === 'navigate') {
    event.waitUntil(Promise.all([refresh(), dropOtherStores()]).catch(() => {}));
  }
});

async function respond(event, key, request) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (kept) return (await replaced(cache, key, kept)) || kept;

  const response = await fetch(request);
  if (response.ok) {
    // A failed store is harmless: the visitor still gets the pack now. The
    // browser may end the worker as soon as the answer is in, so the store
    // has to be declared work of this event.
    event.waitUntil(cache.put(key, response.clone()).then(() => trim()).catch(() => {}));
  }
  return response;
}

// Every stored pack, one question each, all at once.
async function refresh() {
  const cache = await caches.open(CACHE);
  const keys = await cache.keys();
  await Promise.all(keys.map(async (request) => {
    const kept = await cache.match(request);
    if (kept) await replaced(cache, request.url, kept);
  }));
}

// The translate library keeps its own copy of each pack and hands that copy
// over before this worker is asked for one, so a visitor could see last
// visit's pack. The library chooses that store and its name. So no name is
// assumed: a cache goes when it holds a pack. With it gone, the library takes
// every pack from here, where a new version is found.
async function dropOtherStores() {
  let names = [];
  try {
    names = await caches.keys();
  } catch (error) {
    return; // no Cache Storage, or it refused: nothing to do
  }

  await Promise.all(names.map(async (name) => {
    if (name === CACHE) return;
    try {
      const cache = await caches.open(name);
      const requests = await cache.keys();
      if (requests.some((request) => isPack(new URL(request.url)))) {
        await caches.delete(name);
      }
    } catch (error) {
      // One unreadable cache must not stop the others.
    }
  }));
}

// The store must not hide a republished pack from a returning visitor, so the
// stored copy is checked against the server before it is handed over. A HEAD
// costs a few hundred bytes; the pack itself comes down again only when the
// server has a newer one.
const seen = new Map();

async function replaced(cache, key, kept) {
  const at = seen.get(key);
  if (at && Date.now() - at < FRESH_FOR) return null;

  let head = null;
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), ASK_WAIT);
  try {
    head = await fetch(key, { method: 'HEAD', cache: 'no-store', signal: stop.signal });
  } catch (error) {
    return null; // no link, or too slow: the stored copy still answers
  } finally {
    clearTimeout(timer);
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
    await cache.put(key, fresh.clone());
    await trim();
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
