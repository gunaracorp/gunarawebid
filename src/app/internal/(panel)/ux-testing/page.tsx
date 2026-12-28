import type { Metadata } from "next";
import { ClipboardCheck, FlaskConical, ListChecks, ShieldCheck, Users } from "lucide-react";
import {
  BACKLOG_FASE_6,
  KEKUATAN_UX,
  MAKNA_PRIORITAS,
  PESERTA_UX,
  PERSONA_ROADMAP,
  SKENARIO_UX,
  TEMUAN_UX,
  pesertaDariSkenario,
  ringkasanUx,
} from "@/lib/ux-testing";

export const metadata: Metadata = {
  title: "UX Testing Round 1",
};

/**
 * DASBOR UX TESTING — Day 52 (penutup Fase 5 · UX & Pengujian).
 * Kit testing terkunci: 5 peserta, 5 skenario, temuan berprioritas dengan
 * bukti nyata, kekuatan yang dijaga, dan backlog fase berikutnya.
 * Semua data dari lib statis — dasbor hanya membaca, tanpa database.
 */

const WARNA_PRIORITAS: Record<string, string> = {
  P0: "border-red-500/40 bg-red-500/10 text-red-400",
  P1: "border-[var(--gn-amber-500)]/40 bg-[var(--gn-amber-500)]/10 text-[var(--gn-amber-300)]",
  P2: "border-[#1b3455] bg-[#060d1f] text-[#a9bcd6]",
};

function menit(totalDetik: number): string {
  const m = Math.floor(totalDetik / 60);
  const s = totalDetik % 60;
  return s === 0 ? `${m} mnt` : `${m} mnt ${s} dtk`;
}

