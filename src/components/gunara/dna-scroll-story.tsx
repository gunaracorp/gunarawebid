"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * DnaScrollStory — Day 46 · Scroll Storytelling Hero (Fase 5 · Pengalaman Interaktif)
 *
 * Formula DNA V→K→A→D→P→S→M→L→E bukan lagi chip statis: ia menjadi narasi yang
 * bergerak — setiap huruf punya panggung, makna berturut, dan garis koneksi yang
 * tergambar mengikuti gulir pengguna.
 *
 * Kontrak kinerja (spesifikasi: docs/brand/scroll-story.md):
 *  1. GPU-ONLY      — semua animasi terikat gulir hanya menyentuh transform
 *                     (scale/scaleX/scaleY/translateY) dan opacity. Tidak ada
 *                     properti layout (width/height/top/left) yang dianimasikan.
 *  2. TANPA JS      — server merender <StaticStory/>; tanpa JavaScript halaman
 *                     tetap menyajikan cerita lengkap sebagai linimasa statis.
 *  3. REDUCED MOTION— prefers-reduced-motion juga jatuh ke <StaticStory/>:
 *                     gerak hilang, konten tetap utuh.
 *  4. TANPA RE-RENDER per frame — nilai transform terikat via MotionValue di
 *                     atribut style; satu-satunya state yang berubah adalah
 *                     `aktif` (0..8) yang berganti 9 kali sepanjang trek.
 */

/** Sembilan panggung narasi — label & meta mengikuti dokumen brand. */
const STAGES = [
  {
    key: "V",
    label: "Verifikasi",
    meta: "LANGKAH 01 · GERBANG BUKTI",
    desc: "Tidak ada klaim yang langsung dipercaya. Setiap sumber dicek silang, setiap data diuji — benar-benar benar lebih penting daripada terlihat benar.",
  },
  {
    key: "K",
    label: "Kuasai",
    meta: "LANGKAH 02 · MILIK DIRI",
    desc: "Ilmu yang baru diketahui belum jadi milikmu. Diulang, dipraktikkan, diajarkan ulang — begitu rupa sampai ia melekat dan siap dipakai kapan pun.",
  },
  {
    key: "A",
    label: "Amanah",
    meta: "LANGKAH 03 · TUNAIKAN TITIPAN",
    desc: "Setiap kapasitas yang bertambah adalah titipan, bukan pajangan. Dikerjakan utuh, dilaporkan jujur, dan diserahkan lebih baik dari yang dijanjikan.",
  },
  {
    key: "D",
    label: "Dikuasai",
    meta: "LANGKAH 04 · TITIK BALIK",
    desc: "Bukan lagi kamu yang memegang ilmu — ilmu yang kini memegangmu. Standar yang dipelajari mulai memimpin keputusan kecil sehari-hari, tanpa diminta.",
  },
  {
    key: "P",
    label: "Perduli",
    meta: "LANGKAH 05 · KOMPETENSI BERTUJUAN",
    desc: "Keahlian tanpa kepedulian hanyalah mesin yang rapi. Di titik ini, ilmu mulai bertanya: siapa yang terbantu oleh apa yang aku kerjakan hari ini?",
  },
  {
    key: "S",
    label: "Sabar",
    meta: "LANGKAH 06 · DISIPLIN WAKTU",
    desc: "Proses tidak bisa disuap dengan nafsu. Kamu menanam hari ini, memelihara besok, dan percaya panen punya waktunya — tanpa memotong satu sudut pun.",
  },
  {
    key: "M",
    label: "Mandekati",
    meta: "LANGKAH 07 · MENUJU PUSAT",
    desc: "Setiap lingkar keterampilan yang dilewati membawamu mendekati pusat — tujuan besar yang menjadi alasan seluruh proses ini dimulai sejak awal.",
  },
  {
    key: "L",
    label: "Lepas",
    meta: "LANGKAH 08 · KUASA MENURUNKAN",
    desc: "Kuasa sejati berani melepas: hasil diturunkan, kredit dibagikan, ilmu ditulangkan tanpa dipegang-pegang. Yang dilepaskan justru yang mengembang.",
  },
  {
    key: "E",
    label: "Eksistensi",
    meta: "LANGKAH 09 · WARNA DI DUNIA",
    desc: "Muara rumus ini bukan pujian, melainkan keberadaan yang bermakna — sistem yang tetap hidup, bermanfaat, dan berdiri kokoh meski kamu tak ada di ruangan.",
  },
] as const;

