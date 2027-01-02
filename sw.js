// Start ohne Internet: neueste Version aus dem Netz, nach 4 Sekunden oder ohne Netz die gespeicherte.
const CACHE = 'akkublick-1';
const FILES = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('akkublick-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.pathname.endsWith('/update.html')) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const net = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const saved = () => caches.match(key);
  const late = new Promise(ok => setTimeout(ok, 4000)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, late]).catch(async () => (await saved()) || Response.error()));
});
