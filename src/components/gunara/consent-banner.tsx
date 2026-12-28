"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck } from "lucide-react";

/**
 * BANNER PERSETUJUAN PRIVASI — ramah GDPR & UU PDP No. 27/2022 (Day 05).
 *
 * Aturan main:
 * - Muncul hanya sekali, setelah 1,2 detik, dan tidak pernah mengganggu bacaan.
 * - Dua pilihan tegas: "analitik" (ukur penuh, tetap tanpa cookie) atau
 *   "esensial" (hanya fungsi situs, nol pengukuran).
 * - Pilihan disimpan di localStorage `gn_konsen`, bisa diubah kapan saja dari
 *   halaman /cookies (komponen PengaturanPrivasi) tanpa reload halaman.
 * - State dibaca lewat useSyncExternalStore — sinkron di tab lain, bebas
 *   hydration mismatch, dan bersih dari set-state-dalam-effect.
 */

const KUNCI_KONSEN = "gn_konsen";

type Pilihan = "analitik" | "esensial";

/** Toko konsen eksternal — localStorage + event gn:consen + sinkronisasi tab. */
function langgananKonsen(onChange: () => void) {
  window.addEventListener("gn:consen", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("gn:consen", onChange);
    window.removeEventListener("storage", onChange);
  };
}
const bacaKonsen = () => localStorage.getItem(KUNCI_KONSEN);
const bacaKonsenServer = () => null;

function simpanKonsen(pilihan: Pilihan) {
  localStorage.setItem(KUNCI_KONSEN, pilihan);
  window.dispatchEvent(new CustomEvent("gn:consen"));
}

function useKonsen(): string | null {
  return useSyncExternalStore(langgananKonsen, bacaKonsen, bacaKonsenServer);
}

export function ConsentBanner() {
  const konsen = useKonsen();
  const [tampil, setTampil] = useState(false);

  // Tunda 1,2 detik — beri kesempatan halaman "bernafas" dulu.
  // setState di dalam setTimeout bersarang, bukan sinkron di effect.
  useEffect(() => {
    if (konsen !== null) return;
    const t = setTimeout(() => setTampil(true), 1200);
    return () => clearTimeout(t);
  }, [konsen]);

  if (konsen !== null || !tampil) return null;

  return (
    <div
      /* Day 50: banner TIDAK modal (tidak memerangkap fokus, tidak menutup
         halaman) — semantik dialog menipu pembaca layar karena menuntut
         trap fokus. Role region + aria-label adalah semantik yang benar
         untuk overlay non-modal; munculnya banner diumumkan aria-live. */
      role="region"
      aria-label="Persetujuan privasi"
      aria-live="polite"
      /* Day 48: di layar sempit banner mengambang di atas Dock Jempol
         (bottom-20) — aksi jempol tidak pernah tertutup dialog; dari sm
         ke atas dock tidak ada, kembali ke bottom-4 baku. */
      className="fixed bottom-20 left-4 right-4 z-[70] sm:bottom-4 sm:left-auto sm:max-w-md"
    >
      <div className="rounded-2xl border border-border bg-card p-5 shadow-2xl shadow-black/30">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]">
            <Cookie className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-display text-sm font-bold">Hormati jejak digital Anda</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Situs ini <strong className="text-foreground">tanpa cookie pelacak</strong>. Pengukuran
              analitik bersifat anonim dan tanpa identitas lintas hari. Pilih level yang Anda
              izinkan — detail lengkap ada di{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground active:text-foreground">
                Kebijakan Privasi
              </Link>{" "}
              dan{" "}
              <Link href="/cookies" className="underline underline-offset-2 hover:text-foreground active:text-foreground">
                Kebijakan Cookie
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => simpanKonsen("analitik")}
            className="mi-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--gn-amber-500)] px-4 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-[var(--gn-amber-400)] active:scale-[0.96]"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Analitik anonim
          </button>
          <button
            type="button"
            onClick={() => simpanKonsen("esensial")}
            className="mi-ring inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-border bg-secondary px-4 text-sm font-semibold text-foreground transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-accent active:scale-[0.96]"
          >
            Esensial saja
          </button>
        </div>
      </div>
    </div>
  );
}

/** Panel kecil di halaman /cookies — ubah persetujuan tanpa menyapu data. */
export function PengaturanPrivasi() {
  const konsen = useKonsen();

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <p className="font-display text-sm font-bold">Pengaturan persetujuan Anda</p>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Status saat ini:{" "}
        <span className="font-mono font-bold text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]">
          {konsen === "analitik"
            ? "ANALITIK ANONIM"
            : konsen === "esensial"
              ? "ESENSIAL SAJA"
              : "BELUM DITENTUKAN"}
        </span>
        . Perubahan berlaku seketika tanpa reload.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => simpanKonsen("analitik")}
          className="mi-ring inline-flex min-h-11 rounded-xl bg-[var(--gn-amber-500)] px-4 text-xs font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-[var(--gn-amber-400)] active:scale-[0.96]"
        >
          Izinkan analitik anonim
        </button>
        <button
          type="button"
          onClick={() => simpanKonsen("esensial")}
          className="mi-ring inline-flex min-h-11 rounded-xl border border-border bg-secondary px-4 text-xs font-semibold transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-accent active:scale-[0.96]"
        >
          Esensial saja
        </button>
      </div>
    </div>
  );
}