const N = STAGES.length; // 9
const W = 1 / N; // lebar jendela satu panggung dalam progres 0→1

/** Tinggi trek gulir dalam vh — menampung 9 panggung tanpa terburu-buru.
 *  Dieksekusi auditor scroll (scripts/audit_scroll_story.py): wajib ≤ 450vh. */
const TINGGI_TREK_VH = 420;

const ARIA_DNA =
  "Formula DNA: Verifikasi, Kuasai, Amanah, Dikuasai, Perduli, Sabar, Mandekati, Lepas, Eksistensi";

/* ─────────────────────────────────────────────────────────────────────────── */

/** Rendering statis — satu-satunya bentuk yang dikirim server.
 *  Dipakai otomatis oleh: tanpa JS (belum hidrasi), prefers-reduced-motion,
 *  dan perayap mesin pencari (SEO membaca narasi lengkap dari HTML ini). */
function StaticStory() {
  return (
    <section
      id="cerita-dna"
      aria-labelledby="judul-cerita-dna"
      className="relative overflow-hidden bg-[var(--gn-abyss)] py-24 text-[#e6eef8] sm:py-28"
    >
      <div className="bg-blueprint bg-blueprint-fade absolute inset-0" aria-hidden />
      <div className="glow-navy absolute bottom-[-20%] left-[-10%] h-[480px] w-[480px]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="kicker kicker-on-dark">Formula DNA · Scroll Storytelling</p>
          <h2 id="judul-cerita-dna" className="mt-4 text-3xl font-bold leading-[1.12] sm:text-4xl">
            Sembilan Huruf, <span className="text-gradient-amber">Satu Perjalanan</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a9bcd6]">
            Rumus belajar seumur hidup yang menggerakkan seluruh ekosistem — disajikan berurutan,
            satu panggung per huruf.
          </p>
        </div>

        <ol aria-label={ARIA_DNA} className="mt-14 grid gap-5 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <li
              key={s.key}
              className="relative flex gap-4 rounded-2xl border border-[#1b3455] bg-[#0a1628]/85 p-6"
            >
              <span
                className="mi-pop inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#254872] bg-[#0a1628] font-display text-xl font-bold text-[var(--gn-amber-400)]"
                aria-hidden
              >
                {s.key}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#5c87b8]">
                  {String(i + 1).padStart(2, "0")} · {s.meta}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold">{s.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a9bcd6]">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-center font-mono text-[11px] tracking-[0.18em] text-[#5c87b8]">
          V → K → A → D → P → S → M → L → E · RUMUS BELAJAR SEUMUR HIDUP
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

/** Satu panggung narasi: huruf raksasa + label + makna.
 *  Seluruh nilai bergerak adalah transform/opacity — terikat MotionValue. */
function StageLayer({
  p,
  index,
  stage,
}: {
  p: MotionValue<number>;
  index: number;
  stage: (typeof STAGES)[number];
}) {
  const start = index * W;
  const isLast = index === N - 1;
  const isPertama = index === 0;

  // Jendela input per panggung. Panggung pertama TAMPAK sejak progres 0
  // (saat seksi baru saja terpasang sticky ia sudah harus terlihat), panggung
  // terakhir bertahan sampai ujung trek; sisanya crossfade ±6% progres.
  const jendela = isLast
    ? [start - W + 0.06, start, 1]
    : isPertama
      ? [0, W - 0.06, W]
      : [start - 0.055, start, start + W - 0.06, start + W];

  // opacity — cuma opacity, tanpa properti layout.
  const opacity = useTransform(
    p,
    jendela,
    isLast ? [0, 1, 1] : isPertama ? [1, 1, 0] : [0, 1, 1, 0],
  );

  // translateY 28px → 0 saat masuk, naik -28px saat keluar — cuma transform.
  const y = useTransform(
    p,
    jendela,
    isLast ? [28, 0, 0] : isPertama ? [0, 0, -28] : [28, 0, 0, -28],
  );

  // Huruf hantu latar bernapas pelan sepanjang panggungnya — scale, GPU-only.
  const ghostScale = useTransform(p, [start - 0.05, start + W], [0.985, 1.07]);

  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-0">
      <motion.span
        aria-hidden
        style={{ scale: ghostScale, y: "-50%" }}
        className="absolute right-0 top-1/2 hidden select-none font-display text-[22rem] font-bold leading-none text-[#12233d]/50 lg:block"
      >
        {stage.key}
      </motion.span>
      <div className="relative max-w-xl">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#5c87b8]">{stage.meta}</p>
        <h3 className="mt-3 flex items-baseline gap-4 font-display font-bold">
          <span className="text-6xl leading-none text-gradient-amber sm:text-7xl" aria-hidden>
            {stage.key}
          </span>
          <span className="text-2xl text-[#e6eef8] sm:text-3xl">{stage.label}</span>
        </h3>
        <p className="mt-5 text-base leading-relaxed text-[#a9bcd6] sm:text-lg">{stage.desc}</p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

/** Satu simpul pada rantai huruf atas — menyala saat gulir melewati gilirannya. */
function NodeChip({
  p,
  index,
  stage,
  aktif,
}: {
  p: MotionValue<number>;
  index: number;
  stage: (typeof STAGES)[number];
  aktif: number;
}) {
  const start = index * W;
  const from = Math.max(start - 0.015, 0);
  const to = Math.max(start + 0.01, 0.02);

  const opacity = useTransform(p, [from, to], [0.3, 1]);
  const scale = useTransform(p, [from, to], [0.85, 1]);

  const menyala = aktif >= index;

  return (
    <motion.span
      style={{ opacity, scale }}
      className={`relative z-10 inline-flex h-10 min-w-10 items-center justify-center rounded-lg border bg-[#0a1628] px-2 font-display text-sm font-bold transition-colors duration-150 ${
        menyala
          ? "border-[var(--gn-amber-500)] text-[#fbbf24]"
          : "border-[#1b3455] text-[#5c87b8]"
      }`}
      aria-hidden
    >
      {stage.key}
    </motion.span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

/** Panggung sinematik berbasis gulir — hanya dirender setelah hidrasi,
 *  saat JS hidup dan pengguna tidak meminta reduced-motion. */
function ScrollStory({
  aktif,
  aktifSetter,
}: {
  aktif: number;
  aktifSetter: (i: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    aktifSetter(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });

  // Garis koneksi yang tergambar: sumbu amber tumbuh dari kiri mengikuti gulir
  // (scaleX — transform murni, nol re-layout).
  const spine = useTransform(scrollYProgress, [0.02, 0.96], [0, 1]);
  // Rel progres vertikal di tepi kanan (desktop).
  const rel = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={trackRef} style={{ height: `${TINGGI_TREK_VH}vh` }} className="relative">
      {/* Day 48 — Mobile Experience Pass: h-dvh (100dvh) menggantikan 100vh
          pada browser modern agar panggung tidak "melompat" saat toolbar
          iOS muncul/hilang; supports-guard memberi fallback 100vh lama. */}
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden supports-[height:100dvh]:h-dvh">
        {/* Kepala panggung */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="kicker kicker-on-dark">Formula DNA · Scroll Storytelling</p>
          <h2
            id="judul-cerita-dna"
            className="mt-4 max-w-2xl text-3xl font-bold leading-[1.12] sm:text-4xl"
          >
            Sembilan Huruf, <span className="text-gradient-amber">Satu Perjalanan</span>
          </h2>
        </div>

        {/* Rantai huruf + garis koneksi (tengah ke atas) */}
        <div className="relative mx-auto mt-10 hidden w-full max-w-7xl px-4 sm:block sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between gap-2">
            <motion.div
              aria-hidden
              style={{ scaleX: spine }}
              className="absolute left-0 right-0 top-1/2 h-px origin-left bg-gradient-to-r from-[var(--gn-amber-600)] via-[var(--gn-amber-400)] to-[var(--gn-amber-300)]"
            />
            {STAGES.map((s, i) => (
              <NodeChip key={s.key} p={scrollYProgress} index={i} stage={s} aktif={aktif} />
            ))}
          </div>
        </div>

        {/* Titik progres ponsel — rantai huruf ditukar titik agar muat layar kecil */}
        <div className="relative mx-auto mt-8 flex w-full max-w-7xl gap-2 px-4 sm:hidden" aria-hidden>
          {STAGES.map((s, i) => (
            <span
              key={s.key}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
                aktif >= i
                  ? "bg-[var(--gn-amber-400)]"
                  : "bg-[#1b3455]"
              }`}
            />
          ))}
        </div>

        {/* Panggung utama: sembilan lapisan bertumpuk, hanya satu tampak */}
        <div className="relative mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 sm:h-60">
            {STAGES.map((s, i) => (
              <StageLayer key={s.key} p={scrollYProgress} index={i} stage={s} />
            ))}
          </div>
        </div>

        {/* Rel + penghitung panggung */}
        <motion.span
          aria-hidden
          style={{ scaleY: rel }}
          className="absolute right-6 top-1/2 hidden h-48 w-px origin-top bg-gradient-to-b from-[var(--gn-amber-500)] to-[#1b3455] xl:block"
        />
        <div
          aria-hidden
          className="relative mx-auto mt-10 w-full max-w-7xl px-4 font-mono text-xs tracking-[0.18em] text-[#5c87b8] sm:px-6 lg:px-8"
        >
          {String(aktif + 1).padStart(2, "0")} / {String(N).padStart(2, "0")} ·{" "}
          {STAGES[aktif].label.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */

/** Gerbang hidrasi lint-sihir (pola kanonik React): false saat server render
 *  & saat hidrasi pertama, true setelah itu — inilah lantai fallback "tanpa
 *  JS"; tanpa JavaScript snapshot server dipertahankan selamanya. */
const LANGGANAN_KOSONG = () => () => {};
const SNAPSHOT_KLIEN = () => true;
const SNAPSHOT_SERVER = () => false;

function useHidrasi() {
  return useSyncExternalStore(LANGGANAN_KOSONG, SNAPSHOT_KLIEN, SNAPSHOT_SERVER);
}

/** Gerbang komponen publik.
 *  SSR/tanpa JS/reduced-motion → statis; hidup penuh hanya untuk gulir nyata. */
export function DnaScrollStory() {
  const reduce = useReducedMotion();
  const hydrated = useHidrasi();
  const [aktif, setAktif] = useState(0);

  if (!hydrated || reduce) return <StaticStory />;

  return (
    <section
      id="cerita-dna"
      aria-labelledby="judul-cerita-dna"
      className="relative overflow-hidden bg-[var(--gn-abyss)] text-[#e6eef8]"
    >
      <div className="bg-blueprint bg-blueprint-fade absolute inset-0" aria-hidden />
      <div className="glow-navy absolute bottom-[-25%] left-[-12%] h-[620px] w-[620px]" aria-hidden />
      <div className="glow-amber absolute -top-32 right-[-8%] h-[420px] w-[420px]" aria-hidden />
      <ScrollStory aktif={aktif} aktifSetter={setAktif} />
    </section>
  );
}
