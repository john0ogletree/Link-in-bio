// Keeps this page, the language packs and the loqui engine the browser has
// downloaded, so a returning visitor does not download them again, and a slow
// or dead link still opens a page that translates. Nothing else is touched:
// every other request goes to the network as usual.
const CACHE = 'jao-packs-v2';
const OLD = ['jao-packs-v1'];
const LIMIT = 12; // packs kept; the oldest go first
const PACK_HOST = 'loqui.jao.life';
const PACK_PATH = '/data/';
const MANIFEST = '/data/manifest.json'; // a pack request, but never dropped
const ENGINE_PATH = '/engine.js';
// How long the network gets to answer a page visit, in ms. A stored page
// answers when the network fails or takes longer than this.
const PAGE_WAIT = 3000;
// A stored engine is checked against the host this often, in ms. The version
// in the address of the script is the main signal; this is the safety net for
// a fix that ships without a new version.
const ENGINE_FOR = 600000;
// How long a "this pack is current" answer is trusted, in ms. One page asks
// for the same pack twice; the second ask must not cost another question.
const FRESH_FOR = 10000;
// The freshness question must never hold the pack back: a slow host gets this
// long, and the stored copy answers if it does not reply in time.
const ASK_WAIT = 2000;

function isPack(url) {
  return url.hostname === PACK_HOST && url.pathname.startsWith(PACK_PATH);
}

function isEngine(url) {
  return url.hostname === PACK_HOST && url.pathname === ENGINE_PATH;
}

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

  if (event.request.method === 'GET' && isEngine(url)) {
    event.respondWith(engine(event, url.href));
    return;
  }

  if (event.request.method === 'GET' && isPack(url)) {
    event.respondWith(respond(event, url.href, event.request));
    return;
  }

  if (event.request.method === 'GET' && event.request.mode === 'navigate') {
    event.respondWith(page(event, event.request));
    // Opening the page clears a copy the translate library may have left.
    // Packs are not checked here: a visitor who reads one language must not
    // pay a question about eleven others. The question is asked when a pack
    // is handed over, in respond().
    event.waitUntil(dropOtherStores().catch(() => {}));
  }
});

// A visitor on a slow or dead link should still get the page, and the page is
// all that is missing: the engine and the packs are already stored. The
// network answers first, so a changed page is never missed. The stored copy
// answers only when the network fails or is too slow.
async function page(event, request) {
  const key = request.url;
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (!kept) return fetch(request); // first visit: the network is the only answer

  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PAGE_WAIT);
  try {
    const fresh = await fetch(request, { signal: stop.signal });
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

// The engine turns the words on the page into another language. Two thirds of
// a first translation is the engine's own download, and a slow link can stretch
// that past the wait the page allows. So the engine is kept like a pack: the
// stored copy answers at once, and the host's copy takes its place in the
// background, ready for the next visit.
const asked = new Map();

async function engine(event, key) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (kept) {
    event.waitUntil(refreshEngine(cache, key).catch(() => {}));
    return kept;
  }

  const response = await fetch(event.request);
  // A store that fails is harmless: the visitor still gets the engine now.
  if (response.ok || response.type === 'opaque') {
    event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
  }
  return response;
}

// Never holds an answer back: this runs after the stored copy is handed over.
// A host that is slow, missing or answering something other than a script
// leaves the stored copy in place.
async function refreshEngine(cache, key) {
  const at = asked.get(key);
  if (at && Date.now() - at < ENGINE_FOR) return;
  asked.set(key, Date.now());

  const response = await fetch(key, { cache: 'no-store' });
  if (!response.ok) return;
  const type = response.headers.get('content-type') || '';
  if (type.indexOf('javascript') === -1) return;
  await cache.put(key, response.clone());
}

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
// few packs and drop the rest. The engine and the list of languages stay: they
// are small, and without them no pack is of any use.
async function trim() {
  const cache = await caches.open(CACHE);
  const keys = (await cache.keys()).filter((request) => {
    const url = new URL(request.url);
    return isPack(url) && url.pathname !== MANIFEST;
  });
  if (keys.length <= LIMIT) return;
  for (const key of keys.slice(0, keys.length - LIMIT)) {
    await cache.delete(key);
  }
}
