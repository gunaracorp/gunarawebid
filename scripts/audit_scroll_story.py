#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT SCROLL STORYTELLING — Day 46 (Roadmap 99 Hari, Fase 5)
============================================================
Auditor statis untuk kaidah kinerja animasi berbasis gulir seluruh situs
Gunara. Pasangan dari audit_mikrointeraksi.py (rasa) dan budget.py (bobot):
yang ini memastikan setiap piksel yang bergerak mengikuti gulir adalah gerak
yang murah — transform & opacity saja, GPU compositing, tanpa re-layout.

Lima pengukuran:
  1. BERKAS SCROLL-DRIVEN — berkas TSX yang memakai useScroll/useSpring/
     useTransform/useMotionValueEvent dari framer-motion.
  2. GPU-ONLY (ketat)  — pada berkas scroll-driven, semua properti yang
     dianimasikan lewat style={{...}} / animate={{...}} / initial={{...}} /
     whileInView={{...}} pada elemen motion.* WAJIB berada dalam daftar
     putih GPU (opacity + keluarga transform). Properti layout (width,
     height, top, left, margin, padding, ...) = temuan keras.
  3. LAYOUT-BAN (lunak) — berkas motion non-scroll-driven dilarang
     menganimasikan properti layout; properti cat (color, box-shadow, ...)
     masih diizinkan sesuai doktrin Day 45.
  4. CSS TRANSITION/KEYFRAMES — globals.css dilarang men-transisi/meng-
     animasikan properti layout; hanya transform, opacity, warna, bayangan.
  5. KONTRAK SCROLL STORY — komponen dna-scroll-story.tsx wajib memenuhi
     tiga kontrak Day 46: (a) fallback statis tanpa JS (gerbang hidrasi),
     (b) jatuh anggun ke reduced-motion, (c) tinggi trek dalam anggaran
     (300–450vh untuk 9 panggung), plus kelengkapan koreografi 9 huruf
     V→K→A→D→P→S→M→L→E berurutan.

Keluaran:
  - Laporan konsol + scripts/scroll-results.json (riwayat terukur antar hari).
  - Exit code 1 bila ada temuan keras — audit gagal, bukan sekadar catatan.

Cara pakai:  python3 scripts/audit_scroll_story.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
DIR_TSX = AKAR / "src"
CSS_GLOBAL = AKAR / "src" / "app" / "globals.css"
JSON_KELUARAN = AKAR / "scripts" / "scroll-results.json"

KOMPONEN_CERITA = "dna-scroll-story.tsx"

# ── Daftar putih properti GPU untuk berkas scroll-driven ────────────────────
# opacity + keluarga transform (framer-motion menuliskannya sebagai satu
# matriks transform yang dicomposit GPU — nol re-layout, nol re-paint teks).
GPU_WHITELIST = {
    "opacity",
    "scale", "scaleX", "scaleY",
    "translateX", "translateY", "translateZ",
    "x", "y", "z",
    "rotate", "rotateX", "rotateY", "rotateZ",
    "skewX", "skewY",
    "transform", "transformOrigin", "transformTemplate",
}

# Properti layout — menganimasikannya memicu re-layout per frame (temuan keras,
# berlaku untuk SEMUA berkas, scroll-driven maupun bukan).
PROPERTI_LAYOUT = {
    "width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight",
    "top", "left", "right", "bottom", "inset", "insetX", "insetY",
    "margin", "marginTop", "marginBottom", "marginLeft", "marginRight",
    "padding", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight",
    "gap", "rowGap", "columnGap", "fontSize", "lineHeight", "flexBasis",
    "borderWidth", "borderRadius",
}

# Properti cat — diizinkan pada berkas non-scroll-driven (doktrin Day 45:
# transisi warna murah), tetapi tetap dilarang pada berkas scroll-driven.
PROPERTI_CAT = {
    "backgroundColor", "color", "borderColor", "background",
    "boxShadow", "textShadow", "fill", "stroke", "filter", "backdropFilter",
}

RE_IMPORT_MOTION = re.compile(r"from\s+[\"']framer-motion[\"']")
RE_SCROLL_API = re.compile(r"\b(useScroll|useSpring|useTransform|useMotionValueEvent)\s*\(")

# Objek gerak pada elemen motion.*: motion.<Tag ... style={{ ... }} /
# animate={{ ... }} / initial={{ ... }} / whileInView / whileHover / whileTap.
RE_ELEM_MOTION = re.compile(r"\bmotion\.[A-Za-z]+")
RE_OBJ_GERAK = re.compile(
    r"(style|animate|initial|whileInView|whileHover|whileTap|exit)=\{\{"
)


