"use client";

/**
 * SELF-ASSESSMENT MATURITY DIGITAL — Day 44 (Roadmap 99 Hari, Fase 5).
 * 12 pertanyaan × 4 dimensi (Struktur, Sistem, Identitas, Eksekusi).
 * Skala 0–4 per jawaban; hasil: level kematangan + skor per dimensi +
 * rekomendasi tier UMEA & pack G-DOS. Riwayat terakhir tersimpan di localStorage.
 */
import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, RotateCcw, Sparkles } from "lucide-react";
import { lacak } from "@/components/gunara/analitik-pelacak";
import { cn } from "@/lib/utils";

const DIMENSI = [
  {
    id: "struktur",
    nama: "Struktur",
    deskripsi: "Kerangka organisasi & pembagian peran",
    pertanyaan: [
      "Apakah setiap orang di tim tahu persis tugas dan batas wewenangnya?",
      "Apakah struktur tim sudah masuk tangga UMEA (03–21) yang disengaja?",
      "Apakah keputusan besar punya satu titik pemilik, bukan komite kabur?",
    ],
  },
  {
    id: "sistem",
    nama: "Sistem",
    deskripsi: "Proses yang berulang tanpa improvisasi",
    pertanyaan: [
      "Apakah proses rutin (penjualan, produksi, laporan) sudah tertulis sebagai SOP?",
      "Apakah data penting (pelanggan, keuangan) tersimpan di satu sistem, bukan chat pribadi?",
      "Apakah backup & pemulihan data sudah pernah diuji sekali pun?",
    ],
  },
  {
    id: "identitas",
    nama: "Identitas",
    deskripsi: "Wajah merek yang konsisten & terukur",
    pertanyaan: [
      "Apakah logo, warna, dan tipografi terkunci dalam satu guideline?",
      "Apakah situs/kanal digital memakai palet yang tersertifikasi kontras & aksesibel?",
      "Apakah setiap kanal (situs, sosial, email) terlihat seperti satu entitas yang sama?",
    ],
  },
  {
    id: "eksekusi",
    nama: "Eksekusi",
    deskripsi: "Ritme kerja yang bisa diandalkan",
    pertanyaan: [
      "Apakah ada roadmap tertulis dengan tenggat yang benar-benar diikuti?",
      "Apakah setiap pekan punya ritme rapat & laporan yang sama waktunya?",
      "Apakah kegagalan dibedah jadi pelajaran tertulis (post-mortem), bukan dibungkam?",
    ],
  },
] as const;

const SKALA = ["Tidak", "Sebagian kecil", "Sebagian", "Sering", "Konsisten"] as const;

const LEVEL = [
  { min: 0, nama: "Ad Hoc", catatan: "Kerja jalan tanpa kerangka — semua bergantung improvisasi." },
  { min: 12, nama: "Selamat", catatan: "Dikit kikuk: urusan bisa lari, tapi rapuh saat menghadapi gangguan." },
  { min: 20, nama: "Terstruktur", catatan: "Struktur mulai bekerja — tangga UMEA sudah relevan untuk naik." },
  { min: 30, nama: "Tersistem", catatan: "Sistem menduplikasi kemampuan — skala tinggal soal ritme." },
  { min: 40, nama: "Tangguh", catatan: "Organisasi hidup di luar kepala satu orang — legacy siap ditulis." },
  { min: 48, nama: "Institusional", catatan: "Peradaban organisasi: arsitektur kelembagaan penuh 165 dokumen." },
] as const;

function levelUntuk(skor: number) {
  let hasil = LEVEL[0];
  for (const l of LEVEL) if (skor >= l.min) hasil = l;
  return hasil;
}

const KUNCI_RIWAYAT = "gn_asesmen_terakhir";

// Riwayat skor via toko eksternal — tanpa setState dalam effect (lint bersih).
const bacaRiwayat = (): number | null => {
  const t = localStorage.getItem(KUNCI_RIWAYAT);
  return t ? Number(t) : null;
};
const bacaRiwayatServer = (): number | null => null;
function langgananRiwayat(onChange: () => void) {
  window.addEventListener("gn:asesmen", onChange);
  return () => window.removeEventListener("gn:asesmen", onChange);
}

