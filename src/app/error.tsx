"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, LifeBuoy, RefreshCw, Terminal, TriangleAlert } from "lucide-react";
import {
  formatPesanBoundary,
  kategoriDariPesan,
  LABEL_KATEGORI,
  PESAN_MANUSIAWI,
  type KategoriError,
} from "@/lib/kategori-error";

/**
 * ERROR BOUNDARY PUBLIK — Day 49: kegagalan punya tata bahasa.
 *
 * Ketika render sebuah halaman gagal, pengguna tidak menerima dump
 * stack, melainkan terminal G-DOS yang:
 *   1. Mengklasifikasi error ke kategori tertutup (kategori-error.ts)
 *      dan menerjemahkannya ke pesan manusiawi.
 *   2. Melaporkan kejadian ke /api/log-error via event "gn:error" dengan
 *      kategori tersemat ("[error-boundary] [KATEGORI] pesan") — masuk
 *      dasbor observabilitas, terkategorikan untuk perbaikan.
 *   3. Menawarkan tiga pintu keluar: muat ulang, beranda, dukungan.
 */
export default function ErrorBoundaryPublik({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const kategori: KategoriError = kategoriDariPesan(error.message, error.stack);
  const pesanManusiawi = PESAN_MANUSIAWI[kategori];

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("gn:error", {
        detail: {
          pesan: formatPesanBoundary(error.message || "Render gagal", kategori),
          stack: error.stack,
        },
      })
    );
  }, [error, kategori]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060d1f] px-4 py-16 text-[#e6eef8]">
      <div className="w-full max-w-lg rounded-2xl border border-[#1b3455] bg-[#0a1628] shadow-2xl shadow-black/40">
        {/* Bar judul jendela terminal */}
        <div className="flex items-center justify-between gap-3 border-b border-[#1b3455] px-5 py-3">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5c87b8]">
            <Terminal className="h-3.5 w-3.5" aria-hidden />
            G-DOS · GALAT SISTEM
          </span>
          <span className="flex items-center gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--gn-amber-500)]" />
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
              <TriangleAlert className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#5c87b8]">
                KATEGORI: {kategori} — {LABEL_KATEGORI[kategori]}
              </p>
              <h1 className="font-display text-xl font-bold">Ada yang tidak beres — sudah kami tangani</h1>
            </div>
          </div>

          {/* Pesan manusiawi per kategori — bukan dump stack */}
          <p className="mt-4 text-sm leading-relaxed text-[#a9bcd6]">{pesanManusiawi}</p>

          {/* Log terminal ringkas — dua baris, cukup untuk terasa jujur */}
          <pre
            className="mt-5 overflow-x-auto rounded-xl border border-[#1b3455] bg-[#060d1f] p-4 font-mono text-[11px] leading-relaxed text-[#5c87b8]"
            aria-label="Log terminal galat"
          >
            {`> KATEGORI: ${kategori}\n> LAPORAN OTOMATIS: TERLABUH KE PUSAT KENDALI\n> TINDAKAN: coba muat ulang — atau jalur dukungan`}
          </pre>

          {error.digest ? (
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
              DIGEST: {error.digest} — kutip nomor ini saat menghubungi dukungan.
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={reset}
              className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-[var(--gn-amber-400)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden />
              Coba Muat Ulang
            </button>
            <Link
              href="/"
              className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1b3455] bg-[#060d1f] px-6 text-sm font-semibold text-[#e6eef8] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
            >
              Kembali ke Beranda
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {/* CTA dukungan — kegagalan tidak menggantung pengguna sendirian */}
          <Link
            href="/kontak"
            className="gn-tap mi-ring mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[#1b3455] px-4 py-2.5 text-sm font-semibold text-[#a9bcd6] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden />
            Masih bermasalah? Jalur dukungan — dijawab manusia.
          </Link>
        </div>
      </div>
    </div>
  );
}