export default function InternalUxTestingPage() {
  const r = ringkasanUx();

  const kartu = [
    {
      label: "PESERTA REKRUTMEN",
      nilai: `${r.jumlahPeserta}`,
      ikon: Users,
      sub: "3 persona prospek: konsultan · pemilik usaha · pengelola organisasi",
    },
    {
      label: "SKENARIO TUGAS",
      nilai: `${r.jumlahSkenario}`,
      ikon: FlaskConical,
      sub: `Total target ${menit(r.waktuTotalTargetDetik)} dalam moderated think-aloud`,
    },
    {
      label: "TEMUAN ROUND 1",
      nilai: `${r.totalTemuan}`,
      ikon: ClipboardCheck,
      sub: `P1 × ${r.perPrioritas[1].hitung} · P2 × ${r.perPrioritas[2].hitung} — semua bersertifikat bukti`,
    },
    {
      label: "BACKLOG FASE 6",
      nilai: `${r.totalBacklog}`,
      ikon: ListChecks,
      sub: "Setiap temuan dipetakan ke fase berikutnya — tidak ada temuan menggantung",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7 sm:p-9">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1b3455] bg-[#060d1f] text-[var(--gn-amber-400)]">
            <ClipboardCheck className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold">UX Testing Round 1</h1>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#5c87b8]">
              PROTOKOL TERKUNCI · MODERATED THINK-ALOUD · FASE 5 DITUTUP
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#a9bcd6]">
          Kebenaran kegunaan tidak bisa diimbau teori — prototipe diserahkan ke manusia nyata.
          Round 1 dijalankan sebagai walkthrough struktural oleh pakar dalam dengan bukti kode
          untuk setiap temuan; sesi manusia nyata menyusul memakai protokol dan skenario yang sama,
          sehingga hasilnya bisa dibandingkan satu-satu.
        </p>
      </section>

      {/* Kartu ringkasan */}
      <section aria-label="Ringkasan UX testing" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[#1b3455] bg-[#0a1628] p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#5c87b8]">{k.label}</p>
              <k.ikon className="h-4 w-4 text-[var(--gn-amber-400)]" aria-hidden />
            </div>
            <p className="mt-3 font-display text-3xl font-bold tabular-nums">{k.nilai}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#a9bcd6]">{k.sub}</p>
          </div>
        ))}
      </section>

      {/* Peserta */}
      <section aria-labelledby="judul-ux-peserta" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-ux-peserta" className="font-display text-lg font-bold">
          Rencana Rekrutmen — 5 Peserta
        </h2>
        <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          TIGA PERSONA PROSPEK ROADMAP · SATU SESI 30–45 MENIT PER PESERTA
        </p>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {PESERTA_UX.map((p) => (
            <li key={p.id} className="rounded-xl border border-[#12233d] bg-[#060d1f] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#e6eef8]">
                  {p.id} · {p.nama}
                </p>
                <span className="rounded-full border border-[var(--gn-amber-500)]/40 bg-[var(--gn-amber-500)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gn-amber-300)]">
                  {p.persona}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#a9bcd6]">{p.latar}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#a9bcd6]">
                <span className="font-semibold text-[#e6eef8]">Motivasi:</span> {p.motivasi}
              </p>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-[#5c87b8]">
                UKURAN SUKSES: {p.ukuranSukses}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Skenario */}
      <section aria-labelledby="judul-ux-skenario" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-ux-skenario" className="font-display text-lg font-bold">
          Skenario Tugas Terkunci — 5 Tugas
        </h2>
        <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          DIBACAKAN PERSIS SEBAGAIMANA TERTULIS · WAKTU, FRIKSI, DAN KEBINGUNGAN DIREKAM
        </p>
        <ul className="space-y-4">
          {SKENARIO_UX.map((s) => {
            const peserta = pesertaDariSkenario(s);
            const temuan = TEMUAN_UX.filter((t) => t.skenarioId === s.id);
            return (
              <li key={s.id} className="rounded-xl border border-[#12233d] bg-[#060d1f] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#e6eef8]">
                    {s.id} · {s.nama}
                  </p>
                  <span className="flex items-center gap-1.5">
                    {peserta ? (
                      <span className="rounded-full border border-[#1b3455] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9bcd6]">
                        {peserta.id} · {peserta.persona}
                      </span>
                    ) : null}
                    <span className="rounded-full border border-[#1b3455] px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--gn-amber-300)]">
                      TARGET {menit(s.waktuTargetDetik)}
                    </span>
                  </span>
                </div>
                <p className="mt-3 border-l-2 border-[var(--gn-amber-500)]/50 pl-4 text-sm italic leading-relaxed text-[#a9bcd6]">
                  “{s.cerita}”
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
                      KRITERIA SUKSES ({s.kriteriaSukses.length})
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {s.kriteriaSukses.map((k) => (
                        <li key={k} className="text-xs leading-relaxed text-[#a9bcd6]">
                          — {k}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
                      ISYARAT BAHAYA ({s.isyaratBahaya.length})
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {s.isyaratBahaya.map((b) => (
                        <li key={b} className="text-xs leading-relaxed text-[#a9bcd6]">
                          — {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {temuan.length > 0 ? (
                  <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-[var(--gn-amber-300)]">
                    WALKTHROUGH ROUND 1 MENEMUKAN: {temuan.map((t) => `${t.id} (${t.prioritas})`).join(", ")}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Temuan */}
      <section aria-labelledby="judul-ux-temuan" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-ux-temuan" className="font-display text-lg font-bold">
          Temuan Round 1 — Berprioritas
        </h2>
        <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          WALKTHROUGH STRUKTURAL PAKAR DALAM · SETIAP TEMUAN MEMBAWA BUKTI NYATA
        </p>
        <p className="mb-5 text-xs leading-relaxed text-[#a9bcd6]">
          P0 — {MAKNA_PRIORITAS.P0}. P1 — {MAKNA_PRIORITAS.P1}. P2 — {MAKNA_PRIORITAS.P2}.
        </p>
        <ul className="space-y-4">
          {TEMUAN_UX.map((t) => (
            <li key={t.id} className="rounded-xl border border-[#12233d] bg-[#060d1f] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-bold tracking-[0.12em] text-[#e6eef8]">
                  {t.id} · {t.judul}
                </p>
                <span className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${WARNA_PRIORITAS[t.prioritas]}`}
                  >
                    {t.prioritas}
                  </span>
                  <span className="rounded-full border border-[#1b3455] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a9bcd6]">
                    {t.jenis} · {t.skenarioId}
                  </span>
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#a9bcd6]">
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#5c87b8]">
                  BUKTI:
                </span>{" "}
                {t.bukti}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#a9bcd6]">
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#5c87b8]">
                  DAMPAK:
                </span>{" "}
                {t.dampak}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#a9bcd6]">
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#5c87b8]">
                  REKOMENDASI:
                </span>{" "}
                {t.rekomendasi}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-[var(--gn-amber-300)]">
                SASARAN: {t.sasaran}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Backlog fase 6 */}
      <section aria-labelledby="judul-ux-backlog" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-ux-backlog" className="font-display text-lg font-bold">
          Backlog Fase 6 — Mesin Konversi
        </h2>
        <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          SETIAP TEMUAN DIPETAKAN · TIDAK ADA TEMUAN MENGHANGUNG TANPA TUJUAN
        </p>
        <ul className="space-y-3">
          {BACKLOG_FASE_6.map((b) => {
            const temuan = TEMUAN_UX.find((t) => t.id === b.sumberTemuan);
            return (
              <li
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#12233d] bg-[#060d1f] px-5 py-4"
              >
                <div>
                  <p className="font-mono text-xs font-bold text-[#e6eef8]">
                    {b.id} · {b.judul}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#5c87b8]">
                    SUMBER: {temuan ? `${b.sumberTemuan} (${temuan.judul})` : "protokol sesi manusia nyata"} ·{" "}
                    SASARAN: {b.sasaran}
                  </p>
                </div>
                <span className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${WARNA_PRIORITAS[b.prioritas]}`}
                  >
                    {b.prioritas}
                  </span>
                  <span className="rounded-full border border-[var(--gn-amber-500)]/40 bg-[var(--gn-amber-500)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gn-amber-300)]">
                    {b.status}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Kekuatan yang dijaga */}
      <section aria-labelledby="judul-ux-kekuatan" className="rounded-3xl border border-[#1b3455] bg-[#0a1628] p-7">
        <h2 id="judul-ux-kekuatan" className="font-display text-lg font-bold">
          Kekuatan yang Wajib Dijaga
        </h2>
        <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
          SUDAH BENAR · JANGAN DIRUSAK SAAT ITERASI FASE 6
        </p>
        <ul className="grid gap-3 md:grid-cols-2">
          {KEKUATAN_UX.map((k) => (
            <li key={k.judul} className="rounded-xl border border-[#12233d] bg-[#060d1f] p-4">
              <p className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-[#e6eef8]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gn-amber-400)]" aria-hidden />
                {k.judul}
              </p>
              <p className="mt-2 pl-6 font-mono text-[10px] leading-relaxed text-[#5c87b8]">{k.bukti}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
