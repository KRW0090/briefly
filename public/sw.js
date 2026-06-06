const cacheName = "briefly-v1";
const assets = ["./", "./index.html", "./src/main.js", "./src/brief.js", "./src/style.css", "./icon.svg", "./manifest.webmanifest"];
self.addEventListener("install", (event) => event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets))));
self.addEventListener("fetch", (event) => event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request))));
