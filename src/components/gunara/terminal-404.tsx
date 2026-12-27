"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { RUTE_PUBLIK } from "@/lib/rute-publik";
import { saranRuteTerdekat } from "@/lib/saran-rute";

/**
 * TERMINAL PENCARI JALAN — otak dinamis halaman 404 (Day 49).
 *
 * Tiga lantai sesuai doktrin situs:
 *  1. TANPA JS — server mengirim blok statis: status alamat tak dikenal
 *     dan tiga pintu cepat. Tidak ada ruang kosong kapan pun.
 *  2. GAGAL HIDRASI — markup klien pertama IDENTIK dengan server
 *     (gerbang useSyncExternalStore), jadi tidak ada kilat aneh.
 *  3. HIDRASI SELESAI — alamat asli dibaca dari peramban (usePathname),
 *     dibandingkan dengan daftar route resmi (mesin saran-rute.ts),
 *     dan tiga saran terdekat ditampilkan dengan persen kemiripan.
 *
 * Kontrak GPU-only: satu-satunya gerak adalah kursor berkedip (CSS,
 * opacity saja) dan baris dinamis yang muncul berurutan (transform +
 * opacity, guard prefers-reduced-motion di globals.css).
 */

const LANGGANAN_KOSONG = () => {};

/** Gerbang hidrasi — false di server & render klien pertama, true setelah mount. */
function useHidrasi(): boolean {
  return useSyncExternalStore(LANGGANAN_KOSONG, () => true, () => false);
}

/** Pintu cepat default — ditampilkan tanpa JS dan bila tak ada saran serupa. */
const PINTU_CEPAT = [
  RUTE_PUBLIK[0], // Beranda
  RUTE_PUBLIK[1], // Metodologi
  RUTE_PUBLIK[11], // Kontak
] as const;

export function Terminal404({ versi }: { versi: string }) {
  const hidup = useHidrasi();
  const alamat = usePathname() ?? "";

  const saran = hidup && alamat ? saranRuteTerdekat(alamat, 3) : [];
  const adaSaran = saran.length > 0;

  return (
    <div
      aria-label="Terminal pencarian jalan G-DOS"
      className="rounded-2xl border border-[#1b3455] bg-[#060d1f] text-left shadow-2xl shadow-black/40"
    >
      {/* Bar judul jendela terminal */}
      <div className="flex items-center justify-between gap-3 border-b border-[#1b3455] px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#5c87b8]">
          G-DOS {versi} · TERMINAL PENCARI JALAN
        </span>
        <span className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#254872]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--gn-amber-500)]" />
        </span>
      </div>

      {/* Isi terminal */}
      <div className="px-4 py-4 font-mono text-xs leading-relaxed sm:px-6 sm:py-5 sm:text-[13px]">
        {!hidup ? (
          <TerminalStatis />
        ) : (
          <div aria-live="polite">
            <BarisTerm delay={0}>{`> SCAN: ${alamat || "(alamat tidak terbaca)"}`}</BarisTerm>
            <BarisTerm delay={70}>
              {`> STATUS: TIDAK DIKENAL — DI LUAR ARSITEKTUR`}
            </BarisTerm>
            <BarisTerm delay={140} warna="redup">
              {`> ANALISIS: ${RUTE_PUBLIK.length} route resmi dibandingkan`}
            </BarisTerm>

            {adaSaran ? (
              <>
                <BarisTerm delay={210}>
                  {`> ROUTE TERDEKAT (${saran.length} SARAN · KEMIRIPAN TERTINGGI ${Math.round(
                    saran[0].skor * 100
                  )}%):`}
                </BarisTerm>
                <ul className="mt-2 space-y-1.5">
                  {saran.map((s, i) => (
                    <li
                      key={s.href}
                      className="gn-term-baris"
                      style={{ animationDelay: `${280 + i * 90}ms` }}
                    >
                      <Link
                        href={s.href}
                        className="gn-tap mi-ring inline-flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-150 hover:bg-[#12233d] active:bg-[#12233d]"
                      >
                        <span className="shrink-0 text-[#5c87b8]">
                          [{String(i + 1).padStart(2, "0")}]
                        </span>
                        <span className="text-[var(--gn-amber-300)] underline decoration-[#254872] underline-offset-4">
                          {s.href}
                        </span>
                        <span className="hidden truncate text-[#a9bcd6] sm:inline">
                          — {s.label}
                        </span>
                        <span className="ml-auto shrink-0 tabular-nums text-[#5c87b8]">
                          {Math.round(s.skor * 100)}%
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <BarisTerm delay={210} warna="redup">
                  {`> ROUTE SERUPA: TIDAK ADA — PINTU CEPAT DITAWARKAN`}
                </BarisTerm>
                <DaftarTautan daftar={PINTU_CEPAT} delayAwal={280} />
              </>
            )}

            <BarisTerm delay={adaSaran ? 560 : 280} warna="amber">
              {"> "}
              <span className="gn-term-kursor" aria-hidden />
            </BarisTerm>
          </div>
        )}
      </div>
    </div>
  );
}

/** Blok statis — markup server & render klien pertama (identik, tanpa JS aman). */
function TerminalStatis() {
  return (
    <div>
      <p className="text-[#e6eef8]">{`> SCAN: (alamat diambil dari peramban)`}</p>
      <p className="text-[#e6eef8]">{`> STATUS: ALAMAT TIDAK DIKENAL — DI LUAR ARSITEKTUR`}</p>
      <p className="mt-2 text-[#5c87b8]">{`> PINTU CEPAT:`}</p>
      <DaftarTautan daftar={PINTU_CEPAT} delayAwal={0} />
      <p className="mt-2 text-[#5c87b8]">{"> "}</p>
    </div>
  );
}

/** Daftar tautan pintu cepat — dipakai blok statis & jalur tanpa saran. */
function DaftarTautan({
  daftar,
  delayAwal,
}: {
  daftar: readonly { href: string; label: string }[];
  delayAwal: number;
}) {
  return (
    <ul className="mt-2 space-y-1.5">
      {daftar.map((s, i) => (
        <li key={s.href} className="gn-term-baris" style={{ animationDelay: `${delayAwal + i * 90}ms` }}>
          <Link
            href={s.href}
            className="gn-tap mi-ring inline-flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-150 hover:bg-[#12233d] active:bg-[#12233d]"
          >
            <span className="shrink-0 text-[#5c87b8]">[{String(i + 1).padStart(2, "0")}]</span>
            <span className="text-[var(--gn-amber-300)] underline decoration-[#254872] underline-offset-4">
              {s.href}
            </span>
            <span className="hidden truncate text-[#a9bcd6] sm:inline">— {s.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Satu baris terminal — muncul berurutan bila JS hidup (transform+opacity saja). */
function BarisTerm({
  children,
  delay,
  warna = "terang",
}: {
  children: React.ReactNode;
  delay: number;
  warna?: "terang" | "redup" | "amber";
}) {
  const warnaTeks =
    warna === "redup" ? "text-[#5c87b8]" : warna === "amber" ? "text-[var(--gn-amber-300)]" : "text-[#e6eef8]";
  return (
    <p className={`gn-term-baris ${warnaTeks}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </p>
  );
}
