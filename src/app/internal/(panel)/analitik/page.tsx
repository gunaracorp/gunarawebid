import type { Metadata } from "next";
import { Activity, BarChart3, Eye, MousePointerClick, Users } from "lucide-react";
import { db } from "@/lib/db";
import { hariIni, KATALOG_EVENT, rentangHari } from "@/lib/analitik";
import { GrafikAnalitik } from "@/components/gunara/grafik-analitik";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Analitik",
};

/**
 * DASBOR ANALITIK INTERNAL — saraf pengukuran Gunara (Day 05).
 * Semua agregasi dihitung dari SQLite lokal: tanpa cookie, tanpa pihak ketiga,
 * angka tetap lengkap — pageview, kunjungan unik, perangkat, referrer, event.
 */

async function muatAnalitik() {
  const hari14 = rentangHari(14);
  const hariAwal = hari14[0];
  const hari0 = hariIni();

  const [totalPv, pv14, unikHariIni, unik14, perangkat, referrer, topPath, event14, pvPerHari, unikPerHari] =
    await Promise.all([
      db.analitikPageView.aggregate({ _sum: { count: true } }),
      db.analitikPageView.aggregate({ _sum: { count: true }, where: { day: { gte: hariAwal } } }),
      db.analitikKunjungan.count({ where: { day: hari0 } }),
      db.analitikKunjungan.count({ where: { day: { gte: hariAwal } } }),
      db.analitikPageView.groupBy({
        by: ["device"],
        _sum: { count: true },
        where: { day: { gte: hariAwal } },
        orderBy: { _sum: { count: "desc" } },
      }),
      db.analitikPageView.groupBy({
        by: ["referrer"],
        _sum: { count: true },
        where: { day: { gte: hariAwal } },
        orderBy: { _sum: { count: "desc" } },
        take: 8,
      }),
      db.analitikPageView.groupBy({
        by: ["path"],
        _sum: { count: true },
        where: { day: { gte: hariAwal } },
        orderBy: { _sum: { count: "desc" } },
        take: 10,
      }),
      db.analitikEvent.groupBy({
        by: ["name"],
        _sum: { count: true },
        where: { day: { gte: hariAwal } },
        orderBy: { _sum: { count: "desc" } },
      }),
      db.analitikPageView.groupBy({
        by: ["day"],
        _sum: { count: true },
        where: { day: { gte: hariAwal } },
        orderBy: { day: "asc" },
      }),
      db.analitikKunjungan.groupBy({
        by: ["day"],
        _count: { _all: true },
        where: { day: { gte: hariAwal } },
        orderBy: { day: "asc" },
      }),
    ]);

  const petaPv = new Map(pvPerHari.map((r) => [r.day, r._sum.count ?? 0]));
  const petaUnik = new Map(unikPerHari.map((r) => [r.day, r._count._all]));
  const seri = hari14.map((d) => ({
    hari: d,
    label: d.slice(8),
    pageview: petaPv.get(d) ?? 0,
    unik: petaUnik.get(d) ?? 0,
  }));

  return {
    totalPv: totalPv._sum.count ?? 0,
    pv14: pv14._sum.count ?? 0,
    unikHariIni,
    unik14,
    perangkat,
    referrer,
    topPath,
    event14,
    seri,
  };
}

function angka(n: number): string {
  return new Intl.NumberFormat("id-ID").format(n);
}

