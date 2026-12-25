import type { Metadata } from "next";
import { PublicShell } from "@/components/gunara/site-footer";
import { Reveal } from "@/components/gunara/reveal";
import { Uwa7Explorer } from "@/components/gunara/alat/uwa7-explorer";

export const metadata: Metadata = {
  title: "UWA-7 Explorer — Tujuh Lapisan Arsitektur Web",
  description:
    "Jelajahi UWA-7 (Unified Web Architecture): tujuh lapisan dari Alam Fisik sampai Waktu — prinsip, checklist implementasi, dan contoh nyata per lapisan.",
};

/** Halaman UWA-7 Explorer (Day 43). Progres checklist tersimpan di peramban. */
export default function Uwa7Page() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Alat Interaktif · UWA-7
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            <span className="text-gradient-amber">UWA-7</span> Explorer
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Setiap proyek web di ekosistem Gunara dibangun mengikuti tujuh lapisan — dari infrastruktur
            fisik sampai ritme waktu. Jelajahi satu per satu, centang checklist-nya, dan lihat contoh
            nyata dari situs yang sedang Anda buka.
          </p>
        </Reveal>

        <div className="mt-10">
          <Uwa7Explorer />
        </div>
      </section>
    </PublicShell>
  );
}
