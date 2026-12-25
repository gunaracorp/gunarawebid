"use client";

import { useEffect, useRef } from "react";

/**
 * PELACAK ERROR KLIEN — mata untuk sisi peramban (Day 08).
 *
 * Menangkap window.onerror, unhandledrejection, dan error yang dilaporkan
 * manual via window.dispatchEvent(new CustomEvent("gn:error", { detail: {...} })).
 * Tanpa persetujuan diperlukan: ini operasi esensial (bukan analitik) dan tidak
 * mengirim data pribadi — hanya pesan, kepala stack, dan path halaman.
 * Pengaman lonjakan: maksimal 10 laporan per muat halaman.
 */

export function ErrorPelacak() {
  const sisa = useRef(10);

  useEffect(() => {
    const kirim = (pesan: string, stack?: string) => {
      if (sisa.current <= 0) return;
      sisa.current -= 1;
      const payload = JSON.stringify({
        sumber: "client",
        pesan: pesan.slice(0, 500),
        stack: stack?.slice(0, 2000),
        url: location.pathname,
      });
      try {
        navigator.sendBeacon?.("/api/log-error", new Blob([payload], { type: "application/json" }));
      } catch {
        fetch("/api/log-error", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };

    const onError = (e: ErrorEvent) => {
      kirim(e.message || "Uncaught error", e.error?.stack);
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      const alasan = e.reason;
      kirim(
        alasan instanceof Error ? alasan.message : `Unhandled rejection: ${String(alasan).slice(0, 200)}`,
        alasan instanceof Error ? alasan.stack : undefined
      );
    };
    const onCustom = (e: Event) => {
      const d = (e as CustomEvent<{ pesan?: string; stack?: string }>).detail ?? {};
      if (d.pesan) kirim(d.pesan, d.stack);
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    window.addEventListener("gn:error", onCustom);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      window.removeEventListener("gn:error", onCustom);
    };
  }, []);

  return null;
}
