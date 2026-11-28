import { allowsOffline, canSavePage } from "./policy";

// The only app-shell service-worker registrar. Messaging workers are not touched.
export async function registerOffline(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  const allowed = allowsOffline(
    window.location.hostname,
    import.meta.env.PROD,
    window.self !== window.top,
    new URLSearchParams(window.location.search).get("sw") === "off",
  );
  const registrations = await navigator.serviceWorker.getRegistrations();
  const appWorkers = registrations.filter((registration) => {
    const worker = registration.active ?? registration.waiting ?? registration.installing;
    return worker && ["/sw.js", "/service-worker.js"].includes(new URL(worker.scriptURL).pathname);
  });
  if (!allowed) {
    await Promise.allSettled(appWorkers.map((registration) => registration.unregister()));
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.allSettled(
        keys
          .filter(
            (key) =>
              key === "ndh-shell-v1" ||
              (key.startsWith("workbox-") && key.endsWith(`${window.location.origin}/`)),
          )
          .map((key) => caches.delete(key)),
      );
    }
    return;
  }
  const { registerSW } = await import("virtual:pwa-register");
  registerSW({
    immediate: true,
    onRegisteredSW: (_url, registration) => {
      if (!registration) return;
      void registration.update().catch(() => undefined);
      // Public pages only: never save account, payment or project HTML.
      if (canSavePage(window.location.pathname, window.location.search)) {
        void caches
          .open(`workbox-runtime-${registration.scope}`)
          .then(async (cache) => {
            if (!(await cache.match(window.location.pathname))) {
              const response = await fetch(window.location.pathname, {
                cache: "no-store",
                credentials: "omit",
              });
              if (response.ok) await cache.put(window.location.pathname, response);
            }
          })
          .catch(() => undefined);
      }
    },
  });
}
