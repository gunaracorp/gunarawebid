"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * PELACAK ANALITIK GUNARA — komponen klien tanpa cookie, menunggu persetujuan.
 *
 * Cara kerja:
 * - Persetujuan dibaca dari localStorage `gn_konsen` (nilainya "analitik" atau
 *   "esensial"). Tanpa persetujuan → tidak ada satu byte pun dikirim.
 * - Event dikumpulkan di buffer lalu dikirim berkelompok (beacon/fetch keepalive)
 *   setiap 6 detik, saat 10 event menumpuk, atau saat halaman ditinggalkan.
 * - Sumber event otomatis: pageview per pindah rute, scroll depth 25/50/75/100,
 *   klik CTA (`data-ct`), klik tautan ekosistem (outbound), unduhan brand kit,
 *   bentangkan FAQ, dan event kustom via `window.dispatchEvent(new CustomEvent(
 *   "gn:track", { detail: { name, detail } }))`.
 */

type ItemKirim =
  | { t: "pv"; path: string; ref: string }
  | { t: "ev"; path?: string; name: string; detail?: string };

const KUNCI_KONSEN = "gn_konsen";
const AMBANG_SCROLL = [25, 50, 75, 100] as const;

export function AnalitikPelacak() {
  const pathname = usePathname();
  const buffer = useRef<ItemKirim[]>([]);
  const aktif = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const terkirimScroll = useRef<Set<string>>(new Set());

  // ── Pengiriman berkelompok ────────────────────────────────────────────────
  const flush = useRef(() => {
    if (!aktif.current || buffer.current.length === 0) return;
    const batch = buffer.current.splice(0, buffer.current.length);
    const payload = JSON.stringify({ batch });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" }));
        return;
      }
    } catch {
      /* jatuh ke fetch */
    }
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  });

  const kirim = useRef((item: ItemKirim) => {
    if (!aktif.current) return;
    buffer.current.push(item);
    if (buffer.current.length >= 10) flush.current();
    else {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush.current, 6000);
    }
  });

  // ── Aktivasi sesuai persetujuan ───────────────────────────────────────────
  useEffect(() => {
    const segarkanKonsen = () => {
      aktif.current =
        typeof localStorage !== "undefined" && localStorage.getItem(KUNCI_KONSEN) === "analitik";
    };
    segarkanKonsen();
    window.addEventListener("gn:consen", segarkanKonsen);
    window.addEventListener("pagehide", flush.current);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush.current();
    });
    return () => {
      window.removeEventListener("gn:consen", segarkanKonsen);
      window.removeEventListener("pagehide", flush.current);
      if (timer.current) clearTimeout(timer.current);
      flush.current();
    };
  }, []);

  // ── Pageview per pindah rute ──────────────────────────────────────────────
  useEffect(() => {
    if (!pathname) return;
    terkirimScroll.current.clear();
    kirim.current({
      t: "pv",
      path: pathname,
      ref: document.referrer && document.referrer !== location.href ? document.referrer : "",
    });
  }, [pathname]);

  // ── Scroll depth ──────────────────────────────────────────────────────────
  useEffect(() => {
    let terdiam = false;
    const onScroll = () => {
      if (terdiam || !aktif.current) return;
      terdiam = true; // throttle rAF
      requestAnimationFrame(() => {
        terdiam = false;
        const tinggi = document.documentElement.scrollHeight - window.innerHeight;
        if (tinggi <= 0) return;
        const persen = Math.round((window.scrollY / tinggi) * 100);
        for (const ambang of AMBANG_SCROLL) {
          const kunci = `${pathname}:${ambang}`;
          if (persen >= ambang && !terkirimScroll.current.has(kunci)) {
            terkirimScroll.current.add(kunci);
            kirim.current({ t: "ev", path: pathname ?? undefined, name: `scroll_${ambang}` });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // ── Klik: CTA bertanda, outbound ekosistem, brand kit, FAQ ────────────────
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!aktif.current) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Tombol bertanda data-ct → event dari atribut.
      const bertanda = target.closest<HTMLElement>("[data-ct]");
      if (bertanda) {
        kirim.current({
          t: "ev",
          path: pathname ?? undefined,
          name: bertanda.dataset.ct ?? "cta_klik",
          detail: bertanda.dataset.ctd,
        });
      }

      // 2. Tautan keluar domain → outbound_klik.
      const jangkar = target.closest<HTMLAnchorElement>("a[href]");
      if (jangkar && jangkar.href) {
        try {
          const tujuan = new URL(jangkar.href);
          if (tujuan.origin !== location.origin) {
            kirim.current({
              t: "ev",
              path: pathname ?? undefined,
              name: "outbound_klik",
              detail: tujuan.hostname.replace(/^www\./, ""),
            });
          } else if (tujuan.pathname.startsWith("/brand/")) {
            // 3. Unduhan brand kit.
            kirim.current({
              t: "ev",
              path: pathname ?? undefined,
              name: "brand_kit_unduh",
              detail: tujuan.pathname.split("/").pop(),
            });
          }
        } catch {
          /* href bukan URL valid — abaikan */
        }
      }

      // 4. FAQ — tombol bentangkan (aria-expanded) di halaman /faq.
      if (pathname === "/faq") {
        const tombol = target.closest<HTMLButtonElement>("button[aria-expanded]");
        if (tombol && tombol.getAttribute("aria-expanded") === "false") {
          kirim.current({ t: "ev", path: pathname, name: "faq_buka" });
        }
      }
    };
    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  // ── Event kustom dari komponen lain (tema, palet, salin warna, kontak) ───
  useEffect(() => {
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ name?: string; detail?: string }>).detail ?? {};
      if (!detail.name) return;
      kirim.current({
        t: "ev",
        path: pathname ?? undefined,
        name: detail.name,
        detail: detail.detail,
      });
    };
    window.addEventListener("gn:track", onCustom);
    return () => window.removeEventListener("gn:track", onCustom);
  }, [pathname]);

  return null; // komponen tak terlihat — murni instrumen
}

/** Pembantu ringan untuk komponen lain mengirim event analitik. */
export function lacak(name: string, detail?: string) {
  window.dispatchEvent(new CustomEvent("gn:track", { detail: { name, detail } }));
}