export function Asesmen() {
  const [jawaban, setJawaban] = useState<Record<string, number>>({});
  const [selesai, setSelesai] = useState(false);
  const riwayat = useSyncExternalStore(langgananRiwayat, bacaRiwayat, bacaRiwayatServer);

  const total = DIMENSI.length * DIMENSI[0].pertanyaan.length * 4; // 48
  const terjawab = Object.keys(jawaban).length;
  const semuaTerjawab = terjawab === 12;

  const skor = useMemo(() => Object.values(jawaban).reduce((a, b) => a + b, 0), [jawaban]);
  const skorDimensi = useMemo(
    () =>
      DIMENSI.map((d) => ({
        nama: d.nama,
        nilai: d.pertanyaan.reduce((a, _, i) => a + (jawaban[`${d.id}:${i}`] ?? 0), 0),
        maks: d.pertanyaan.length * 4,
      })),
    [jawaban]
  );

  const lv = levelUntuk(skor);
  const tierRekomendasi =
    skor < 12 ? "UMEA-03 — Sel Survival" : skor < 20 ? "UMEA-05 — Sel Peluncuran" : skor < 30 ? "UMEA-07/10 — Organisasi Inti/Operasional" : skor < 40 ? "UMEA-15 — Organisasi Skala" : "UMEA-21 — Organisasi Tangguh";
  const packRekomendasi =
    skor < 12 ? "D-10 — Minimum Launch Pack" : skor < 30 ? "D-21/D-39 — Professional Foundation" : skor < 40 ? "D-75 — Enterprise Architecture" : "D-165 — Institutional Architecture";

  function jawab(kunci: string, nilai: number) {
    setJawaban((lama) => ({ ...lama, [kunci]: nilai }));
  }

  function submit() {
    if (!semuaTerjawab) return;
    localStorage.setItem(KUNCI_RIWAYAT, String(skor));
    window.dispatchEvent(new Event("gn:asesmen"));
    setSelesai(true);
    lacak("asesmen_selesai", `${skor}/${total}`); // analitik: asesmen tuntas
  }

  function ulang() {
    setJawaban({});
    setSelesai(false);
  }

  return (
    <div className="space-y-8">
      {riwayat !== null && !selesai ? (
        <p className="rounded-2xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
          Hasil sebelumnya:{" "}
          <span className="font-mono font-bold text-foreground">
            {riwayat}/{total} — {levelUntuk(riwayat).nama}
          </span>
          . Jawab ulang untuk menyegarkan.
        </p>
      ) : null}

      {!selesai ? (
        <>
          {/* Pertanyaan per dimensi */}
          {DIMENSI.map((d) => (
            <fieldset key={d.id} className="rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5">
              <legend className="px-1">
                <span className="font-display text-lg font-bold">{d.nama}</span>
                <span className="ml-2 text-xs text-muted-foreground">{d.deskripsi}</span>
              </legend>
              <div className="mt-4 space-y-6">
                {d.pertanyaan.map((q, i) => {
                  const kunci = `${d.id}:${i}`;
                  return (
                    <div key={kunci}>
                      <p className="text-sm font-medium leading-relaxed">
                        {i + 1}. {q}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label={q}>
                        {SKALA.map((label, nilai) => {
                          const dipilih = jawaban[kunci] === nilai;
                          return (
                            <button
                              key={label}
                              type="button"
                              role="radio"
                              aria-checked={dipilih}
                              onClick={() => jawab(kunci, nilai)}
                              className={cn(
                                // Day 45 mikro-interaksi: skala jawab memantul (spring)
                                "mi-ring min-h-11 rounded-full border px-4 text-xs font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.06] active:scale-[0.92]",
                                dipilih
                                  ? "border-[var(--gn-amber-500)] bg-[var(--gn-amber-500)] text-[#0A1628]"
                                  : "border-border bg-secondary/40 text-muted-foreground hover:border-[var(--gn-amber-500)]/50 hover:text-foreground"
                              )}
                            >
                              {label}
                              <span className="ml-1 font-mono opacity-70">{nilai}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}

          {/* Aksi */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-muted-foreground">
              TERJAWAB: {terjawab}/12 · SKOR SEMENTARA: {skor}/{total}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={ulang}
                className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-secondary px-5 text-sm font-semibold transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-accent active:scale-[0.95]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Ulang dari awal
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={!semuaTerjawab}
                className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-[var(--gn-amber-400)] active:scale-[0.95] disabled:pointer-events-none disabled:opacity-50"
              >
                <ClipboardList className="h-4 w-4" aria-hidden />
                Lihat Hasil
              </button>
            </div>
          </div>
        </>
      ) : (
        /* Hasil */
        <div
          className="space-y-6"
          /* Day 50: munculnya hasil diumumkan pembaca layar — konten baru
             yang ditambahkan tanpa perpindahan fokus perlu aria-live. */
          aria-live="polite"
        >
          <div className="rounded-3xl border border-[var(--gn-amber-500)]/50 bg-[color-mix(in_srgb,var(--gn-amber-500)_8%,transparent)] p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              LEVEL KEMATANGAN DIGITAL ANDA
            </p>
            <p className="mt-3 font-display text-5xl font-bold text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]">
              {lv.nama}
            </p>
            <p className="mt-2 font-mono text-sm text-muted-foreground">
              SKOR {skor}/{total}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{lv.catatan}</p>

            {riwayat !== null && riwayat !== skor ? (
              <p className="mt-3 text-xs font-semibold text-foreground">
                Perbandingan dengan jawaban terakhir: {riwayat} → {skor} ({skor > riwayat ? "naik" : skor < riwayat ? "turun" : "stabil"})
              </p>
            ) : null}
          </div>

          {/* Skor per dimensi */}
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              SKOR PER DIMENSI
            </p>
            <ul className="mt-4 space-y-4">
              {skorDimensi.map((d) => {
                const persenD = Math.round((d.nilai / d.maks) * 100);
                return (
                  <li key={d.nama}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">{d.nama}</span>
                      <span className="font-mono text-muted-foreground">
                        {d.nilai}/{d.maks} · {persenD}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--gn-amber-600)] to-[var(--gn-amber-400)] transition-[width] duration-300 ease-[var(--ease-out-soft)]"
                        style={{ width: `${Math.max(persenD, 2)}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Rekomendasi */}
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <Sparkles className="h-4 w-4 text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]" aria-hidden />
              REKOMENDASI TANGGA
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <p className="text-xs text-muted-foreground">Tier UMEA yang cocok sekarang</p>
                <p className="mt-1.5 font-display text-base font-bold">{tierRekomendasi}</p>
              </div>
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <p className="text-xs text-muted-foreground">Pack G-DOS peluncuran berikutnya</p>
                <p className="mt-1.5 font-display text-base font-bold">{packRekomendasi}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Jawaban Anda tetap di peramban — tidak dikirim ke server mana pun. Untuk dibaca lebih
              dalam, lanjut ke{" "}
              <Link href="/alat/umea" className="font-semibold text-[var(--gn-amber-700)] underline-offset-2 hover:underline active:underline dark:text-[var(--gn-amber-400)]">
                Kalkulator UMEA
              </Link>{" "}
              atau{" "}
              <Link
                href="/kontak"
                onClick={() => lacak("cta_klik", "asesmen-konsultasi")}
                className="inline-flex items-center gap-1 font-semibold text-[var(--gn-amber-700)] underline-offset-2 hover:underline active:underline dark:text-[var(--gn-amber-400)]"
              >
                kanal konsultasi <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={ulang}
            className="mi-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-secondary px-5 text-sm font-semibold transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:bg-accent active:scale-[0.95]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Jawab ulang
          </button>
        </div>
      )}
    </div>
  );
}
