// Remove only the former NDH app cache; never touch messaging or other app caches.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      const oldAppCaches = names.filter(
        (name) =>
          name === "ndh-shell-v1" ||
          name === `workbox-runtime-${self.registration.scope}` ||
          name === "ndh-public-media" ||
          name === "ndh-hashed-assets",
      );
      await Promise.allSettled(oldAppCaches.map((name) => caches.delete(name)));
    })(),
  );
});
