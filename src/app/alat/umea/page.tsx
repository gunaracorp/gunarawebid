import type { Metadata } from "next";
import { PublicShell } from "@/components/gunara/site-footer";
import { Reveal } from "@/components/gunara/reveal";
import { KalkulatorUmea } from "@/components/gunara/alat/umea-kalkulator";

export const metadata: Metadata = {
  title: "Kalkulator Tier UMEA — Tahu Posisi Organisasi Anda",
  description:
    "Hitung tier UMEA (Universal Minimum Enterprise Architecture) dari jumlah anggota tim dan pendapatan bulanan — lengkap dengan rekomendasi pack G-DOS dan kesehatan Hukum Minimum Usaha.",
};

/** Halaman Kalkulator Tier UMEA (Day 42). Perhitungan murni di peramban. */
export default function UmeaPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Alat Interaktif · UMEA
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Kalkulator{" "}
            <span className="text-gradient-amber">Tier UMEA</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            UMEA — Universal Minimum Enterprise Architecture — adalah tangga organisasi dari unit
            terkecil yang tetap bisa bertahan hidup sampai organisasi tangguh. Geser dua angka,
            tahu posisi Anda sekarang dan kapan waktunya naik.
          </p>
        </Reveal>

        <div className="mt-10">
          <KalkulatorUmea />
        </div>
      </section>
    </PublicShell>
  );
}
