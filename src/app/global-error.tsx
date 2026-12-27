"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RefreshCw, Terminal } from "lucide-react";
import {
  formatPesanBoundary,
  kategoriDariPesan,
  LABEL_KATEGORI,
  PESAN_MANUSIAWI,
} from "@/lib/kategori-error";
import "./globals.css";

/**
 * GLOBAL-ERROR BOUNDARY — Day 49: lapisan terakhir yang menangkap
 * kegagalan di ROOT LAYOUT sendiri (header/footer/global provider gagal),
 * di luar jangkauan error.tsx. Wajib merender <html> & <body> sendiri
 * dan mengimpor globals.css — karena root layout digantikan penuh.
 *
 * Sama dengan error.tsx: klasifikasi kategori → pesan manusiawi →
 * laporan berlabuh (gn:error → /api/log-error) → tiga pintu keluar.
 */
export default function GlobalErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const kategori = kategoriDariPesan(error.message, error.stack);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("gn:error", {
        detail: {
          pesan: formatPesanBoundary(error.message || "Kerangka halaman gagal", kategori),
          stack: error.stack,
        },
      })
    );
  }, [error, kategori]);

  return (
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-[#060d1f] px-4 py-16 text-[#e6eef8]">
        <div className="w-full max-w-lg rounded-2xl border border-[#1b3455] bg-[#0a1628] shadow-2xl shadow-black/40">
          {/* Bar judul jendela terminal */}
          <div className="flex items-center justify-between gap-3 border-b border-[#1b3455] px-5 py-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5c87b8]">
              <Terminal className="h-3.5 w-3.5" aria-hidden />
              G-DOS · KEGAGALAN KERANGKA
            </span>
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--gn-amber-500)]" />
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#5c87b8]">
              KATEGORI: {kategori} — {LABEL_KATEGORI[kategori]}
            </p>
            <h1 className="mt-2 font-display text-xl font-bold">
              Kerangka halaman butuh disusun ulang
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#a9bcd6]">{PESAN_MANUSIAWI[kategori]}</p>

            <pre
              className="mt-5 overflow-x-auto rounded-xl border border-[#1b3455] bg-[#060d1f] p-4 font-mono text-[11px] leading-relaxed text-[#5c87b8]"
              aria-label="Log terminal kerangka"
            >
              {`> LAPIS: ROOT LAYOUT (global boundary)\n> LAPORAN OTOMATIS: TERLABUH KE PUSAT KENDALI\n> TINDAKAN: muat ulang penuh — sistem menyusun ulang dari dasar`}
            </pre>

            {error.digest ? (
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
                DIGEST: {error.digest}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={reset}
                className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-[var(--gn-amber-400)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden />
                Muat Ulang Penuh
              </button>
              <Link
                href="/"
                className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1b3455] bg-[#060d1f] px-6 text-sm font-semibold text-[#e6eef8] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
              >
                Ke Gerbang Utama
              </Link>
            </div>

            <Link
              href="/kontak"
              className="gn-tap mi-ring mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[#1b3455] px-4 py-2.5 text-sm font-semibold text-[#a9bcd6] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
            >
              Jalur dukungan — dijawab manusia.
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
