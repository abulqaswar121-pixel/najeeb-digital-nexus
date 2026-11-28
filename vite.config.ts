import path from "node:path";
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

// Load all env vars into process.env for server-side code (server routes and
// server functions). Client code still only sees VITE_-prefixed vars; these
// are never added to the client bundle.
const serverEnv = loadEnv(process.env["NODE_ENV"] || "development", process.cwd(), "");
Object.assign(process.env, serverEnv);

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      VitePWA({
        strategies: "generateSW",
        outDir: "dist/client",
        filename: "sw.js",
        manifest: false,
        injectRegister: null,
        registerType: "autoUpdate",
        devOptions: { enabled: false },
        includeAssets: [
          "offline.html",
          "manifest.webmanifest",
          "icons/*.png",
          "pwa/*.js",
          "pwa/*.css",
          "pwa-cleanup.js",
        ],
        workbox: {
          navigateFallback: null,
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          importScripts: ["/pwa-cleanup.js"],
          globPatterns: ["**/*.{js,css,woff,woff2,png,webp,jpg,svg}"],
          globIgnores: ["**/server/**"],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: ({ request, url, sameOrigin }) =>
                sameOrigin &&
                request.mode === "navigate" &&
                url.search === "" &&
                [
                  "/",
                  "/services",
                  "/case-studies",
                  "/process",
                  "/journey",
                  "/talent-network",
                  "/insights",
                  "/contact",
                  "/about",
                  "/privacy-policy",
                  "/terms-of-service",
                  "/refund-policy",
                ].includes(url.pathname) &&
                !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              options: {
                cacheableResponse: { statuses: [200] },
                precacheFallback: { fallbackURL: "/offline.html" },
              },
            },
            {
              urlPattern: ({ request, url, sameOrigin }) =>
                sameOrigin &&
                request.mode === "navigate" &&
                !url.pathname.startsWith("/~oauth") &&
                !url.pathname.startsWith("/api/"),
              handler: "NetworkOnly",
              options: { precacheFallback: { fallbackURL: "/offline.html" } },
            },
            {
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && url.pathname.startsWith("/__l5e/assets-v1/"),
              handler: "NetworkFirst",
              options: {
                cacheName: "ndh-public-media",
                cacheableResponse: { statuses: [200] },
                expiration: { maxEntries: 40, maxAgeSeconds: 7 * 24 * 60 * 60 },
              },
            },
            {
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && /^\/assets\/.*-[\w-]{8,}\.(js|css|woff2?)$/.test(url.pathname),
              handler: "CacheFirst",
              options: {
                cacheName: "ndh-hashed-assets",
                cacheableResponse: { statuses: [200] },
                expiration: { maxEntries: 80, maxAgeSeconds: 7 * 24 * 60 * 60 },
              },
            },
          ],
        },
      }),
    ],
    resolve: {
      alias: {
        // Pin entities to the hoisted v4.5.0 copy; a nested v7 breaks SSR.
        "entities/lib/decode.js": path.resolve(__dirname, "node_modules/entities/lib/decode.js"),
        "entities/lib/encode.js": path.resolve(__dirname, "node_modules/entities/lib/encode.js"),
        // htmlparser2 v10 imports the v7 decode API via this subpath; keep it
        // distinct from the v4 helpers required by @react-email/render.
        "entities/decode": path.resolve(
          __dirname,
          "node_modules/htmlparser2/node_modules/entities/decode.js",
        ),
        entities: path.resolve(__dirname, "node_modules/entities"),
      },
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      proxy: {
        // The real backend API (server/index.ts) runs as a separate Node
        // process on this port in dev. The browser never talks to it
        // directly -- it only ever calls same-origin `/api/*`, which Vite's
        // dev server proxies here. In production this app would need an
        // equivalent reverse-proxy rule pointing at wherever the API process
        // is deployed.
        "/api": {
          target: "http://localhost:8787",
          changeOrigin: true,
        },
      },
    },
    preview: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      proxy: {
        "/api": {
          target: "http://localhost:8787",
          changeOrigin: true,
        },
      },
    },
  },
});
