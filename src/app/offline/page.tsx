import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff, Home } from "lucide-react";
import { PublicShell } from "@/components/gunara/site-footer";
import { TombolMuatUlang } from "@/components/gunara/tombol-muat-ulang";

export const metadata: Metadata = {
  title: "Mode Offline — Sinyal Hilang, Sistem Tetap Bertengger",
  robots: { index: false, follow: false },
};

/**
 * HALAMAN OFFLINE — fallback service worker (Day 16, PWA Baseline).
 * Bergaya terminal G-DOS: sinyal hilang bukan kekacauan, hanya jeda.
 * Halaman precache di sw.js sehingga selalu tersedia walau nol jaringan.
 */
export default function OfflinePage() {
  return (
    <PublicShell>
      <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 shadow-2xl shadow-black/10">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]">
              <WifiOff className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                G-DOS · MODE OFFLINE
              </p>
              <h1 className="font-display text-xl font-bold">Sinyal hilang — sistem tetap bertengger</h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Koneksi internet tidak tersedia saat ini. Halaman yang pernah Anda buka tetap tersedia
            dari cache perangkat — sementara halaman baru menunggu jaringan kembali.
          </p>

          <pre className="mt-5 overflow-x-auto rounded-xl border border-border bg-[#060d1f] p-4 font-mono text-[11px] leading-relaxed text-[#5c87b8]">
            {"> status: OFFLINE\n> cache: TERSEDIA\n> strategi: network-first, fallback offline\n> tindakan: muat ulang saat sinyal kembali"}
          </pre>

          <div className="mt-6 flex flex-wrap gap-2">
            <TombolMuatUlang />
            <Link
              href="/"
              className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-secondary px-6 text-sm font-semibold transition-colors hover:bg-accent active:bg-accent active:scale-[0.98]"
            >
              <Home className="h-4 w-4" aria-hidden />
              Beranda
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