export default async function InternalAnalitikPage() {
  const a = await muatAnalitik();
  const rataUnik = Math.round(a.unik14 / 14);

  const kartu = [
    { label: "PAGEVIEW 14 HARI", nilai: angka(a.pv14), ikon: Eye, sub: `Total sepanjang waktu: ${angka(a.totalPv)}` },
    { label: "UNIK HARI INI", nilai: angka(a.unikHariIni), ikon: Users, sub: `Rata-rata harian 14 hari: ${angka(rataUnik)}` },
    { label: "KUNJUNGAN UNIK 14 HARI", nilai: angka(a.unik14), ikon: Activity, sub: "Hash garam harian — tanpa cookie" },
    {
      label: "EVENT 14 HARI",
      nilai: angka(a.event14.reduce((n, e) => n + (e._sum.count ?? 0), 0)),
      ikon: MousePointerClick,
      sub: `${a.event14.length} jenis event aktif dari 12`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
              <BarChart3 className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold">Analitik Situs</h1>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#5c87b8]">
                PRIVASI-FIRST · TANPA COOKIE · 12 EVENT TERUKUR · GARAM HARIAN
              </p>
            </div>
          </div>
          <a
            href="/api/internal/analitik/export?jenis=pageview"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1b3455] px-5 py-3 font-mono text-[11px] font-bold text-[var(--gn-amber-400)] transition-[transform,color,border-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:border-[var(--gn-amber-500)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]"
          >
            EKSPOR CSV
          </a>
        </div>
      </section>

      {/* Kartu statistik */}
      <section aria-label="Ringkasan statistik" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[#1b3455] bg-[#0a1628] p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#5c87b8]">{k.label}</p>
              <k.ikon className="h-4 w-4 text-[var(--gn-amber-400)]" aria-hidden />
            </div>
            <p className="mt-3 font-display text-3xl font-bold tabular-nums">{k.nilai}</p>
            <p className="mt-1.5 text-xs text-[#a9bcd6]">{k.sub}</p>
          </div>
        ))}
      </section>

      {/* Grafik 14 hari */}
      <section aria-labelledby="judul-grafik" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-grafik" className="font-display text-lg font-bold">
          14 Hari Terakhir
        </h2>
        <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          PAGEVIEW (AMBER) VS KUNJUNGAN UNIK (NAVY) · ZONA ASIA/JAKARTA
        </p>
        <GrafikAnalitik data={a.seri} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top halaman */}
        <section aria-labelledby="judul-halaman" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
          <h2 id="judul-halaman" className="font-display text-lg font-bold">
            10 Halaman Teratas
          </h2>
          <ul className="mt-4 space-y-2.5">
            {a.topPath.map((r) => (
              <li key={r.path} className="flex items-center justify-between gap-4 border-b border-[#12233d] pb-2.5 last:border-0">
                <span className="truncate font-mono text-xs text-[#e6eef8]">{r.path}</span>
                <span className="font-mono text-xs font-bold tabular-nums text-[var(--gn-amber-400)]">
                  {angka(r._sum.count ?? 0)}
                </span>
              </li>
            ))}
            {a.topPath.length === 0 && (
              <li className="text-xs text-[#5c87b8]">Belum ada pageview tercatat.</li>
            )}
          </ul>
        </section>

        {/* Event */}
        <section aria-labelledby="judul-event" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
          <h2 id="judul-event" className="font-display text-lg font-bold">
            Event Konversi
          </h2>
          <ul className="mt-4 space-y-2.5">
            {a.event14.map((r) => {
              const def = KATALOG_EVENT[r.name];
              return (
                <li key={r.name} className="flex items-center justify-between gap-4 border-b border-[#12233d] pb-2.5 last:border-0">
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-[#e6eef8]">
                      {def?.label ?? r.name}
                    </span>
                    <span className="block truncate font-mono text-[10px] text-[#5c87b8]">
                      {def?.deskripsi ?? "Event katalog."}
                    </span>
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-[var(--gn-amber-400)]">
                    {angka(r._sum.count ?? 0)}
                  </span>
                </li>
              );
            })}
            {a.event14.length === 0 && (
              <li className="text-xs text-[#5c87b8]">Belum ada event tercatat.</li>
            )}
          </ul>
        </section>

        {/* Referrer */}
        <section aria-labelledby="judul-ref" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
          <h2 id="judul-ref" className="font-display text-lg font-bold">
            Sumber Kunjungan
          </h2>
          <ul className="mt-4 space-y-2.5">
            {a.referrer.map((r) => (
              <li key={r.referrer} className="flex items-center justify-between gap-4 border-b border-[#12233d] pb-2.5 last:border-0">
                <span className="truncate font-mono text-xs text-[#e6eef8]">{r.referrer}</span>
                <span className="font-mono text-xs font-bold tabular-nums text-[var(--gn-amber-400)]">
                  {angka(r._sum.count ?? 0)}
                </span>
              </li>
            ))}
            {a.referrer.length === 0 && (
              <li className="text-xs text-[#5c87b8]">Belum ada data referrer.</li>
            )}
          </ul>
        </section>

        {/* Perangkat */}
        <section aria-labelledby="judul-device" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
          <h2 id="judul-device" className="font-display text-lg font-bold">
            Perangkat
          </h2>
          <ul className="mt-4 space-y-2.5">
            {a.perangkat.map((r) => {
              const total = a.perangkat.reduce((n, x) => n + (x._sum.count ?? 0), 0) || 1;
              const persen = Math.round(((r._sum.count ?? 0) / total) * 100);
              return (
                <li key={r.device}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase text-[#e6eef8]">{r.device}</span>
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--gn-amber-400)]">
                      {angka(r._sum.count ?? 0)} · {persen}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#060d1f]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--gn-amber-600)] to-[var(--gn-amber-400)]"
                      style={{ width: `${Math.max(persen, 2)}%` }}
                    />
                  </div>
                </li>
              );
            })}
            {a.perangkat.length === 0 && (
              <li className="text-xs text-[#5c87b8]">Belum ada data perangkat.</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
