const CACHE_NAME = "pup-learning-pad-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./shared/pad-theme.css",
  "./shared/badges.js",
  "./shared/sfx.js",
  "./shared/speech.js",
  "./shared/rewards.js",
  "./shared/recorder.js",
  "./data/curriculum.js",
  "./data/stories.js",
  "./data/songs.js",
  "./games/colors.html",
  "./games/numbers.html",
  "./games/letters.html",
  "./games/words.html",
  "./games/stories.html",
  "./games/songs.html",
  "./games/reward-house.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (!resp || resp.status !== 200 || resp.type !== "basic") return resp;
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return resp;
      });
    })
  );
});
