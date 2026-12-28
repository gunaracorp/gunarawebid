"use client";

/**
 * KALKULATOR TIER UMEA — Day 42 (Roadmap 99 Hari, Fase 5).
 * Menjawab satu pertanyaan pendiri: "organisasi saya sekarang berada di
 * tangga mana, dan kapan naik?" Perhitungan murni di peramban — tanpa kirim
 * data, tanpa email gate. Logika mengikuti doktrin UMEA (Universal Minimum
 * Enterprise Architecture) + pemetaan pack G-DOS.
 */
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, Coins, Users } from "lucide-react";
import { lacak } from "@/components/gunara/analitik-pelacak";
import { cn } from "@/lib/utils";

const TANGGA_UMEA = [
  {
    tier: "UMEA-03",
    nama: "Sel Survival",
    analogi: "Gerobak makanan",
    min: 1,
    maks: 3,
    pack: "D-10 — Minimum Launch Pack",
    fokus: "Satu fungsi menghasilkan uang; biaya serendah mungkin; survival dulu, struktur belakangan.",
  },
  {
    tier: "UMEA-05",
    nama: "Sel Peluncuran",
    analogi: "Warung keluarga",
    min: 4,
    maks: 5,
    pack: "D-21 — Professional Foundation",
    fokus: "Pembagian peran pertama; satu sistem pencatatan; margin jelas per produk.",
  },
  {
    tier: "UMEA-07",
    nama: "Organisasi Inti",
    analogi: "Bengkel hidup",
    min: 6,
    maks: 7,
    pack: "D-39 — International Scale",
    fokus: "Inti tim lengkap (produksi-pemasaran-admin); SOP sederhana mulai ditulis.",
  },
  {
    tier: "UMEA-10",
    nama: "Organisasi Operasional",
    analogi: "Kapal kerja",
    min: 8,
    maks: 10,
    pack: "D-39 — International Scale",
    fokus: "Struktur posisi resmi; rapat ritmis; anggaran per divisi; KPI pertama.",
  },
  {
    tier: "UMEA-15",
    nama: "Organisasi Skala",
    analogi: "Armada niaga",
    min: 11,
    maks: 15,
    pack: "D-75 — Enterprise Architecture",
    fokus: "Manajer lapis pertama; sistem menduplikasi kemampuan pendiri; ekspansi terkendali.",
  },
  {
    tier: "UMEA-21",
    nama: "Organisasi Tangguh",
    analogi: "Resilient enterprise",
    min: 16,
    maks: 21,
    pack: "D-165 — Institutional Architecture",
    fokus: "165 dokumen arsitektur kelembagaan; organisasi hidup tanpa satu orang; legacy terkunci.",
  },
];

