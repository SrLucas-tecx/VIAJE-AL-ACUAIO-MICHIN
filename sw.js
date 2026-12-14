/* Service worker: guarda la app para abrirla sin conexión. Sube el número de versión al cambiar archivos. */
var CACHE = "michin-trip-v6";
var FILES = [
  "./", "index.html", "costos.html", "acuario.html", "mapa.html", "itinerario.html", "abordaje.html", "formulario.html",
  "css/styles.css",
  "js/data.js", "js/nav.js", "js/home.js", "js/costos.js", "js/acuario.js", "js/itinerario.js",
  "img/logo.svg", "img/logo.svg?v=6", "img/peces.svg",
  "img/favicon.ico", "img/favicon.ico?v=6", "img/icon-192.png", "img/icon-512.png",
  "img/linea1.png", "img/linea4.png", "img/pases-michin.png", "img/mapa-metro.png",
  "manifest.webmanifest"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
