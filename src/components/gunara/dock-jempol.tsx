"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, Compass } from "lucide-react";

/**
 * DOCK JEMPOL — Day 48 · Mobile Experience Pass (D33 · D28).
 *
 * Doktrin "jempol adalah pusat gravitasi": tiga aksi utama situs — menu
 * navigasi, palet perintah, konsultasi — ditempatkan di seperempat bawah
 * layar, dalam lingkaran jangkauan jempol tangan satu. Dock hanya hidup
 * di layar sempit (lg:hidden) — di desktop navigasi atas sudah mencukupi.
 *
 * Kontrak:
 * - Tiga target sentuh, semuanya ≥ 44 px (h-14 = 56 px) + jarak antar
 *   target; garis bawah tidak pernah menyentuh home indicator iPhone
 *   (padding-bottom env(safe-area-inset-bottom) dari .gn-dock).
 * - Umpan balik sentuhan bermerek: active:scale + warna amber — bercak
 *   abu-abu bawaan OS dibungkam oleh globals.css (pointer: coarse).
 * - Komunikasi lewat event bus yang sudah ada: `gn:palette` (Day 41) dan
 *   `gn:menu` (Day 48, didengar SiteHeader) — dock tidak menggandakan
 *   state sheet menu.
 * - Markup SSR & klien identik (tanpa gerbang hidrasi): HTML pertama
 *   sudah memuat dock untuk SEO; animasi masuk (.gn-dock, transform+
 *   opacity saja) berjalan di klien dan mati penuh di
 *   prefers-reduced-motion.
 */

const AKSI_DOCK = [
  {
    kunci: "menu",
    label: "Menu",
    sublabel: "Navigasi situs",
    Icon: Menu,
    jenis: "event-gn-menu" as const,
  },
  {
    kunci: "cari",
    label: "Cari",
    sublabel: "Palet perintah ⌘K",
    Icon: Search,
    jenis: "event-gn-palette" as const,
  },
  {
    kunci: "kontak",
    label: "Konsultasi",
    sublabel: "Halaman kontak",
    Icon: Compass,
    jenis: "tautan-kontak" as const,
  },
];

export function DockJempol() {
  const [tertekan, setTertekan] = useState<string | null>(null);

  // Umpan balik tekan satu detak: kelas aktif dipasang saat pointerdown
  // (jempol), dilepas pada pointerup/anulasi — lebih responsif daripada
  // menunggu click di perangkat sentuh.
  useEffect(() => {
    const lepas = () => setTertekan(null);
    window.addEventListener("pointerup", lepas, { passive: true });
    window.addEventListener("pointercancel", lepas, { passive: true });
    return () => {
      window.removeEventListener("pointerup", lepas);
      window.removeEventListener("pointercancel", lepas);
    };
  }, []);

  const tekan = (kunci: string) => setTertekan(kunci);
  const kelasTekan = (kunci: string) =>
    tertekan === kunci ? "scale-[0.94] text-[var(--gn-amber-400)]" : "";

  return (
    <nav
      aria-label="Dock aksi jempol"
      className="gn-dock fixed inset-x-0 bottom-0 z-40 border-t border-[#1b3455] bg-[#060d1f]/95 backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3">
        {AKSI_DOCK.map(({ kunci, label, sublabel, Icon, jenis }) => {
          const isi = (
            <>
              <Icon className="h-5 w-5" aria-hidden />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                {label}
              </span>
            </>
          );
          const kelasDasar =
            "mi-ring inline-flex h-14 w-full flex-col items-center justify-center gap-1 text-[#a9bcd6] transition-[transform,color,background-color] duration-150 ease-[var(--ease-spring)] active:scale-[0.94] active:bg-[color-mix(in_srgb,var(--gn-amber-500)_12%,transparent)] active:text-[var(--gn-amber-400)]";

          return jenis === "tautan-kontak" ? (
            <Link
              key={kunci}
              href="/kontak"
              aria-label={`${label} — ${sublabel}`}
              onPointerDown={() => tekan(kunci)}
              className={`${kelasDasar} ${kelasTekan(kunci)}`}
            >
              {isi}
            </Link>
          ) : (
            <button
              key={kunci}
              type="button"
              aria-label={`${label} — ${sublabel}`}
              aria-haspopup={jenis === "event-gn-menu" ? "true" : "dialog"}
              onPointerDown={() => tekan(kunci)}
              onClick={() => {
                window.dispatchEvent(
                  new Event(jenis === "event-gn-menu" ? "gn:menu" : "gn:palette")
                );
              }}
              className={`${kelasDasar} ${kelasTekan(kunci)}`}
            >
              {isi}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
