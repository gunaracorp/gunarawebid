import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, ClipboardList, Layers } from "lucide-react";
import { PublicShell } from "@/components/gunara/site-footer";
import { Reveal } from "@/components/gunara/reveal";

export const metadata: Metadata = {
  title: "Alat Interaktif — UMEA, UWA-7, Asesmen",
  description:
    "Tiga alat gratis dari Gunara OS: Kalkulator Tier UMEA, UWA-7 Explorer, dan Self-Assessment Maturity Digital — semuanya jalan di peramban tanpa kirim data.",
};

/**
 * HUB ALAT — pintu masuk tiga instrumen interaktif (Day 42–44).
 * Setiap alat satu fungsi spesifik — prinsip function-first G-DOS.
 */
const ALAT = [
  {
    href: "/alat/umea",
    ikon: Calculator,
    nama: "Kalkulator Tier UMEA",
    tagline: "Tahu posisi organisasi di tangga UMEA-03 → UMEA-21",
    isi: "Geser jumlah anggota & pendapatan — lihat tier, sisa kapasitas sebelum naik, pack G-DOS yang cocok, dan kesehatan Hukum Minimum Usaha.",
  },
  {
    href: "/alat/uwa7",
    ikon: Layers,
    nama: "UWA-7 Explorer",
    tagline: "Tujuh lapisan arsitektur web, satu per satu",
    isi: "Prinsip, checklist implementasi, dan contoh nyata per lapisan — dengan pelacak progres yang tersimpan di peramban Anda.",
  },
  {
    href: "/alat/asesmen",
    ikon: ClipboardList,
    nama: "Self-Assessment Maturity",
    tagline: "12 pertanyaan, 4 dimensi, satu level kematangan",
    isi: "Ukur seberapa tersistem organisasi Anda: Struktur, Sistem, Identitas, Eksekusi — lengkap dengan rekomendasi tier dan pack.",
  },
] as const;

export default function AlatPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Alat Interaktif · Gratis · Tanpa Pendaftaran
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Instrumen dari{" "}
            <span className="text-gradient-amber">Gunara OS</span>, Dibuka untuk Publik
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Tiga alat yang biasa dipakai dalam konsultansi — kini jalan langsung di peramban Anda.
            Tidak ada data yang dikirim ke server; hasil tertulis di perangkat Anda sendiri.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ALAT.map((a) => (
            <Reveal key={a.href}>
              <Link
                href={a.href}
                data-ct="cta_klik"
                data-ctd={`alat-${a.href}`}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5 transition-all hover:-translate-y-1 hover:border-[var(--gn-amber-500)]/50"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]">
                  <a.ikon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 font-display text-lg font-bold">{a.nama}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {a.tagline}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{a.isi}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]">
                  Buka alat
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
