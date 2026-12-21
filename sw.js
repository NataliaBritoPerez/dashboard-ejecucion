const CACHE = "ejecucion-v2";
const PRECACHE = [
  "/dashboard-ejecucion/",
  "/dashboard-ejecucion/index.html",
  "/dashboard-ejecucion/dashboard_ejecucion.html",
  "/dashboard-ejecucion/cierres_historicos.js",
  "/dashboard-ejecucion/icon.svg",
  "/dashboard-ejecucion/manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
