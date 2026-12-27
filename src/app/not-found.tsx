import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, LifeBuoy, Map } from "lucide-react";
import { PublicShell } from "@/components/gunara/site-footer";
import { Terminal404 } from "@/components/gunara/terminal-404";
import { VERSI } from "@/lib/versi";

/**
 * HALAMAN 404 — Day 49: kegagalan punya tata bahasa.
 * Bukan dinding mati, tapi terminal G-DOS yang memindai alamat yang
 * salah, membandingkannya dengan arsitektur situs, dan menawarkan
 * pintu terdekat. Tanpa JS pun tetap tertata (blok statis terminal).
 */
export const metadata: Metadata = {
  title: "404 — Di Luar Arsitektur Situs",
  description:
    "Alamat tidak ditemukan. Terminal pencari jalan G-DOS menawarkan rute terdekat ke arsitektur situs.",
};

export default function NotFound() {
  return (
    <PublicShell>
      <section className="relative overflow-hidden bg-[var(--gn-abyss)] pb-20 pt-28 text-[#e6eef8] sm:pb-28 sm:pt-36">
        <div className="bg-blueprint bg-blueprint-fade absolute inset-0" aria-hidden />
        <div className="glow-amber absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-80" aria-hidden />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-center font-mono text-[11px] font-bold tracking-[0.24em] text-[var(--gn-amber-300)]">
            404 · HALAMAN TIDAK DITEMUKAN
          </p>
          <h1 className="mt-5 text-center text-4xl font-bold leading-[1.08] sm:text-5xl">
            Alamat ini berada <span className="text-gradient-amber">di luar arsitektur</span> situs.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-[#a9bcd6] sm:text-lg">
            Sistem tidak memberi dinding mati — ia membuka terminal, memindai alamat Anda, dan
            menawarkan pintu terdekat ke arsitektur yang benar.
          </p>

          {/* Terminal pencari jalan — server: blok statis; klien: scan + saran rute */}
          <div className="mt-10">
            <Terminal404 versi={VERSI} />
          </div>

          {/* CTA utama */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="mi-ring inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-7 py-3.5 text-sm font-bold text-[var(--gn-navy-900)] shadow-xl shadow-amber-500/25 transition-transform hover:scale-[1.03] active:scale-[0.96]"
            >
              Kembali ke Beranda
            </Link>
            <Link
              href="/ekosistem"
              className="mi-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-[#254872] bg-[#0a1628]/60 px-7 py-3.5 text-sm font-semibold text-[#e6eef8] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
            >
              <Map className="h-4 w-4" aria-hidden />
              Peta Ekosistem
            </Link>
            <Link
              href="/kontak"
              className="mi-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-[#254872] bg-[#0a1628]/60 px-7 py-3.5 text-sm font-semibold text-[#e6eef8] transition-colors hover:border-[var(--gn-amber-500)] hover:text-[#fbbf24] active:border-[var(--gn-amber-500)] active:text-[#fbbf24]"
            >
              <LifeBuoy className="h-4 w-4" aria-hidden />
              Dukungan
            </Link>
          </div>
          <p className="mt-5 text-center font-mono text-[11px] tracking-[0.16em] text-[#5c87b8]">
            MASIH TERSESAT? /KONTAK MENYALAKAN JALUR DUKUNGAN — DIJAWAB MANUSIA.
          </p>
        </div>

        {/* Pintu cepat — enam rute paling ramai */}
        <div className="relative mx-auto mt-14 max-w-5xl px-4 sm:px-6">
          <h2 className="text-center font-mono text-[11px] font-bold tracking-[0.24em] text-[#5c87b8]">
            PINTU CEPAT — ARSITEKTUR YANG ADA
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/", label: "Beranda", sub: "Gerbang utama situs" },
              { href: "/metodologi", label: "Metodologi", sub: "UMEA™ · G-DOS · UWA-7" },
              { href: "/layanan", label: "Layanan", sub: "Jalur kerja sama" },
              { href: "/alat", label: "Alat", sub: "Instrumen self-serve" },
              { href: "/blog", label: "Journal", sub: "Jurnal arsitek digital" },
              { href: "/kontak", label: "Kontak", sub: "Mulai dari arsitektur" },
            ].map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="mi-ring gn-touch group flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-[#1b3455] bg-[#0a1628]/70 px-5 py-4 transition-colors duration-150 hover:border-[var(--gn-amber-500)] active:border-[var(--gn-amber-500)]"
                >
                  <span>
                    <span className="block font-display text-sm font-bold text-[#e6eef8] group-hover:text-[var(--gn-amber-300)] group-active:text-[var(--gn-amber-300)]">
                      {r.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
                      {r.href} · {r.sub}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#5c87b8] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[var(--gn-amber-400)] group-active:translate-x-1 group-active:text-[var(--gn-amber-400)]"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PublicShell>
  );
}
