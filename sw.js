const CACHE_NAME = "it-case-notes-workspace-20261212-ui2-v1";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./app.js?v=workspace-20261212-ui2",
  "./styles.css?v=setup-20261023",
  "./modern.css?v=workspace-20261212-ui2"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names
        .filter(name => name.startsWith("it-case-notes-workspace-") && name !== CACHE_NAME)
        .map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const scope = new URL("./", self.location.href);
  if (request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  const assetPath = url.pathname.slice(scope.pathname.length);
  const navigation = request.mode === "navigate";
  const isAppAsset = ["", "index.html", "app.js", "styles.css", "modern.css"].includes(assetPath);
  if (!isAppAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const saved = await cache.match(request, {ignoreSearch: true});
      if (saved) return saved;
      if (navigation) {
        const shell = await cache.match(new URL("./index.html", scope).href);
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
