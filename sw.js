const CACHE = "my-sport-car-v3-2026-12-20";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./cars.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const networkFirst = event.request.mode === "navigate"
    || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html")
    || url.pathname.endsWith("/fiches-verifiees.json") || url.pathname.endsWith("/cars.json");
  if (networkFirst) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" }).then((response) => {
        if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); }
        return response;
      }).catch(() => caches.match(event.request, { ignoreSearch: true }))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
