// Keeps this page in the browser, so a returning visitor gets it without a
// wait on a slow link. The stored page answers at once; a fresh copy is
// fetched for the next visit. The shared stylesheet and shared data files are
// asked for from the network first, so a changed file shows on the next visit,
// and the stored copy answers when there is no network. The page is served with a tiny script
// that clears the banner's saved hide choice, so the strip shows on each visit.
// When this worker takes over from an old one, a tab still showing the old
// stored page is loaded again, so it never stays without its styles.
// Every other request goes to the network as usual.
const CACHE = 'jao-page-v9';
// Old page caches. A tab that showed one gets a new load once the old cache is gone.
const OLD_PAGES = ['jao-page-v8', 'jao-page-v7', 'jao-page-v6', 'jao-page-v5', 'jao-page-v4', 'jao-page-v3'];
// All caches of earlier versions, one of which held the language packs.
const OLD = [...OLD_PAGES, 'jao-packs-v1', 'jao-packs-v2'];
const CSS = 'https://css.jao.life/kernel.css';
const DATA_SCRIPT = 'https://data.jao.life/site.js';
const DATA_JSON = 'https://data.jao.life/site.json';

self.addEventListener('install', (event) => {
  // The visit that brought this worker in was answered before the worker could
  // see it, so the page is stored here. Without this the page is only kept on
  // the visit after the next one.
  event.waitUntil(keepPage().catch(() => {}));
  event.waitUntil(keepStyle().catch(() => {}));
  event.waitUntil(keepData().catch(() => {}));
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    let oldPage = false;
    for (const name of OLD) {
      const removed = await caches.delete(name);
      if (removed && OLD_PAGES.includes(name)) oldPage = true;
    }
    await self.clients.claim();
    if (oldPage) await reloadTabs();
  })());
});

// A tab that got the old stored page from an old worker still shows it. The
// new page and stylesheet are stored now, and the old cache is gone, so load
// the tab again. Without a stored new page, leave the tab alone: a failed
// fetch has nothing better to show.
async function reloadTabs() {
  const scope = self.registration.scope;
  const cache = await caches.open(CACHE);
  const kept = await cache.match(scope);
  if (!kept) return;
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) {
    if (!client.url.startsWith(scope)) continue;
    // Do not wait for the load here. The load's request waits for this worker
    // to finish activating, so waiting for it would stop both.
    client.navigate(client.url).catch(() => {
      // A tab that closed or moved on needs no reload.
    });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    event.respondWith(page(event, request));
  } else if (request.url === CSS) {
    event.respondWith(shared(request, CSS));
  } else if (request.url === DATA_SCRIPT || request.url === DATA_JSON) {
    event.respondWith(shared(request, request.url));
  }
});

// A returning visitor gets the stored page at once, without a wait on the
// network. A fresh copy is fetched in the background and kept for the next
// visit, so a changed page is never missed for long.
//
// The page is asked for with 'no-cache': the host stores it for 10 minutes,
// and without this the background copy could stay old until that stored copy
// runs out. 'no-cache' asks the host each time if the page changed and takes
// the stored copy only when the host says it did not.
async function page(event, request) {
  const key = request.url;
  const cache = await caches.open(CACHE);
  const kept = await cache.match(key);
  if (!kept) return withBannerReset(await fetch(request)); // first visit: the network is the only answer

  event.waitUntil((async () => {
    try {
      const fresh = await fetch(request, { cache: 'no-cache' });
      if (fresh.ok) await cache.put(key, fresh);
    } catch (error) {
      // The stored page already answered. A failed update changes nothing.
    }
  })());

  return withBannerReset(kept);
}

// Shared stylesheet and data files: the network answers first, so a changed
// file shows on the next visit. The stored copy answers when there is no network.
async function shared(request, key) {
  const cache = await caches.open(CACHE);
  try {
    // 'no-cache' asks the host each time if the shared file changed.
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(key, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(key, { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// Stores the shared stylesheet as of now. It is asked for in the same mode as
// the page's stylesheet link, so the answer can also be opaque.
async function keepStyle() {
  const cache = await caches.open(CACHE);
  const response = await fetch(CSS, { mode: 'no-cors', cache: 'no-cache' });
  if (response.ok || response.type === 'opaque') await cache.put(CSS, response);
}

// Stores the shared data script and data file as of now.
async function keepData() {
  const cache = await caches.open(CACHE);
  try {
    const script = await fetch(DATA_SCRIPT, { mode: 'no-cors', cache: 'no-cache' });
    if (script.ok || script.type === 'opaque') await cache.put(DATA_SCRIPT, script);
  } catch (error) {}
  try {
    const data = await fetch(DATA_JSON, { cache: 'no-cache' });
    if (data.ok) await cache.put(DATA_JSON, data);
  } catch (error) {}
}

// The close button saves a choice that hides the strip on later visits. Put a
// small reset in the page before its own scripts run, so the strip shows again.
const RESET = '<script>try{localStorage.removeItem("jao-eas-hidden")}catch(e){}</script>';

async function withBannerReset(response) {
  const type = response.headers.get('content-type') || '';
  if (type.indexOf('html') === -1) return response;
  let html = await response.text();
  const head = html.indexOf('<head');
  const end = head === -1 ? -1 : html.indexOf('>', head);
  if (end !== -1) html = html.slice(0, end + 1) + RESET + html.slice(end + 1);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  headers.delete('etag');
  headers.set('content-type', 'text/html; charset=utf-8');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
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
