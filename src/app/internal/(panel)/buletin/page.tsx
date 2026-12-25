import type { Metadata } from "next";
import { Download, Mail } from "lucide-react";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Buletin",
};

/**
 * DASBOR BULETIN INTERNAL — daftar langganan & statistik (Day 25).
 * Praktis untuk operasi kirim manual: lihat siapa aktif, ekspor CSV untuk
 * alamat, dan pantau pertumbuhan dari waktu ke waktu.
 */
export default async function InternalBuletinPage() {
  const [daftar, aktif, berhenti, mingguIni] = await Promise.all([
    db.langgananBuletin.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    db.langgananBuletin.count({ where: { status: "aktif" } }),
    db.langgananBuletin.count({ where: { status: "berhenti" } }),
    db.langgananBuletin.count({
      where: { createdAt: { gte: new Date(Date.now() - 7 * 86_400_000) } },
    }),
  ]);

  const kartu = [
    { label: "LANGGANAN AKTIF", nilai: `${aktif}`, sub: "Siap menerima edisi berikutnya" },
    { label: "BARU MINGGU INI", nilai: `${mingguIni}`, sub: "7 hari terakhir" },
    { label: "BERHENTI", nilai: `${berhenti}`, sub: "Opt-out satu klik — hormati selalu" },
    {
      label: "RASIO SEHAT",
      nilai: aktif + berhenti === 0 ? "—" : `${Math.round((aktif / (aktif + berhenti)) * 100)}%`,
      sub: "Aktif / total pernah daftar",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
              <Mail className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold">Buletin Doktrin</h1>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#5c87b8]">
                MESIN LEADS RAMAH · OPT-OUT SATU KLIK · EXPORT CSV
              </p>
            </div>
          </div>
          <a
            href="/api/internal/buletin/export"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1b3455] px-5 py-3 font-mono text-[11px] font-bold text-[var(--gn-amber-400)] transition-[transform,color,border-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:border-[var(--gn-amber-500)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]"
          >
            <Download className="h-4 w-4" aria-hidden />
            EKSPOR CSV
          </a>
        </div>
      </section>

      {/* Kartu */}
      <section aria-label="Statistik buletin" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[#1b3455] bg-[#0a1628] p-5">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#5c87b8]">{k.label}</p>
            <p className="mt-3 font-display text-3xl font-bold tabular-nums">{k.nilai}</p>
            <p className="mt-1.5 text-xs text-[#a9bcd6]">{k.sub}</p>
          </div>
        ))}
      </section>

      {/* Tabel langganan */}
      <section aria-labelledby="judul-daftar" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-daftar" className="font-display text-lg font-bold">
          50 Langganan Terbaru
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#1b3455]">
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c87b8]">Email</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c87b8]">Nama</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c87b8]">Sumber</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c87b8]">Status</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c87b8]">Terdaftar</th>
              </tr>
            </thead>
            <tbody>
              {daftar.map((l) => (
                <tr key={l.id} className="border-b border-[#12233d] last:border-0">
                  <td className="px-3 py-3 font-mono text-xs text-[#e6eef8]">{l.email}</td>
                  <td className="px-3 py-3 text-xs text-[#a9bcd6]">{l.nama ?? "—"}</td>
                  <td className="px-3 py-3 font-mono text-[10px] uppercase text-[#5c87b8]">{l.sumber}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        l.status === "aktif"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-[#1b3455] text-[#a9bcd6]"
                      }`}
                    >
                      {l.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-mono text-[10px] text-[#5c87b8]">
                    {l.createdAt.toISOString().slice(0, 10)}
                  </td>
                </tr>
              ))}
              {daftar.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center font-mono text-xs text-[#5c87b8]">
                    BELUM ADA LANGGANAN — FORM SUDAH HIDUP DI FOOTER & /BULETIN.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
