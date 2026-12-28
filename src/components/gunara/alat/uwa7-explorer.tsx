"use client";

/**
 * UWA-7 EXPLORER — Day 43 (Roadmap 99 Hari, Fase 5).
 * Tujuh lapisan Unified Web Architecture dijelajahi satu per satu: prinsip,
 * checklist implementasi, dan contoh nyata dari situs ini. Checklist tersimpan
 * di localStorage — proyek berikutnya tinggal diulang.
 */
import { useState, useSyncExternalStore } from "react";
import { Check, CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const LAPISAN = [
  {
    id: "l01",
    nomor: "01",
    nama: "Alam Fisik",
    prinsip: "Situs hidup di infrastruktur nyata — pilih tanahnya sebelum membangun.",
    checklist: [
      "Hosting produksi dipilih sadar (Vercel/VPS) dengan alasan tertulis",
      "Domain resmi + DNS di bawah kendali sendiri (Cloudflare)",
      "CDN/edge aktif untuk aset statis",
    ],
    contoh: "gunara.web.id di Vercel dengan DNS proxied Cloudflare.",
  },
  {
    id: "l02",
    nomor: "02",
    nama: "Akal",
    prinsip: "Logika dipikirkan sebelum kode — arsitektur adalah keputusan yang tertulis.",
    checklist: [
      "Struktur folder & pola state disepakati sejak awal",
      "Framework dipilih atas kebutuhan, bukan mode (Next.js App Router)",
      "Skema data didefinisikan (Prisma) sebelum fitur pertama",
    ],
    contoh: "CMS blok-native: konten JSON bertipe, satu renderer untuk semua kanal.",
  },
  {
    id: "l03",
    nomor: "03",
    nama: "Ilmu",
    prinsip: "Konten adalah pengetahuan yang disusun — bukan kata yang dimanaskan.",
    checklist: [
      "Peta topik (messaging house) ditulis sebelum artikel pertama",
      "Artikel pilar lebih dulu daripada artikel harian",
      "Struktur data SEO (JSON-LD) menyertai setiap halaman kunci",
    ],
    contoh: "Jurnal + halaman metodologi yang menjelaskan UMEA/G-DOS/UWA-7 dari nol.",
  },
  {
    id: "l04",
    nomor: "04",
    nama: "Penglihatan",
    prinsip: "Identitas visual adalah kontrak — diukur, didokumentasikan, tidak dilanggar.",
    checklist: [
      "Palet warna tersertifikasi kontras (WCAG terukur, bukan klaim)",
      "Tipografi 3 peran: heading, body, token/mono",
      "Logo & ikon satu sumber (SVG) untuk semua ukuran",
    ],
    contoh: "Palet navy-amber diukur tools/contrast.py; ikon dari satu gunara-mark.svg.",
  },
  {
    id: "l05",
    nomor: "05",
    nama: "Rahmah",
    prinsip: "Empati yang bekerja: pengunjung dimudahkan, bukan dikunci.",
    checklist: [
      "CTA jelas satu per layar; form pendek dengan validasi ramah",
      "Aksesibilitas: skip-link, fokus terlihat, prefers-reduced-motion",
      "Privasi dihormati: tanpa cookie pelacak, persetujuan eksplisit",
    ],
    contoh: "Banner persetujuan dua pilihan + analitik tanpa cookie.",
  },
  {
    id: "l06",
    nomor: "06",
    nama: "Otoritas",
    prinsip: "Otoritas dibangun dari kepatuhan: keamanan, legal, dan reputasi.",
    checklist: [
      "Security headers lengkap (CSP, HSTS, Permissions-Policy)",
      "Halaman legal siap: privasi, syarat, cookie",
      "Pemantauan hidup: health endpoint + log error + uptime",
    ],
    contoh: "Middleware keamanan Day 06 + dasbor observabilitas Day 08.",
  },
  {
    id: "l07",
    nomor: "07",
    nama: "Waktu",
    prinsip: "Sistem yang baik punya ritme: backup, roadmap, dan versi.",
    checklist: [
      "Backup otomatis + latihan restore terjadwal",
      "Roadmap versi hidup (commit = worklog = versi)",
      "Ritme publikasi & perawatan di kalender, bukan mood",
    ],
    contoh: "Roadmap 99 hari + backup harian retensi 30 hari.",
  },
] as const;

const KUNCI = "gn_uwa7_progres";

// ── Toko progres eksternal (localStorage) via useSyncExternalStore ─────────
// lint react-hooks/set-state-in-effect bersih: localStorage dibaca snapshot,
// bukan setState dalam effect. Referensi cache dijaga stabil.
const CEK_KOSONG: Record<string, boolean> = {};
let cacheCek: Record<string, boolean> = CEK_KOSONG;
let sudahBacaCek = false;

function bacaCek(): Record<string, boolean> {
  if (!sudahBacaCek) {
    try {
      cacheCek = JSON.parse(localStorage.getItem(KUNCI) ?? "{}") as Record<string, boolean>;
    } catch {
      cacheCek = CEK_KOSONG;
    }
    sudahBacaCek = true;
  }
  return cacheCek;
}
const bacaCekServer = () => CEK_KOSONG;
function langgananCek(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("gn:uwa7", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("gn:uwa7", onChange);
  };
}

export function Uwa7Explorer() {
  const [aktif, setAktif] = useState(0);
  const cek = useSyncExternalStore(langgananCek, bacaCek, bacaCekServer);

  function toggle(kunci: string) {
    cacheCek = { ...cacheCek, [kunci]: !cacheCek[kunci] };
    sudahBacaCek = true;
    localStorage.setItem(KUNCI, JSON.stringify(cacheCek));
    window.dispatchEvent(new Event("gn:uwa7"));
  }

  function reset() {
    localStorage.removeItem(KUNCI);
    cacheCek = CEK_KOSONG;
    window.dispatchEvent(new Event("gn:uwa7"));
  }

  const totalCek = Object.values(cek).filter(Boolean).length;
  const persen = Math.round((totalCek / (LAPISAN.length * 3)) * 100);
  const lapisanAktif = LAPISAN[aktif];

  return (
    <div className="space-y-6">
      {/* Progres keseluruhan */}
      <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            PROGRES IMPLEMENTASI — {totalCek}/{LAPISAN.length * 3} BUTIR
          </p>
          <button
            type="button"
            onClick={reset}
            className="mi-ring inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-secondary px-3.5 text-xs font-semibold text-muted-foreground transition-[transform,color,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:text-foreground active:scale-[0.95]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden />
            Mulai ulang
          </button>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--gn-amber-600)] to-[var(--gn-amber-400)] transition-[width] duration-300 ease-[var(--ease-out-soft)]"
            style={{ width: `${Math.max(persen, 2)}%` }}
            role="progressbar"
            aria-valuenow={persen}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres checklist UWA-7"
          />
        </div>
        {/* Day 50: perubahan progres diumumkan pembaca layar — progressbar
            saja tidak diumumkan otomatis ketika nilainya berganti. */}
        <span aria-live="polite" className="sr-only">
          {totalCek} dari {LAPISAN.length * 3} butir checklist selesai
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Pemilih lapisan */}
        <nav aria-label="Pilih lapisan UWA-7" className="space-y-2">
          {LAPISAN.map((l, i) => {
            const selesai = LAPISAN[i].checklist.every((c) => cek[`${l.id}:${c}`]);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setAktif(i)}
                aria-current={aktif === i ? "true" : undefined}
                className={cn(
                  // Day 45 mikro-interaksi: pemilih lapisan memantul saat ditekan
                  "mi-ring flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[var(--ease-spring)] active:scale-[0.97]",
                  aktif === i
                    ? "border-[var(--gn-amber-500)]/60 bg-[color-mix(in_srgb,var(--gn-amber-500)_10%,transparent)]"
                    : "border-border bg-card hover:bg-secondary/40 hover:border-[var(--gn-amber-500)]/40"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold",
                    aktif === i
                      ? "bg-[var(--gn-amber-500)] text-[#0A1628]"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {l.nomor}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{l.nama}</span>
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
                    {selesai ? "LAPIS TUNTAS ✅" : `${l.checklist.filter((c) => cek[`${l.id}:${c}`]).length}/${l.checklist.length} butir`}
                  </span>
                </span>
                {selesai ? <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden /> : null}
              </button>
            );
          })}
        </nav>

        {/* Detail lapisan */}
        <div className="rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            LAPISAN {lapisanAktif.nomor} / 07
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">{lapisanAktif.nama}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground italic">
            “{lapisanAktif.prinsip}”
          </p>

          <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            CHECKLIST IMPLEMENTASI
          </p>
          <ul className="mt-3 space-y-2.5">
            {lapisanAktif.checklist.map((c) => {
              const kunci = `${lapisanAktif.id}:${c}`;
              const dicentang = Boolean(cek[kunci]);
              return (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => toggle(kunci)}
                    className={cn(
                      // Day 45 mikro-interaksi: checklist terasa fisik saat ditekan
                      "mi-ring flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.01] active:scale-[0.97]",
                      dicentang
                        ? "border-emerald-500/40 bg-emerald-500/5"
                        : "border-border bg-secondary/30 hover:border-[var(--gn-amber-500)]/40 hover:bg-secondary/60"
                    )}
                    aria-pressed={dicentang}
                  >
                    {dicentang ? (
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-500" aria-hidden />
                    ) : (
                      <Circle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-muted-foreground" aria-hidden />
                    )}
                    <span
                      className={cn(
                        "text-sm leading-relaxed",
                        dicentang ? "text-foreground line-through opacity-70" : "text-foreground"
                      )}
                    >
                      {c}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-2xl border border-dashed border-border bg-secondary/40 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              CONTOH NYATA DARI SITUS INI
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]" aria-hidden />
              {lapisanAktif.contoh}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
