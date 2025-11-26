const CACHE_NAME = "login-pwa-v1";
const CACHE_ASSETS = [
  "/",
  "/index.html",
  "/style.css",
  "/firebase-config.js",
  "/FirebaseAuthService.js",
  "/register.js",
  "/manifest.json",
  "/img/icon-192.png",
  "/img/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Cache criado!");
      return cache.addAll(CACHE_ASSETS);
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
