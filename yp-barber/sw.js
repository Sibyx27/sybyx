// YP Barber : garde l'appli sur le téléphone pour qu'elle s'ouvre sans internet.
const CACHE = "yp-barber-v1";
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "icone.svg", "logo.png",
  "polices/bricolage-grotesque-latin-wght-normal.woff2", "polices/bricolage-grotesque-latin-ext-wght-normal.woff2",
  "polices/figtree-latin-wght-normal.woff2", "polices/figtree-latin-ext-wght-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("yp-barber-") && n !== CACHE).map(n => caches.delete(n)))));
  self.clients.claim();
});
// Internet d'abord (pour recevoir les mises à jour), sinon la copie gardée sur le téléphone.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
