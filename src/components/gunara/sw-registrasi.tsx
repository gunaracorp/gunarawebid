"use client";

import { useEffect } from "react";

/**
 * REGISTRASI SERVICE WORKER — hanya di produksi (Day 16, PWA Baseline).
 * Dev diabaikan agar hot reload tidak tertahan cache. Kegagalan registrasi
 * dibungkam: PWA adalah peningkatan progresif, bukan syarat hidup situs.
 */
export function RegistrasiSw() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    const pasang = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* offline-first adalah bonus — kegagalan tidak mengganggu situs */
      });
    };

    if (document.readyState === "complete") pasang();
    else {
      window.addEventListener("load", pasang, { once: true });
      return () => window.removeEventListener("load", pasang);
    }
  }, []);

  return null;
}
