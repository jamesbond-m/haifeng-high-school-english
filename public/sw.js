/* Keep this copy's cache separate, even when two apps share an origin. */
const scope = self.registration.scope;
const prefix = "haifeng-hs:" + scope + ":";
const cacheName = prefix + "2025-v1";
self.addEventListener("install", (event) =>
  event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith(prefix) && k !== cacheName)
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (
    req.method !== "GET" ||
    !req.url.startsWith(scope) ||
    req.headers.has("range")
  )
    return;
  const mutable = req.mode === "navigate" || req.url.endsWith(".json");
  event.respondWith(
    (async () => {
      const c = await caches.open(cacheName);
      const old = await c.match(req);
      if (old && !mutable) return old;
      try {
        const res = await fetch(req);
        if (res.ok && res.type === "basic" && res.status === 200) {
          const cp = res.clone();
          await c.put(req, cp).catch(() => {});
        }
        return res;
      } catch (err) {
        if (old) return old;
        if (req.mode === "navigate") {
          const hit = await c.match(scope);
          if (hit) return hit;
        }
        throw err;
      }
    })(),
  );
});
