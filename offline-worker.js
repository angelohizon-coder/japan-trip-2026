// Bump this version together with the asset URLs in index.html.
const version = '13';
const scope = new URL(self.registration.scope);
const indexURL = new URL('index.html', scope);
const cachePrefix = `japan-trip-offline:${scope.href}:`;
const cacheName = cachePrefix + version;
const savedMarker = new URL('offline-snapshot', scope);
let saveInProgress;

function inScope(url) {
  return url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
}

function savedResponse(request) {
  return caches.match(request, { cacheName });
}

async function isSaved() {
  return Boolean(await savedResponse(savedMarker));
}

function shellAssets(html) {
  const tags = html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)="([^"]+)"/gi);
  return [...new Set(Array.from(tags, match => new URL(match[1], scope).href))]
    .map(href => new URL(href))
    .filter(url => inScope(url) && /\.(?:js|css)$/.test(url.pathname));
}

async function downloadSnapshot() {
  if (await isSaved()) return;

  const index = await fetch(indexURL, { cache: 'reload' });
  if (!index.ok) throw new Error('The itinerary page could not be loaded.');

  const assets = shellAssets(await index.clone().text());
  const galleryURL = assets.find(url => url.pathname.endsWith('/data/gallery.js'));
  if (!galleryURL || assets.some(url => url.searchParams.get('v') !== version)) {
    throw new Error('The itinerary version has changed. Reload the page and try again.');
  }

  const gallery = await fetch(galleryURL, { cache: 'reload' });
  if (!gallery.ok) throw new Error('The photo gallery could not be loaded.');

  const photoPaths = (await gallery.clone().text()).matchAll(/"src":\s*"(assets\/[a-z0-9-]+\.jpg)"/g);
  const photoURLs = [...new Set(Array.from(photoPaths, match => new URL(match[1], scope).href))];
  if (!photoURLs.length) throw new Error('The itinerary photos could not be found.');

  const cache = await caches.open(cacheName);
  try {
    const pending = assets.filter(url => url !== galleryURL).concat(photoURLs);
    await cache.addAll(pending.map(url => new Request(url, { cache: 'reload' })));
    await cache.put(indexURL, index);
    await cache.put(galleryURL, gallery);
    await cache.put(savedMarker, new Response('saved'));
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  }
}

function saveSnapshot() {
  if (!saveInProgress) {
    saveInProgress = downloadSnapshot().finally(() => {
      saveInProgress = undefined;
    });
  }
  return saveInProgress;
}

self.addEventListener('install', event => {
  event.waitUntil(saveSnapshot().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function openItinerary(request) {
  const online = await fetch(request).catch(() => undefined);
  if (online?.ok) return online;
  return (await savedResponse(indexURL)) || online || Response.error();
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !inScope(url)) return;

  if (request.mode === 'navigate' && [scope.pathname, indexURL.pathname].includes(url.pathname)) {
    event.respondWith(openItinerary(request));
  } else if (request.destination !== 'document' && /\.(?:js|css|jpg)$/.test(url.pathname)) {
    event.respondWith((async () => (await savedResponse(request)) || fetch(request))());
  }
});

self.addEventListener('message', event => {
  const port = event.ports[0];
  const action = event.data?.action;
  if (!port || !['offline-status', 'offline-save'].includes(action)) return;

  event.waitUntil((async () => {
    try {
      if (action === 'offline-save') await saveSnapshot();
      port.postMessage({ saved: await isSaved() });
    } catch {
      port.postMessage({ saved: false });
    }
  })());
});
