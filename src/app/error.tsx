"use client";

import { useEffect } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";

/**
 * ERROR BOUNDARY PUBLIK — digantikan Next.js ketika render halaman gagal
 * (Day 08). Selain menampilkan pesan bergaya terminal G-DOS, error dilaporkan
 * ke /api/log-error lewat event kustom sehingga masuk dasbor observabilitas.
 */
export default function ErrorBoundaryPublik({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("gn:error", {
        detail: {
          pesan: `[error-boundary] ${error.message || "Render gagal"}`,
          stack: error.stack,
        },
      })
    );
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060d1f] px-4 text-[#e6eef8]">
      <div className="w-full max-w-lg rounded-3xl border border-[#1b3455] bg-[#0a1628] p-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
            <TriangleAlert className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#5c87b8]">G-DOS · GALAT SISTEM</p>
            <h1 className="font-display text-xl font-bold">Ada yang tidak beres</h1>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#a9bcd6]">
          Kesalahan ini sudah tercatat otomatis di pusat kendali dan akan diperiksa. Silakan coba
          lagi — sering kali cukup satu kali muat ulang.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
            DIGEST: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-[var(--gn-amber-400)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Coba Muat Ulang
        </button>
      </div>
    </div>
  );
}
