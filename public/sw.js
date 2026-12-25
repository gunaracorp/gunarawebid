/*
 * SERVICE WORKER GUNARA — PWA Baseline (Day 16 · Roadmap 99 Hari).
 *
 * Strategi (sengaja sederhana, tanpa dependensi):
 * 1. Navigasi halaman  → network-first; jaringan mati → halaman /offline.
 * 2. Aset build (_next/static, ikon, font) → cache-first (hash immutable).
 * 3. Cache diberi nama versi — rilis baru membersihkan cache lama.
 *
 * Catatan CSP: sw.js berada di origin sendiri dan diizinkan default-src 'self'.
 */

const VERSI_CACHE = "gunara-v1.4.0.16";
const VERSI_ASET = "gunara-aset-v1.4.0.16";
const HALAMAN_OFFLINE = "/offline";

const PRECACHE = [
  HALAMAN_OFFLINE,
  "/manifest.webmanifest",
  "/icons/icon-96.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSI_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((daftar) =>
        Promise.all(
          daftar
            .filter((nama) => nama !== VERSI_CACHE && nama !== VERSI_ASET)
            .map((nama) => caches.delete(nama))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Hanya origin sendiri — API dan domain lain lewat jaringan apa adanya.
  if (url.origin !== self.location.origin) return;
  // Jangan pernah meng-cache endpoint dinamis (track, log-error, api).
  if (url.pathname.startsWith("/api/")) return;

  // 1. Navigasi halaman — network-first dengan fallback offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const salinan = res.clone();
          caches.open(VERSI_CACHE).then((cache) => cache.put(req, salinan)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((t) => t || caches.match(HALAMAN_OFFLINE)))
    );
    return;
  }

  // 2. Aset build ber-hash & ikon & font — cache-first (immutable).
  const statis =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/brand/") ||
    url.pathname.startsWith("/fonts/");
  if (statis) {
    event.respondWith(
      caches.match(req).then(
        (tepat) =>
          tepat ||
          fetch(req).then((res) => {
            const salinan = res.clone();
            caches.open(VERSI_ASET).then((cache) => cache.put(req, salinan)).catch(() => {});
            return res;
          })
      )
    );
  }
  // 3. Selain itu — jaringan langsung, tanpa intercept (HTML dinamis, feed, sitemap).
});
