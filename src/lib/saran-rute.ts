/**
 * MESIN SARAN ROUTE TERDEKAT — Day 49 (404 & Error States).
 *
 * Ketika alamat tidak dikenal, terminal 404 membandingkannya dengan
 * daftar rute resmi (RUTE_PUBLIK) dan menyarankan tiga pintu terdekat.
 * Tiga sinyal kemiripan yang digabung:
 *   1. Jarak Levenshtein antar alamat (typo, huruf hilang, s/d slash).
 *   2. Substring — "/blog/tulis-baru" mengandung "/blog" → jurnal.
 *   3. Kata kunci rute (kunci[]) yang muncul di alamat yang diketik.
 *
 * Fungsi murni tanpa I/O — dijalankan di klien setelah hidrasi; daftar
 * rute kecil (15) sehingga biaya sepele. Ambang 0.34 menjaga saran yang
 * benar-benar mirip: di bawah ambang terminal jujur "tidak ada route
 * serupa" dan menawarkan pintu cepat default, bukan saran palsu.
 */

import { AWALAN_RUTE_PUBLIK, RUTE_PUBLIK } from "@/lib/rute-publik";

export interface SaranRute {
  href: string;
  label: string;
  /** Kemiripan 0..1 — ditampilkan sebagai persen di terminal. */
  skor: number;
}

/** Normalisasi alamat: huruf kecil, tanpa slash terdepan/belakang, tanpa query-hash. */
function norm(alamat: string): string {
  return alamat
    .split(/[?#]/)[0]
    .toLowerCase()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .trim();
}

/** Jarak Levenshtein klasik (dua baris DP — alamat pendek, murah). */
function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const barisSebelumnya = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) barisSebelumnya[j] = j;
  for (let i = 1; i <= a.length; i++) {
    let diagonal = barisSebelumnya[0];
    barisSebelumnya[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const atas = barisSebelumnya[j];
      const kiri = barisSebelumnya[j - 1];
      const biaya = a[i - 1] === b[j - 1] ? 0 : 1;
      barisSebelumnya[j] = Math.min(kiri + 1, atas + 1, diagonal + biaya);
      diagonal = atas;
    }
  }
  return barisSebelumnya[b.length];
}

/** Kemiripan 0..1 antara alamat yang diketik dan satu rute resmi. */
function skorRute(alamat: string, rute: { href: string; label: string; kunci: string[] }): number {
  const a = norm(alamat);
  const b = norm(rute.href);
  if (!a) return 0;
  if (a === b) return 1;

  // 1. Levenshtein → kemiripan dasar.
  const jarak = levenshtein(a, b);
  let skor = 1 - jarak / Math.max(a.length, b.length);

  // 2. Substring: "/blog/tulis" ⊃ "/blog" (abaikan akar "/" agar semua tak langsung cocok).
  if (b.length > 0 && (a.includes(b) || b.includes(a))) skor += 0.18;

  // 3. Kata kunci rute muncul di alamat.
  if (rute.kunci.some((k) => a.includes(k))) skor += 0.22;

  // 4. Sub-path resmi (blog/[slug] dsb.) dianggap satu keluarga.
  if (AWALAN_RUTE_PUBLIK.some((awalan) => rute.href.startsWith(awalan.slice(0, -1)))) {
    const awalan = AWALAN_RUTE_PUBLIK.map((s) => s.slice(0, -1));
    if (awalan.some((s) => a.startsWith(norm(s)))) skor += 0.06;
  }

  return Math.max(0, Math.min(1, skor));
}

/** Ambang kemiripan — di bawah ini saran dianggap tidak layak ditampilkan. */
const AMBANG = 0.34;

/** Saran route terdekat: maksimal `jumlah` rute dengan skor ≥ ambang, urut menurun.
 *  Kosong berarti tidak ada yang layak — pemanggil menampilkan pintu cepat. */
export function saranRuteTerdekat(alamat: string, jumlah = 3): SaranRute[] {
  const dinilai = RUTE_PUBLIK.map((r) => ({
    href: r.href,
    label: r.label,
    skor: skorRute(alamat, r),
  }))
    .filter((s) => s.skor >= AMBANG)
    .sort((x, y) => y.skor - x.skor || x.href.localeCompare(y.href));
  return dinilai.slice(0, jumlah);
}
