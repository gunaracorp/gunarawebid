#!/usr/bin/env python3
"""
ANGGARAN PERFORMA GUNARA — konstitusi kecepatan (Day 07 · Roadmap 99 Hari).

Filsafat: setiap kilobyte harus punya alasan untuk ada. Script ini mengukur
hasil build Next.js (gzip, seperti yang benar-benar dikirim jaringan) dan
menegakkan anggaran yang sudah diratifikasi. Lulus → exit 0; bangkrut → exit 1
sehingga CI bisa menahan regressi sebelum naik ke produksi.

Pengukuran (layout Next 16 — CSS & JS sejajar di chunks/):
- JS semua chunk klien (.next/static/chunks/**.js)   → ANGGARAN_TOTAL_JS_GZ
- Chunk tunggal terbesar (proxy first-load JS)       → ANGGARAN_CHUNK_MAKS_GZ
- CSS terkompilasi (.next/static/chunks/**.css)      → ANGGARAN_CSS_GZ
- Font woff2 (.next/static/media/**)                 → ANGGARAN_FONT_GZ
- Aset publik gambar > 300 KB                        → daftar hitam ukuran

Pemakaian:  python3 tools/budget.py [--lengkap]
"""

import gzip
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NEXT = ROOT / ".next"

# ── Anggaran diratifikasi (kilobyte gzip) ────────────────────────────────────
ANGGARAN = {
    "TOTAL_JS_GZ": 900,   # semua chunk klien (semua rute, termasuk lazy)
    "CHUNK_MAKS_GZ": 170, # chunk tunggal terbesar — proxy budget first-load JS < 170 KB
    "CSS_GZ": 120,        # seluruh CSS
    "FONT_GZ": 450,       # Sora + Manrope + JetBrains Mono (subset latin)
}
BATAS_ASET_PUBLIK_KB = 300


def ukur_gzip(files):
    total = 0
    per_file = []
    for f in files:
        try:
            raw = f.read_bytes()
            gz = len(gzip.compress(raw, compresslevel=9))
            total += gz
            per_file.append((gz, raw, f))
        except OSError:
            continue
    return total, per_file


def kb(n):
    return f"{n / 1024:.1f}"


def main():
    if not NEXT.exists():
        print("[GAGAL] .next tidak ditemukan — jalankan `bun run build` dulu.")
        return 1

    pelanggaran = []
    laporan = []

    # 1) JavaScript
    js_semua = list((NEXT / "static" / "chunks").rglob("*.js"))
    total_js, per_js = ukur_gzip(js_semua)

    for kunci, nilai, batas in (
        ("TOTAL_JS_GZ", total_js, ANGGARAN["TOTAL_JS_GZ"]),
        ("CHUNK_MAKS_GZ", max((gz for gz, _, _ in per_js), default=0), ANGGARAN["CHUNK_MAKS_GZ"]),
    ):
        status = "LULUS" if nilai / 1024 <= batas else "BANGKRUT"
        laporan.append(f"  {kunci:<14} {kb(nilai):>8} KB gzip / {batas} KB  → {status}")
        if status == "BANGKRUT":
            pelanggaran.append(kunci)

    # 2) CSS — di Next 16 CSS terkompilasi sejajar dengan chunk di chunks/
    css = list((NEXT / "static" / "chunks").rglob("*.css"))
    css_gz, _ = ukur_gzip(css)
    status = "LULUS" if css_gz / 1024 <= ANGGARAN["CSS_GZ"] else "BANGKRUT"
    laporan.append(f"  {'CSS_GZ':<14} {kb(css_gz):>8} KB gzip / {ANGGARAN['CSS_GZ']} KB  → {status}")
    if status == "BANGKRUT":
        pelanggaran.append("CSS_GZ")

    # 3) Font
    font = list((NEXT / "static" / "media").rglob("*.woff2"))
    font_gz, _ = ukur_gzip(font)
    status = "LULUS" if font_gz / 1024 <= ANGGARAN["FONT_GZ"] else "BANGKRUT"
    laporan.append(f"  {'FONT_GZ':<14} {kb(font_gz):>8} KB gzip / {ANGGARAN['FONT_GZ']} KB  → {status}")
    if status == "BANGKRUT":
        pelanggaran.append("FONT_GZ")

    # 4) Aset publik berukuran kertas dinding
    gemuk = []
    for ext in ("*.png", "*.jpg", "*.jpeg", "*.gif", "*.webp", "*.avif"):
        for f in (ROOT / "public").rglob(ext):
            size_kb = f.stat().st_size / 1024
            if size_kb > BATAS_ASET_PUBLIK_KB:
                gemuk.append((size_kb, f.relative_to(ROOT)))
    gemuk.sort(reverse=True)

    # 5) Sepuluh chunk terbesar (untuk pemburuan regressi)
    per_js.sort(reverse=True)
    terbesar = [(gz / 1024, f.relative_to(NEXT)) for gz, raw, f in per_js[:10]]

    lengkap = "--lengkap" in sys.argv
    print("── ANGGARAN PERFORMA GUNARA ─────────────────────────────")
    print("\n".join(laporan))
    print(f"  {'ASET_PUBLIK':<14} {len(gemuk):>8} berkas > {BATAS_ASET_PUBLIK_KB} KB")

    if gemuk:
        print("\n  Aset publik di atas batas (kompres atau pindahkan ke CMS/media):")
        for size_kb, rel in gemuk[:10]:
            print(f"    {size_kb:8.1f} KB  {rel}")

    if lengkap:
        print("\n  10 chunk JS terbesar (gzip):")
        for size_kb, rel in terbesar:
            print(f"    {size_kb:8.1f} KB  {rel}")

    # Catatan rilis untuk lacak historis
    catatan = {
        "total_js_kb": round(total_js / 1024, 1),
        "chunk_maks_kb": round(max((gz for gz, _, _ in per_js), default=0) / 1024, 1),
        "css_kb": round(css_gz / 1024, 1),
        "font_kb": round(font_gz / 1024, 1),
        "aset_gemuk": len(gemuk),
    }
    out = ROOT / "tools" / "budget-results.json"
    out.write_text(json.dumps(catatan, indent=2) + "\n", encoding="utf-8")

    if pelanggaran:
        print(f"\n[ANGGARAN BANGKRUT] {', '.join(pelanggaran)} — buru chunk besar di atas.")
        return 1
    print("\n[ANGGARAN LULUS] Setiap kilobyte punya alasan untuk ada. Hasil: tools/budget-results.json")
    return 0


if __name__ == "__main__":
    sys.exit(main())
