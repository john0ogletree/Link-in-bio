// Keeps this page in the browser, so a returning visitor gets it without a
// wait on a slow link. The stored page answers at once; a fresh copy is
// fetched for the next visit. The shared stylesheet and the shared page
// helper are asked for from the network first, so a changed file shows on the
// next visit, and the stored copy answers when there is no network. The page is served with a tiny script
// that clears the banner's saved hide choice, so the strip shows on each visit.
// When this worker takes over from an old one, a tab still showing the old
// stored page is loaded again, so it never stays without its styles.
// Every other request goes to the network as usual.
const CACHE = 'jao-page-v69';
// Old page caches. A tab that showed one gets a new load once the old cache is gone.
const OLD_PAGES = ['jao-page-v68', 'jao-page-v67', 'jao-page-v66', 'jao-page-v65', 'jao-page-v64', 'jao-page-v63', 'jao-page-v62', 'jao-page-v61', 'jao-page-v60', 'jao-page-v59', 'jao-page-v58', 'jao-page-v56', 'jao-page-v55', 'jao-page-v54', 'jao-page-v53', 'jao-page-v52', 'jao-page-v51', 'jao-page-v50', 'jao-page-v49', 'jao-page-v47', 'jao-page-v46', 'jao-page-v45', 'jao-page-v44', 'jao-page-v43', 'jao-page-v42', 'jao-page-v41', 'jao-page-v40', 'jao-page-v39', 'jao-page-v37', 'jao-page-v35', 'jao-page-v34', 'jao-page-v33', 'jao-page-v32', 'jao-page-v31', 'jao-page-v30', 'jao-page-v29', 'jao-page-v28', 'jao-page-v27', 'jao-page-v26', 'jao-page-v25', 'jao-page-v24', 'jao-page-v23', 'jao-page-v22', 'jao-page-v21', 'jao-page-v20', 'jao-page-v19', 'jao-page-v18', 'jao-page-v17', 'jao-page-v16', 'jao-page-v15', 'jao-page-v14', 'jao-page-v13', 'jao-page-v12', 'jao-page-v11', 'jao-page-v10', 'jao-page-v9', 'jao-page-v8', 'jao-page-v7', 'jao-page-v6', 'jao-page-v5', 'jao-page-v4', 'jao-page-v3'];
// All caches of earlier versions, one of which held the language packs.
const OLD = [...OLD_PAGES, 'jao-packs-v1', 'jao-packs-v2'];
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const PAGE_CSS = 'https://john0ogletree.github.io/css/links.css';
const SITE = 'https://john0ogletree.github.io/js/site.js?v=1';

self.addEventListener('install', (event) => {
  // The visit that brought this worker in was answered before the worker could
  // see it, so the page is stored here. Without this the page is only kept on
  // the visit after the next one.
  event.waitUntil(keepPage().catch(() => {}));
  event.waitUntil(keepStyle(CSS).catch(() => {}));
  event.waitUntil(keepStyle(PAGE_CSS).catch(() => {}));
  event.waitUntil(keepStyle(SITE).catch(() => {}));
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
    // Only the home page is kept. Other pages always go to the network as
    // usual.
    const url = new URL(request.url);
    const mainPage = url.origin === self.location.origin && (url.pathname === '/' || url.pathname === '/index.html');
    if (mainPage) event.respondWith(page(event, request));
  } else if (request.url === CSS || request.url === PAGE_CSS || request.url === SITE) {
    event.respondWith(style(request));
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
  // The page is stored under the scope, so a link with extra text or the
  // index.html path still gets the stored page when there is no network.
  const scope = self.registration.scope;
  const cache = await caches.open(CACHE);
  const kept = await cache.match(scope);
  if (!kept) return withBannerReset(await fetch(request)); // first visit: the network is the only answer

  event.waitUntil((async () => {
    try {
      const fresh = await fetch(request, { cache: 'no-cache' });
      const type = fresh.headers.get('content-type') || '';
      if (fresh.ok && type.indexOf('html') !== -1) await cache.put(scope, fresh.clone());
    } catch (error) {
      // The stored page already answered. A failed update changes nothing.
    }
  })());

  return withBannerReset(kept);
}

// The shared stylesheet and page helper: the network answers first, so a
// changed file shows on the next visit. The stored copy answers when there is
// no network.
async function style(request) {
  const cache = await caches.open(CACHE);
  try {
    // 'no-cache' asks the host each time if the stylesheet changed.
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(request.url, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(request.url, { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// Stores a shared file as of now. It is asked for in the same mode as the
// page's stylesheet link, so the answer can also be opaque.
async function keepStyle(url) {
  const cache = await caches.open(CACHE);
  const response = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
  if (response.ok || response.type === 'opaque') await cache.put(url, response);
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
