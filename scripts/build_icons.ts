/**
 * PEMBANGUN IKON GUNARA — Day 15 (Roadmap 99 Hari).
 *
 * Merasterisasi public/gunara-mark.svg (sumber tunggal identitas) menjadi
 * paket ikon lengkap tanpa satu piksel buram:
 *   - icon-192.png / icon-512.png          → PWA + shortcut Android
 *   - icon-maskable-192/512.png            → safe-zone Android adaptive
 *   - apple-touch-icon.png (180)           → iOS homescreen (full-bleed navy)
 *   - favicon-96.png                       → fallback tab browser
 *
 * Jalankan: bun scripts/build_icons.ts
 */
import sharp from "sharp";
import { readFileSync, mkdirSync } from "fs";
import { join } from "path";

const ROOT = join(import.meta.dir, "..");
const SVG = readFileSync(join(ROOT, "public", "gunara-mark.svg"), "utf-8");
const OUT = join(ROOT, "public", "icons");
mkdirSync(OUT, { recursive: true });

const NAVY = "#060d1f";

/** SVG mark di-tengah dengan skala `p` di atas kanvas penuh warna navy. */
function diAtasKanvas(p: number, ukuran: number): Buffer {
  const mark = ukuran * p;
  const offset = (ukuran - mark) / 2;
  return Buffer.from(
    `<svg width="${ukuran}" height="${ukuran}" xmlns="http://www.w3.org/2000/svg">
       <rect width="${ukuran}" height="${ukuran}" fill="${NAVY}"/>
       <svg x="${offset}" y="${offset}" width="${mark}" height="${mark}" viewBox="0 0 48 48">
         ${SVG.replace(/<\?xml[^>]*\?>/, "").replace(/<svg[^>]*>|<\/svg>|<title>[\s\S]*?<\/title>|role="img"|aria-label="[^"]*"/g, "")}
       </svg>
     </svg>`
  );
}

const pekerjaan: Promise<unknown>[] = [];

// Ikon standar — mark apa adanya (sudah punya kanvas rounded sendiri)
for (const ukuran of [96, 192, 512]) {
  pekerjaan.push(
    sharp(Buffer.from(SVG))
      .resize(ukuran, ukuran)
      .png()
      .toFile(join(OUT, `icon-${ukuran}.png`))
  );
}

// Maskable — mark 78% di kanvas navy penuh (aman untuk mask apa pun)
for (const ukuran of [192, 512]) {
  pekerjaan.push(
    sharp(diAtasKanvas(0.78, ukuran))
      .png()
      .toFile(join(OUT, `icon-maskable-${ukuran}.png`))
  );
}

// Apple touch — 180, kanvas penuh (iOS memotong sudut sendiri)
pekerjaan.push(sharp(diAtasKanvas(0.72, 180)).png().toFile(join(OUT, "apple-touch-icon.png")));

await Promise.all(pekerjaan);
console.log(`[OK] ${pekerjaan.length} ikon ditulis ke public/icons/`);