def kunci_dari_objek(isi: str) -> list[str]:
    """Ambil daftar kunci dari isi objek gerak style={{...}}.

    Menangani dua bentuk: `kunci: nilai` (nilai berisi MotionValue, string,
    kurung, tanda kutip) dan shorthand `{ opacity, y }`. Pemisahan entri
    dilakukan pada koma TINGKAT ATAS — koma di dalam [], (), {}, dan string
    dikutip tidak memecah entri, sehingga nilai seperti useTransform(p,
    [a, b], [c, d]) tidak salah dibaca sebagai kunci.
    """
    entri: list[str] = []
    dalam = 0
    kuot: str | None = None
    mulai = 0
    for i, ch in enumerate(isi):
        if kuot:
            if ch == kuot and (i == 0 or isi[i - 1] != "\\"):
                kuot = None
            continue
        if ch in "'\"`":
            kuot = ch
        elif ch in "[{(":
            dalam += 1
        elif ch in "]})":
            dalam -= 1
        elif ch == "," and dalam == 0:
            entri.append(isi[mulai:i])
            mulai = i + 1
    entri.append(isi[mulai:])

    kunci: list[str] = []
    for e in entri:
        e = e.strip()
        if not e:
            continue
        kunci.append(e.split(":", 1)[0].strip() if ":" in e else e)
    return kunci

# CSS: transisi & animasi properti layout dilarang di globals.css.
RE_CSS_TRANSISI = re.compile(r"transition(?:-property)?\s*:\s*([^;]+);")
RE_CSS_ANIMASI = re.compile(r"@keyframes\s+([\w-]+)\s*\{")
RE_PROPERTI_CSS = re.compile(
    r"\b(width|height|top|left|right|bottom|margin[a-z-]*|padding[a-z-]*|gap|"
    r"font-size|line-height|flex-basis)\b\s*:"
)

# ── Kontrak komponen cerita ──────────────────────────────────────────────────
RE_GERBANG_HIDRASI = re.compile(r"hydrated")
RE_USE_REDUCED = re.compile(r"useReducedMotion")
RE_STATIC = re.compile(r"StaticStory")
RE_TINGGI_TREK = re.compile(r"TINGGI_TREK_VH\s*=\s*(\d+)")
RE_URUTAN_DNA = re.compile(r"[\"']V[\"'].*?[\"']K[\"'].*?[\"']A[\"'].*?[\"']D[\"']"
                           r".*?[\"']P[\"'].*?[\"']S[\"'].*?[\"']M[\"'].*?[\"']L[\"'].*?[\"']E[\"']",
                           re.DOTALL)


