import type { Metadata } from "next";
import { PublicShell } from "@/components/gunara/site-footer";
import { Reveal } from "@/components/gunara/reveal";
import { Asesmen } from "@/components/gunara/alat/asesmen";

export const metadata: Metadata = {
  title: "Self-Assessment Maturity Digital — Seberapa Tersistem Anda?",
  description:
    "12 pertanyaan × 4 dimensi (Struktur, Sistem, Identitas, Eksekusi) — ukur level kematangan digital organisasi Anda dan dapatkan rekomendasi tier UMEA + pack G-DOS.",
};

/** Halaman Self-Assessment Maturity Digital (Day 44). Jawaban tetap di peramban. */
export default function AsesmenPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Alat Interaktif · Asesmen
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Self-Assessment{" "}
            <span className="text-gradient-amber">Maturity Digital</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Jawab jujur — hasilnya hanya untuk Anda (tersimpan di peramban, tidak dikirim ke mana
            pun). Dua belas pertanyaan, empat dimensi, satu peta jujur tentang seberapa tersistem
            organisasi Anda hari ini.
          </p>
        </Reveal>

        <div className="mt-10">
          <Asesmen />
        </div>
      </section>
    </PublicShell>
  );
}
