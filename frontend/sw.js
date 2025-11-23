const CACHE_NAME = "cafe-menu-cache-v1";
const urlsToCache = ["/", "/index.html", "/style.css", "/app.js", "/manifest.json"];

self.addEventListener("install", event => {
  // Bypassing pre-caching.
  self.skipWaiting();
});

self.addEventListener("fetch", event => {
  // Cache is disabled, always fetch from the network.
  event.respondWith(fetch(event.request));
});