function formatRupiah(n: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

export function KalkulatorUmea() {
  const [orang, setOrang] = useState(5);
  const [pendapatan, setPendapatan] = useState(25_000_000);

  const hasil = useMemo(() => {
    const tier = TANGGA_UMEA.find((t) => orang >= t.min && orang <= t.maks) ?? TANGGA_UMEA[TANGGA_UMEA.length - 1];
    const idx = TANGGA_UMEA.indexOf(tier);
    const berikut = TANGGA_UMEA[Math.min(idx + 1, TANGGA_UMEA.length - 1)];
    const sisaKapasitas = Math.max(0, tier.maks - orang + 1);
    const perOrang = orang > 0 ? Math.round(pendapatan / orang) : 0;
    // Ambang HMU (Hukum Minimum Usaha): standar hidup layak per anggota — 4,9 juta/bln (regional).
    const HMU = 4_900_000;
    const layakHmu = perOrang >= HMU;
    return { tier, idx, berikut, sisaKapasitas, perOrang, layakHmu, HMU };
  }, [orang, pendapatan]);

  const { tier, berikut, sisaKapasitas, perOrang, layakHmu, HMU } = hasil;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Panel input */}
      <div className="rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          INPUT — geser, lihat hasil seketika
        </p>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <label htmlFor="umea-orang" className="text-sm font-semibold">
              Jumlah anggota tim
            </label>
            <span
              key={orang}
              className="animate-in zoom-in-50 fade-in inline-flex rounded-lg border border-border bg-secondary px-3 py-1 font-mono text-sm font-bold text-[var(--gn-amber-700)] duration-150 dark:text-[var(--gn-amber-400)]"
            >
              {orang} orang
            </span>
          </div>
          <input
            id="umea-orang"
            type="range"
            min={1}
            max={21}
            step={1}
            value={orang}
            onChange={(e) => setOrang(Number(e.target.value))}
            className="mi-ring mt-3 w-full cursor-grab accent-[var(--gn-amber-500)] active:cursor-grabbing"
            aria-describedby="umea-orang-hint"
          />
          <p id="umea-orang-hint" className="mt-1.5 text-xs text-muted-foreground">
            1 – 21 anggota (cakupan tangga UMEA)
          </p>
        </div>

        <div className="mt-7">
          <div className="flex items-center justify-between">
            <label htmlFor="umea-omzet" className="text-sm font-semibold">
              Pendapatan bulanan
            </label>
            <span
              key={pendapatan}
              className="animate-in zoom-in-50 fade-in inline-flex rounded-lg border border-border bg-secondary px-3 py-1 font-mono text-sm font-bold text-[var(--gn-amber-700)] duration-150 dark:text-[var(--gn-amber-400)]"
            >
              {formatRupiah(pendapatan)}
            </span>
          </div>
          <input
            id="umea-omzet"
            type="range"
            min={0}
            max={500_000_000}
            step={5_000_000}
            value={pendapatan}
            onChange={(e) => setPendapatan(Number(e.target.value))}
            className="mi-ring mt-3 w-full cursor-grab accent-[var(--gn-amber-500)] active:cursor-grabbing"
            aria-describedby="umea-omzet-hint"
          />
          <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
            <span>Rp 0</span>
            <span>Rp 500 juta</span>
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-border bg-secondary/40 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Coins className="h-4 w-4 text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]" aria-hidden />
            Kesehatan HMU — Hukum Minimum Usaha
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Pendapatan per anggota:{" "}
            <span className="font-mono font-bold text-foreground">{formatRupiah(perOrang)}</span> / bulan ·
            ambang layak {formatRupiah(HMU)}.{" "}
            {layakHmu ? (
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Layak — di atas ambang minimum.
              </span>
            ) : (
              <span className="font-semibold text-red-600 dark:text-red-400">
                Di bawah ambang — merapatkan skala atau menaikkan nilai.
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Panel hasil */}
      <div className="space-y-5">
        {/* Kartu tier */}
        <div
          className="rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5"
          /* Day 50: tier berganti live saat input berubah — panel diumumkan
             pembaca layar (aria-live polite + atomic: satu kesatuan hasil). */
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            POSISI ANDA DI TANGGA UMEA
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-display text-3xl font-bold text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]">
                {tier.tier}
              </p>
              <p className="mt-1 font-display text-lg font-semibold">{tier.nama}</p>
            </div>
            <p className="rounded-full border border-border bg-secondary px-4 py-1.5 font-mono text-xs text-muted-foreground">
              “{tier.analogi}”
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tier.fokus}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                <Users className="h-3.5 w-3.5" aria-hidden /> KAPASITAS TIER
              </p>
              <p className="mt-1.5 text-sm font-bold">
                Sisa {sisaKapasitas} kursi{" "}
                <span className="font-normal text-muted-foreground">sebelum naik tier</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" aria-hidden /> REKOMENDASI PACK G-DOS
              </p>
              <p className="mt-1.5 text-sm font-bold">{tier.pack}</p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Berikutnya:{" "}
            <span className="font-semibold text-foreground">
              {berikut.tier} — {berikut.nama}
            </span>{" "}
            mulai anggota ke-{berikut.min}. Struktur disiapkan sebelum orang datang — struktur sebelum karya.
          </p>
        </div>

        {/* Tangga visual */}
        <div className="rounded-3xl border border-border bg-card p-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            TANGGA LENGKAP — 6 TIER
          </p>
          <ol className="mt-4 space-y-2">
            {TANGGA_UMEA.map((t) => {
              const aktif = t.tier === tier.tier;
              return (
                <li
                  key={t.tier}
                  className={cn(
                    "mi-lift flex items-center gap-3 rounded-xl border p-3",
                    aktif
                      ? "border-[var(--gn-amber-500)]/60 bg-[color-mix(in_srgb,var(--gn-amber-500)_10%,transparent)]"
                      : "border-border bg-secondary/30 hover:border-[var(--gn-amber-500)]/40"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-14 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold",
                      aktif
                        ? "bg-[var(--gn-amber-500)] text-[#0A1628]"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {t.tier.replace("UMEA-", "")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{t.nama}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t.min}–{t.maks} anggota · “{t.analogi}”
                    </span>
                  </span>
                  {aktif ? (
                    <span className="rounded-full bg-[var(--gn-amber-500)] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#0A1628]">
                      ANDA DI SINI
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Ingin dituntun menyusun struktur sesuai tier?{" "}
          <Link
            href="/kontak"
            onClick={() => lacak("cta_klik", "umea-kalkulator-konsultasi")}
            className="inline-flex items-center gap-1 font-semibold text-[var(--gn-amber-700)] underline-offset-2 hover:underline active:underline dark:text-[var(--gn-amber-400)]"
          >
            Masuk lewat kanal konsultasi <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </div>
  );
}
