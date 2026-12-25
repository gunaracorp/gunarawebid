/**
 * Unit test pustaka analitik (Day 05) — jalankan: bun scripts/test-analitik.ts
 * Menguji fungsi murni tanpa database: zona waktu, referrer, perangkat, path,
 * hash pengunjung, dan validasi katalog event.
 */
import {
  bersihkanPath,
  bersihkanReferrer,
  deteksiPerangkat,
  hariIni,
  hashPengunjung,
  NAMA_EVENT_VALID,
  rentangHari,
} from "../src/lib/analitik";

let lulus = 0;
let gagal = 0;

function uji(nama: string, kondisi: boolean) {
  if (kondisi) {
    lulus++;
    console.log(`  [OK] ${nama}`);
  } else {
    gagal++;
    console.error(`  [GAGAL] ${nama}`);
  }
}

console.log("── Unit test analitik ──");

// hariIni & rentangHari
uji("hariIni format YYYY-MM-DD", /^\d{4}-\d{2}-\d{2}$/.test(hariIni()));
uji("hariIni zona Jakarta (2025-12-31 20:00 UTC = 2026-01-01 WIB)", hariIni(new Date("2025-12-31T20:00:00Z")) === "2026-01-01");
uji("rentangHari(14) panjang 14", rentangHari(14).length === 14);
uji("rentangHari urut tua→baru", rentangHari(3)[2] === hariIni());

// bersihkanReferrer
uji("referrer https → host tanpa www", bersihkanReferrer("https://www.google.com/search?q=x") === "google.com");
uji("referrer kosong → (langsung)", bersihkanReferrer(null) === "(langsung)");
uji("referrer sampah → dipangkas", bersihkanReferrer("android-app").length <= 80);

// deteksiPerangkat
uji("UA iPhone → mobile", deteksiPerangkat("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)") === "mobile");
uji("UA iPad → tablet", deteksiPerangkat("Mozilla/5.0 (iPad; CPU OS 17_0)") === "tablet");
uji("UA kosong → desktop", deteksiPerangkat("") === "desktop");

// bersihkanPath
uji("path query dibuang", bersihkanPath("/blog?utm_source=x") === "/blog");
uji("path internal ditolak", bersihkanPath("/internal/cms") === null);
uji("path api ditolak", bersihkanPath("/api/track") === null);
uji("path absolut dibersihkan", bersihkanPath("https://gunara.web.id/metodologi") === "/metodologi");
uji("path kosong → null", bersihkanPath("") === null);

// hashPengunjung — garam harian mengubah hash
const h1 = await hashPengunjung("1.2.3.4", "UA", "2026-12-25");
const h2 = await hashPengunjung("1.2.3.4", "UA", "2026-12-26");
const h3 = await hashPengunjung("1.2.3.4", "UA", "2026-12-25");
uji("hash 64 hex", /^[0-9a-f]{64}$/.test(h1));
uji("hash lintas hari berbeda (privasi)", h1 !== h2);
uji("hash hari sama deterministik", h1 === h3);

// katalog event
uji("katalog tepat 14 event", NAMA_EVENT_VALID.size === 14);
uji("event scroll_100 ada", NAMA_EVENT_VALID.has("scroll_100"));
uji("event buletin_langganan ada", NAMA_EVENT_VALID.has("buletin_langganan"));
uji("event asesmen_selesai ada", NAMA_EVENT_VALID.has("asesmen_selesai"));
uji("event tak dikenal ditolak", !NAMA_EVENT_VALID.has("hack_admin"));

console.log(`\nHasil: ${lulus} lulus, ${gagal} gagal`);
if (gagal > 0) process.exit(1);
