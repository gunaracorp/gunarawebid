import type { Metadata } from "next";
import { Activity, Gauge, ShieldAlert, Wrench } from "lucide-react";
import { db } from "@/lib/db";
import { ringkasanError } from "@/lib/observabilitas";
import { LABEL_KATEGORI } from "@/lib/kategori-error";
import { GrafikError } from "@/components/gunara/grafik-error";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Observabilitas",
};

/**
 * DASBOR OBSERVABILITAS — mata situs Gunara (Day 08).
 * Error budget, daftar sidang error, seri harian, dan status komponen —
 * semuanya dari database lokal, tanpa layanan pihak ketiga.
 */

function sisaStack(stack: string | null): string {
  if (!stack) return "";
  // Tampilkan 2 baris teratas yang relevan saja — dasbor bukan tempat dump.
  return stack.split("\n").slice(0, 3).join("  ").slice(0, 220);
}

export default async function InternalObservabilitasPage() {
  const r = await ringkasanError();

  let dbSehat = false;
  let dbLatensiMs: number | null = null;
  try {
    const t = Date.now();
    await db.$queryRaw`SELECT 1`;
    dbLatensiMs = Date.now() - t;
    dbSehat = true;
  } catch {
    dbSehat = false;
  }

  const kartu = [
    {
      label: "ERROR 30 HARI",
      nilai: `${r.total30}`,
      ikon: ShieldAlert,
      sub: `Anggaran ${r.anggaran} per jendela 30 hari`,
    },
    {
      label: "BUDGET TERPAKAI",
      nilai: `${r.budgetTerpakaiPersen}%`,
      ikon: Gauge,
      sub: r.budgetTerpakaiPersen >= 100 ? "WAR ROOM — anggaran habis" : "Dalam batas SLO 99,9%",
    },
    {
      label: "SIDANG ERROR AKTIF",
      nilai: `${r.daftar.length}`,
      ikon: Activity,
      sub: "Fingerprint unik — error berulang digabung",
    },
    {
      label: "STATUS DATABASE",
      nilai: dbSehat ? "ONLINE" : "OFFLINE",
      ikon: Wrench,
      sub: dbLatensiMs !== null ? `Latensi ping ${dbLatensiMs} ms` : "Ping gagal",
    },
  ];

  const warnaBudget =
    r.budgetTerpakaiPersen >= 100
      ? "from-[#b45309] to-[#b45309]"
      : r.budgetTerpakaiPersen >= 70
        ? "from-[var(--gn-amber-600)] to-[var(--gn-amber-400)]"
        : "from-[#5c87b8] to-[#5c87b8]";

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
              <Activity className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold">Observabilitas</h1>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#5c87b8]">
                SLO 99,9% · ERROR BUDGET 50/30 HARI · TANPA PIHAK KETIGA
              </p>
            </div>
          </div>
        </div>

        {/* Bar error budget */}
        <div className="mt-7">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#a9bcd6]">
            <span>ERROR BUDGET: {r.total30}/{r.anggaran} (30 HARI)</span>
            <span>{r.budgetTerpakaiPersen}%</span>
          </div>
          <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[#060d1f] border border-[#1b3455]">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${warnaBudget}`}
              style={{ width: `${Math.max(Math.min(r.budgetTerpakaiPersen, 100), 2)}%` }}
              role="progressbar"
              aria-valuenow={r.budgetTerpakaiPersen}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Persentase error budget terpakai"
            />
          </div>
        </div>
      </section>

      {/* Kartu */}
      <section aria-label="Ringkasan observabilitas" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
      <section aria-labelledby="judul-err-grafik" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-err-grafik" className="font-display text-lg font-bold">
          Error 14 Hari Terakhir
        </h2>
        <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          JUMLAH KEJADIAN PER HARI · ZONA ASIA/JAKARTA
        </p>
        <GrafikError data={r.seri14.map((d) => ({ ...d, label: d.hari.slice(8) }))} />
      </section>

      {/* Distribusi kategori (Day 49) — arah perbaikan terbaca, bukan sekadar jumlah */}
      <section aria-labelledby="judul-err-kategori" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-err-kategori" className="font-display text-lg font-bold">
          Distribusi Kategori — 30 Hari
        </h2>
        <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
        ENAM PINTU KEGAGALAN · KLASIFIKASI POLA PESAN · ARUS PERBAIKAN DIBAYAR DULUAN
        </p>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {r.perKategori.map((k) => {
            const maks = Math.max(...r.perKategori.map((x) => x.hitung), 1);
            const persen = Math.round((k.hitung / maks) * 100);
            return (
              <li
                key={k.kategori}
                className="rounded-xl border border-[#12233d] bg-[#060d1f] px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#e6eef8]">
                    {k.kategori}
                    <span className="ml-2 font-normal text-[#a9bcd6]">{LABEL_KATEGORI[k.kategori]}</span>
                  </p>
                  <span className="font-mono text-xs tabular-nums text-[var(--gn-amber-400)]">{k.hitung}</span>
                </div>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#12233d]"
                  role="img"
                  aria-label={`${k.kategori}: ${k.hitung} kejadian`}
                >
                  <div
                    className="h-full rounded-full bg-[var(--gn-amber-500)]"
                    style={{ width: `${Math.max(persen, k.hitung > 0 ? 4 : 0)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Daftar error */}
      <section aria-labelledby="judul-err-daftar" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-err-daftar" className="font-display text-lg font-bold">
          Sidang Error Terbaru
        </h2>
        <ul className="mt-4 space-y-4">
          {r.daftar.map((e) => (
            <li key={e.pesan} className="rounded-xl border border-[#12233d] bg-[#060d1f] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-bold text-[#e6eef8]">{e.pesan.slice(0, 160)}</p>
                <span className="flex items-center gap-1.5">
                  <span className="rounded-full border border-[var(--gn-amber-500)]/40 bg-[var(--gn-amber-500)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gn-amber-300)]">
                    {e.kategori}
                  </span>
                  <span className="rounded-full border border-[#1b3455] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9bcd6]">
                    {e.sumber} · ×{e.hitung}
                  </span>
                </span>
              </div>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-[#5c87b8]">
                {e.url ? `URL: ${e.url} · ` : ""}RILIS: {e.rilis} · TERAKHIR:{" "}
                {e.terakhir.toISOString().slice(0, 16).replace("T", " ")} W
              </p>
              {e.stack ? (
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-[#5c87b8]/80">
                  {sisaStack(e.stack)}
                </pre>
              ) : null}
            </li>
          ))}
          {r.daftar.length === 0 && (
            <li className="rounded-xl border border-[#12233d] bg-[#060d1f] p-6 text-center font-mono text-xs text-[#a9bcd6]">
              NOL ERROR TERCATAT — SISTEM SEHAT. STRUKTUR SEBELUM KARYA.
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}
