/**
 * RUTE PUBLIK RESMI — sumber kebenaran untuk mesin "saran rute terdekat"
 * (Day 49 · 404 & Error States).
 *
 * Ketika pengunjung mendarat di alamat yang tidak dikenal, terminal 404
 * membandingkan alamat itu dengan daftar ini dan menyarankan tiga pintu
 * yang paling mirip. Satu tempat mengubah, saran mengikuti — tidak ada
 * daftar rute liar tersebar di komponen.
 */

export interface RutePublik {
  href: string;
  label: string;
  /** Kata kunci bantu — menaikkan skor bila muncul di alamat yang diketik. */
  kunci: string[];
}

export const RUTE_PUBLIK: RutePublik[] = [
  { href: "/", label: "Beranda — Gerbang utama situs", kunci: ["home", "beranda", "utama", "gunara"] },
  { href: "/metodologi", label: "Metodologi — UMEA™ · G-DOS · UWA-7", kunci: ["metodologi", "umea", "gdos", "g-dos", "uwa", "uwa7", "uwa-7"] },
  { href: "/layanan", label: "Layanan — Jalur kerja sama", kunci: ["layanan", "service", "jasa", "kerja-sama", "konsultasi"] },
  { href: "/alat", label: "Alat — Instrumen self-serve", kunci: ["alat", "tools", "tool", "instrumen"] },
  { href: "/alat/asesmen", label: "Asesmen — Seberapa tersistem Anda", kunci: ["asesmen", "assessment", "maturity", "digital", "uwa"] },
  { href: "/alat/umea", label: "Kalkulator Tier UMEA", kunci: ["umea", "kalkulator", "calculator", "tier"] },
  { href: "/ekosistem", label: "Ekosistem — Satu otak, banyak organ", kunci: ["ekosistem", "ecosystem", "situs", "jaringan"] },
  { href: "/blog", label: "Journal — Jurnal Arsitek Digital", kunci: ["blog", "journal", "jurnal", "artikel", "tulisan"] },
  { href: "/buletin", label: "Buletin Doktrin — Satu surat, dipraktikkan", kunci: ["buletin", "newsletter", "surat", "langganan"] },
  { href: "/tentang", label: "Tentang — Gugun Gunara", kunci: ["tentang", "about", "gugun", "profil", "biodata"] },
  { href: "/faq", label: "FAQ — Pertanyaan sering diajukan", kunci: ["faq", "pertanyaan", "tanya"] },
  { href: "/kontak", label: "Kontak — Mulai dari arsitektur", kunci: ["kontak", "contact", "hubungi", "email"] },
  { href: "/privacy", label: "Kebijakan Privasi", kunci: ["privacy", "privasi", "data", "pribadi"] },
  { href: "/terms", label: "Syarat & Ketentuan", kunci: ["terms", "ketentuan", "syarat", "tos"] },
  { href: "/cookies", label: "Kebijakan Cookie", kunci: ["cookies", "cookie", "pelacak"] },
];

/** Sub-path resmi yang diawali rute di atas (blog/[slug], alat/[id] dsb.) —
 *  hanya untuk pembobotan; tidak punya label tetap. */
export const AWALAN_RUTE_PUBLIK = ["/blog/", "/alat/"] as const;
