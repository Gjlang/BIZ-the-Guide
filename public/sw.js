// Service worker: installable app, fast repeat visits, friendly offline page.
// Only GET requests for built assets, icons, images and fonts are cached. Pages and Inertia data always come from the network.
const CACHE = 'bizz-v2';
const PRECACHE = ['/offline.html', '/images/logo-160.webp', '/icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
const cacheable = url => (url.origin === location.origin && /^\/(build\/assets|icons|images)\//.test(url.pathname))
  || url.origin === 'https://fonts.gstatic.com';
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('/offline.html')));
    return;
  }
  const url = new URL(req.url);
  if (!cacheable(url)) return;
  // file names under /build/assets change with every build, so cache-first is safe
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
