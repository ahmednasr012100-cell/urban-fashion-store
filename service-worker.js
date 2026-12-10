const CACHE_NAME = "rifqah-v1";
const BASE_PATH = "/urban-fashion-store/";

self.addEventListener("install", (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
return cache.addAll([
BASE_PATH,
BASE_PATH + "index.html"
]);
})
);

self.skipWaiting();

});

self.addEventListener("activate", (event) => {
event.waitUntil(
caches.keys().then((keys) =>
Promise.all(
keys
.filter((key) => key !== CACHE_NAME)
.map((key) => caches.delete(key))
)
)
);

self.clients.claim();

});

self.addEventListener("fetch", (event) => {
if (event.request.mode === "navigate") {
event.respondWith(
fetch(event.request).catch(async () => {
return await caches.match(BASE_PATH + "index.html");
})
);
}
});
