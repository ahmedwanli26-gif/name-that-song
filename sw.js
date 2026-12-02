// Dîlan app service worker.
// Network first: you always get the newest files (updates go live straight away);
// a saved copy is used only when the phone is offline. Game connections and APIs are never touched.
const CACHE = "dilan-v1";
const SHELL = ["/", "/index.html", "/manifest.json", "/logo.svg", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png"];
const SKIP = /^\/(kk|pa|tn|mp|admin|online|healthz|err)(\/|$)/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || SKIP.test(url.pathname)) return;     // radio streams, song clips, live games: straight to the network
  if (req.headers.get("accept") === "text/event-stream" || req.headers.has("range")) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("/index.html") : Response.error())))
  );
});
