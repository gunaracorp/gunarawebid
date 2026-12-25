"use client";

import { RefreshCw } from "lucide-react";

/** Tombol coba lagi untuk halaman offline — satu tugas, tanpa state. */
export function TombolMuatUlang() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-[var(--gn-amber-400)] active:scale-[0.95]"
    >
      <RefreshCw className="h-4 w-4" aria-hidden />
      Coba Lagi
    </button>
  );
}