def ambil_isi_berkas(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def ekstrak_objek_gerak(teks: str) -> list[tuple[str, str]]:
    """Kembalikan daftar (properti_sumber, isi_objek) dari style/animate/...={{...}}.

    Pencarian objek hanya dilakukan pada rentang baris yang mengandung
    elemen motion.* — objek pada elemen div/span biasa (mis. style statis)
    tidak ikut dinilai, karena nilainya tetap, bukan animasi.
    """
    hasil: list[tuple[str, str]] = []
    for blok in re.finditer(r"<motion\.[A-Za-z]+[^>]*>", teks, re.DOTALL):
        potongan = blok.group(0)
        for m in RE_OBJ_GERAK.finditer(potongan):
            mulai = m.end()
            dalam = 1
            i = mulai
            while i < len(potongan) and dalam > 0:
                if potongan[i] == "{":
                    dalam += 1
                elif potongan[i] == "}":
                    dalam -= 1
                i += 1
            hasil.append((m.group(1), potongan[mulai : i - 1]))
    return hasil


def audit_berkas_tsx(path: Path, scroll_driven: bool) -> dict:
    teks = ambil_isi_berkas(path)
    temuan: list[dict] = []
    kunci_dipakai: set[str] = set()
    objek_gerak = ekstrak_objek_gerak(teks)

    for sumber, isi in objek_gerak:
        for kunci in kunci_dari_objek(isi):
            kunci_dipakai.add(kunci)
            if kunci in PROPERTI_LAYOUT:
                temuan.append({
                    "jenis": "LAYOUT_ANIMASI",
                    "berat": "keras",
                    "detail": f"properti layout '{kunci}' dianimasikan pada {sumber}= {{{{...}}}}",
                })
            elif scroll_driven and kunci not in GPU_WHITELIST:
                temuan.append({
                    "jenis": "BUKAN_GPU",
                    "berat": "keras",
                    "detail": f"properti '{kunci}' di luar daftar putih GPU pada {sumber}= {{{{...}}}}",
                })

    return {
        "berkas": str(path.relative_to(AKAR)),
        "scroll_driven": scroll_driven,
        "jumlah_objek_gerak": len(objek_gerak),
        "properti": sorted(kunci_dipakai),
        "temuan": temuan,
    }


def audit_css(path: Path) -> dict:
    teks = ambil_isi_berkas(path)
    temuan: list[dict] = []

    for m in RE_CSS_TRANSISI.finditer(teks):
        nilai = m.group(1)
        # Nilai transisi berbentuk "properti durasi kurva" — cek token pertama
        # tiap properti (dipisah koma) terhadap properti layout.
        for prop in nilai.split(","):
            nama = prop.strip().split()[0] if prop.strip() else ""
            if RE_PROPERTI_CSS.match(nama + ":"):
                temuan.append({
                    "jenis": "CSS_LAYOUT_TRANSISI",
                    "berat": "keras",
                    "detail": f"globals.css men-transisi properti layout '{nama}'",
                })

    for m in RE_CSS_ANIMASI.finditer(teks):
        nama_kf = m.group(1)
        # Ambil isi keyframes hingga kurung tutup penyeimbang.
        mulai = m.end()
        dalam = 1
        i = mulai
        while i < len(teks) and dalam > 0:
            if teks[i] == "{":
                dalam += 1
            elif teks[i] == "}":
                dalam -= 1
            i += 1
        isi = teks[mulai : i - 1]
        for p in RE_PROPERTI_CSS.finditer(isi):
            temuan.append({
                "jenis": "CSS_KEYFRAMES_LAYOUT",
                "berat": "keras",
                "detail": f"@keyframes {nama_kf} menganimasikan properti layout '{p.group(1)}'",
            })

    return {
        "berkas": str(path.relative_to(AKAR)),
        "temuan": temuan,
    }


def audit_kontrak_cerita(path: Path) -> dict:
    teks = ambil_isi_berkas(path)
    temuan: list[dict] = []

    if not RE_USE_REDUCED.search(teks):
        temuan.append({"jenis": "TANPA_REDUCED_MOTION", "berat": "keras",
                       "detail": "useReducedMotion tidak ditemukan — kontrak aksesibilitas patah"})
    if not (RE_GERBANG_HIDRASI.search(teks) and RE_STATIC.search(teks)):
        temuan.append({"jenis": "TANPA_FALLBACK_STATIS", "berat": "keras",
                       "detail": "gerbang hidrasi / StaticStory tidak ditemukan — tanpa JS konten hilang"})

    m = RE_TINGGI_TREK.search(teks)
    if not m:
        temuan.append({"jenis": "TREK_TAK_TERUKUR", "berat": "keras",
                       "detail": "konstanta TINGGI_TREK_VH tidak ditemukan"})
        tinggi = None
    else:
        tinggi = int(m.group(1))
        if not (300 <= tinggi <= 450):
            temuan.append({"jenis": "TREK_DI_LUAR_ANGGARAN", "berat": "keras",
                           "detail": f"tinggi trek {tinggi}vh di luar anggaran 300–450vh"})

    if not RE_URUTAN_DNA.search(teks):
        temuan.append({"jenis": "KOREOGRAFI_TAK_LENGKAP", "berat": "keras",
                       "detail": "urutan 9 huruf V→K→A→D→P→S→M→L→E tidak berurutan/lengkap"})

    jumlah_panggung = len(re.findall(r"\bkey:\s*[\"'][VKADPSMLE][\"']", teks))
    if jumlah_panggung != 9:
        temuan.append({"jenis": "PANGGUNG_TAK_SEMBILAN", "berat": "keras",
                       "detail": f"jumlah panggung {jumlah_panggung} ≠ 9"})

    return {
        "berkas": str(path.relative_to(AKAR)),
        "tinggi_trek_vh": tinggi,
        "jumlah_panggung": jumlah_panggung,
        "kontrak": {
            "reduced_motion": bool(RE_USE_REDUCED.search(teks)),
            "fallback_statis_tanpa_js": bool(RE_GERBANG_HIDRASI.search(teks) and RE_STATIC.search(teks)),
            "gpu_only": None,  # diisi dari hasil audit berkas
        },
        "temuan": temuan,
    }


def main() -> int:
    berkas_tsx = sorted(DIR_TSX.rglob("*.tsx"))
    berkas_scroll: list[dict] = []
    berkas_biasa: list[dict] = []
    temuan_keras = 0

    for path in berkas_tsx:
        teks = ambil_isi_berkas(path)
        if "framer-motion" not in teks:
            continue
        scroll_driven = bool(RE_SCROLL_API.search(teks))
        hasil = audit_berkas_tsx(path, scroll_driven)
        if scroll_driven:
            berkas_scroll.append(hasil)
        else:
            berkas_biasa.append(hasil)
        temuan_keras += sum(1 for t in hasil["temuan"] if t["berat"] == "keras")

    hasil_css = audit_css(CSS_GLOBAL)
    temuan_keras += sum(1 for t in hasil_css["temuan"] if t["berat"] == "keras")

    komponen = DIR_TSX / "components" / "gunara" / KOMPONEN_CERITA
    hasil_cerita: dict | None = None
    if komponen.exists():
        hasil_cerita = audit_kontrak_cerita(komponen)
        berkas_terkait = next(
            (b for b in berkas_scroll if b["berkas"].endswith(KOMPONEN_CERITA)), None
        )
        gpu_ok = bool(berkas_terkait and not berkas_terkait["temuan"])
        hasil_cerita["kontrak"]["gpu_only"] = gpu_ok
        if not gpu_ok:
            hasil_cerita["temuan"].append(
                {"jenis": "GPU_ONLY_GAGAL", "berat": "keras",
                 "detail": "komponen cerita menganimasikan properti di luar daftar putih GPU"})
        temuan_keras += sum(1 for t in hasil_cerita["temuan"] if t["berat"] == "keras")
    else:
        temuan_keras += 1

    total_binding = sum(b["jumlah_objek_gerak"] for b in berkas_scroll + berkas_biasa)
    lulus = temuan_keras == 0

    print("=" * 72)
    print("AUDIT SCROLL STORYTELLING — Day 46 · GPU-only & fallback statis")
    print("=" * 72)
    print(f"\nBerkas scroll-driven (useScroll/useSpring/useTransform): {len(berkas_scroll)}")
    for b in berkas_scroll:
        status = "LULUS" if not b["temuan"] else "GAGAL"
        print(f"  [{status}] {b['berkas']}  — {b['jumlah_objek_gerak']} objek gerak, "
              f"properti: {', '.join(b['properti']) or '-'}")
        for t in b["temuan"]:
            print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"\nBerkas motion lain (aturan layout-ban lunak): {len(berkas_biasa)}")
    for b in berkas_biasa:
        status = "LULUS" if not b["temuan"] else "GAGAL"
        print(f"  [{status}] {b['berkas']}")
        for t in b["temuan"]:
            print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"\nglobals.css: {len(hasil_css['temuan'])} temuan")
    for t in hasil_css["temuan"]:
        print(f"        !! {t['jenis']}: {t['detail']}")

    if hasil_cerita:
        k = hasil_cerita["kontrak"]
        print("\nKontrak Scroll Story (dna-scroll-story.tsx):")
        print(f"  fallback statis tanpa JS : {'OK' if k['fallback_statis_tanpa_js'] else 'PATAH'}")
        print(f"  reduced-motion → statis  : {'OK' if k['reduced_motion'] else 'PATAH'}")
        print(f"  animasi GPU-only         : {'OK' if k['gpu_only'] else 'PATAH'}")
        print(f"  tinggi trek              : {hasil_cerita['tinggi_trek_vh']}vh (anggaran 300–450vh)")
        print(f"  panggung narasi          : {hasil_cerita['jumlah_panggung']}/9")
        for t in hasil_cerita["temuan"]:
            print(f"        !! {t['jenis']}: {t['detail']}")

    print("-" * 72)
    print(f"Total temuan keras: {temuan_keras} — hasil: {'LULUS ✔' if lulus else 'GAGAL ✘'}")

    keluaran = {
        "hari": 46,
        "fase": "F5 — Pengalaman Interaktif",
        "hasil": "LULUS" if lulus else "GAGAL",
        "temuan_keras": temuan_keras,
        "jumlah_binding_gerak": total_binding,
        "berkas_scroll_driven": berkas_scroll,
        "berkas_motion_lain": berkas_biasa,
        "globals_css": hasil_css,
        "kontrak_cerita": hasil_cerita,
    }
    JSON_KELUARAN.write_text(
        json.dumps(keluaran, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Riwayat tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")
    return 0 if lulus else 1


if __name__ == "__main__":
    sys.exit(main())
