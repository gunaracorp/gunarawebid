#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT LOADING STATES — Day 47 (Roadmap 99 Hari, Fase 5)
=======================================================
Auditor statis untuk kaidah "menunggu punya tata krama" seluruh situs
Gunara. Pasangan dari audit_mikrointeraksi.py (rasa sentuhan) dan
audit_scroll_story.py (kinerja gulir): yang ini menjaga tiga gerbang
loading — skeleton bermerek untuk rute/list, spinner bermerek hanya untuk
proses > 300ms, dan optimistic UI untuk aksi yang cepat.

Enam pengukuran:
  1. CAKUPAN LOADING.TSX   — setiap direktori rute yang memuat page.tsx
     wajib punya loading.tsx (kecuali rute khusus: api, offline). Rute
     tanpa jawaban saat memuat = temuan keras.
  2. AKSESIBILITAS MEMUAT  — setiap loading.tsx wajib memikul
     role="status" (melalui PanggungMemuat) + teks sr-only; pembaca layar
     harus mendengar "memuat", bukan melihat balok diam.
  3. SPINNER BAKU          — `animate-spin` / `Loader2` / `LoaderCircle`
     di TSX di luar spinner-gunara.tsx = temuan keras: semua proses
     > 300ms memakai SpinnerGunara (busur amber bermerek).
  4. SKELETON BAKU         — `animate-pulse` di TSX = temuan keras:
     satu-satunya gerak skeleton adalah `.sk-shimmer` (translateX,
     GPU-only) dari globals.css.
  5. CSS GPU & REDUCED-MOTION — keyframes gn-berkilau/gn-putar dilarang
     menganimasikan properti layout, dan keduanya wajib dimatikan di
     blok prefers-reduced-motion (gerak hilang, tanda tetap tampak).
  6. KONTRAK > 300MS       — form publik (kontak, buletin, login) dan
     komponen CMS yang punya proses server wajib merujuk SpinnerGunara.

Keluaran:
  - Laporan konsol + scripts/loading-results.json (riwayat antar hari).
  - Exit code 1 bila ada temuan keras — audit gagal, bukan catatan.

Cara pakai:  python3 scripts/audit_loading.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
DIR_APP = AKAR / "src" / "app"
DIR_SRC = AKAR / "src"
CSS_GLOBAL = AKAR / "src" / "app" / "globals.css"
JSON_KELUARAN = AKAR / "scripts" / "loading-results.json"

SPINNER_BAKU = "spinner-gunara.tsx"

# Rute yang sengaja tanpa loading.tsx — isinya bukan "menunggu konten".
#  api        — endpoint JSON, bukan halaman
#  offline    — halaman fallback service worker, tidak pernah memuat konten lain
RUTE_KECUALI = {"api", "offline"}

RE_PAGE = re.compile(r"^page\.tsx$")
RE_ANIMATE_SPIN = re.compile(r"animate-spin|\bLoader2\b|\bLoaderCircle\b")
RE_ANIMATE_PULSE = re.compile(r"animate-pulse")
RE_ROLE_STATUS = re.compile(r"role=\"status\"|PanggungMemuat")
RE_KOMPONEN_PROSES = re.compile(
    r"contact-form\.tsx$|form-buletin\.tsx$|login-form\.tsx$|"
    r"media-library\.tsx$|media-picker\.tsx$|post-editor\.tsx$"
)

RE_KEYFRAMES = re.compile(r"@keyframes\s+([\w-]+)\s*\{")
RE_PROPERTI_LAYOUT = re.compile(
    r"\b(width|height|top|left|right|bottom|margin[a-z-]*|padding[a-z-]*|"
    r"gap|font-size|line-height|flex-basis)\b\s*:"
)
KEYFRAMES_LOADING = {"gn-berkilau", "gn-putar"}
KELAS_LOADING_CSS = {".sk-shimmer::after", ".spinner-gunara"}


def isi(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def audit_cakupan() -> tuple[list[dict], list[dict]]:
    """Cek loading.tsx + aksesibilitas untuk semua direktori rute."""
    ada: list[dict] = []
    temuan: list[dict] = []

    dir_rute = sorted(p for p in DIR_APP.rglob("page.tsx") if p.parent.name not in RUTE_KECUALI)
    for page in dir_rute:
        rel = page.parent.relative_to(AKAR)
        loading = page.parent / "loading.tsx"
        if not loading.exists():
            temuan.append({
                "jenis": "RUTE_TANPA_LOADING",
                "berat": "keras",
                "detail": f"{rel}/page.tsx tanpa loading.tsx — ruang kosong menggantung",
            })
            continue
        teks = isi(loading)
        aksesibel = bool(RE_ROLE_STATUS.search(teks))
        if not aksesibel:
            temuan.append({
                "jenis": "LOADING_TANPA_STATUS",
                "berat": "keras",
                "detail": f"{rel}/loading.tsx tanpa role=\"status\"/PanggungMemuat",
            })
        ada.append({"rute": str(rel), "aksesibel": aksesibel})
    return ada, temuan


def audit_spinner_skeleton() -> list[dict]:
    """animate-spin/Loader2 di luar spinner baku & animate-pulse = keras."""
    temuan: list[dict] = []
    berkas_tsx = sorted(DIR_SRC.rglob("*.tsx"))
    for path in berkas_tsx:
        teks = isi(path)
        rel = path.relative_to(AKAR)
        if path.name == SPINNER_BAKU:
            continue
        if RE_ANIMATE_SPIN.search(teks):
            temuan.append({
                "jenis": "SPINNER_LIAR",
                "berat": "keras",
                "detail": f"{rel}: animate-spin/Loader2 di luar SpinnerGunara — ganti ke cincin bermerek",
            })
        if RE_ANIMATE_PULSE.search(teks):
            temuan.append({
                "jenis": "PULSE_LIAR",
                "berat": "keras",
                "detail": f"{rel}: animate-pulse — skeleton wajib memakai .sk-shimmer (translateX, GPU-only)",
            })
    return temuan


def audit_komponen_proses() -> list[dict]:
    """Komponen dengan proses server wajib merujuk SpinnerGunara."""
    temuan: list[dict] = []
    referensi: list[dict] = []
    for path in sorted(DIR_SRC.rglob("*.tsx")):
        if not RE_KOMPONEN_PROSES.search(path.name):
            continue
        teks = isi(path)
        rel = str(path.relative_to(AKAR))
        pakai = "SpinnerGunara" in teks
        referensi.append({"berkas": rel, "spinner_baku": pakai})
        if not pakai:
            temuan.append({
                "jenis": "PROSES_TANPA_SPINNER_BAKU",
                "berat": "keras",
                "detail": f"{rel}: proses > 300ms tanpa SpinnerGunara",
            })
    return referensi, temuan


def audit_css() -> list[dict]:
    """Keyframes loading hanya boleh menganimasikan transform; wajib ada
    guard prefers-reduced-motion untuk kedua kelas loading."""
    teks = isi(CSS_GLOBAL)
    temuan: list[dict] = []

    for m in RE_KEYFRAMES.finditer(teks):
        nama = m.group(1)
        if nama not in KEYFRAMES_LOADING:
            continue
        mulai = m.end()
        dalam = 1
        i = mulai
        while i < len(teks) and dalam > 0:
            if teks[i] == "{":
                dalam += 1
            elif teks[i] == "}":
                dalam -= 1
            i += 1
        blok = teks[mulai : i - 1]
        for p in RE_PROPERTI_LAYOUT.finditer(blok):
            temuan.append({
                "jenis": "KEYFRAMES_LAYOUT",
                "berat": "keras",
                "detail": f"@keyframes {nama} menganimasikan '{p.group(1)}' — hanya transform yang sah",
            })

    # Guard reduced-motion: blok @media harus menyebut kelas & keyframes.
    blok_guard = re.search(r"@media \(prefers-reduced-motion: reduce\) \{(.*?)\n\}", teks, re.DOTALL)
    if not blok_guard:
        temuan.append({
            "jenis": "TANPA_GUARD_REDUCED_MOTION",
            "berat": "keras",
            "detail": "globals.css tanpa blok prefers-reduced-motion",
        })
        return temuan
    g = blok_guard.group(1)
    if "sk-shimmer::after" not in g:
        temuan.append({
            "jenis": "SHIMMER_TAK_DIMATIKAN",
            "berat": "keras",
            "detail": ".sk-shimmer::after tidak dimatikan di prefers-reduced-motion",
        })
    if "spinner-gunara" not in g:
        temuan.append({
            "jenis": "SPINNER_TAK_DIMATIKAN",
            "berat": "keras",
            "detail": ".spinner-gunara tidak dimatikan di prefers-reduced-motion",
        })
    if "gn-berkilau" not in teks.split("@media (prefers-reduced-motion")[0]:
        temuan.append({
            "jenis": "KEYFRAMES_BUKAN_TOKEN",
            "berat": "keras",
            "detail": "keyframes gn-berkilau hilang — gerak skeleton tidak terstandar",
        })
    return temuan


def main() -> int:
    rute, temuan_cakupan = audit_cakupan()
    temuan_sp = audit_spinner_skeleton()
    referensi_proses, temuan_proses = audit_komponen_proses()
    temuan_css = audit_css()

    semua_temuan = temuan_cakupan + temuan_sp + temuan_proses + temuan_css
    keras = sum(1 for t in semua_temuan if t["berat"] == "keras")
    lulus = keras == 0

    print("=" * 72)
    print("AUDIT LOADING STATES — Day 47 · skeleton, spinner & optimistic UI")
    print("=" * 72)

    aksesibel = sum(1 for r in rute if r["aksesibel"])
    print(f"\nCakupan loading.tsx : {len(rute)} rute dilindungi ({aksesibel} aksesibel)")
    print(f"  rute terdaftar    : {', '.join(r['rute'] for r in rute)}")
    for t in temuan_cakupan:
        print(f"        !! {t['jenis']}: {t['detail']}")

    print(f"\nSpinner & skeleton baku: {len(temuan_sp)} temuan")
    for t in temuan_sp:
        print(f"        !! {t['jenis']}: {t['detail']}")

    print(f"\nKontrak proses > 300ms: {len(referensi_proses)} komponen")
    for r in referensi_proses:
        status = "OK" if r["spinner_baku"] else "PATAH"
        print(f"  [{status}] {r['berkas']}")
    for t in temuan_proses:
        print(f"        !! {t['jenis']}: {t['detail']}")

    print(f"\nglobals.css (GPU & reduced-motion): {len(temuan_css)} temuan")
    for t in temuan_css:
        print(f"        !! {t['jenis']}: {t['detail']}")

    print("-" * 72)
    print(f"Total temuan keras: {keras} — hasil: {'LULUS ✔' if lulus else 'GAGAL ✘'}")

    keluaran = {
        "hari": 47,
        "fase": "F5 — Pengalaman Interaktif",
        "hasil": "LULUS" if lulus else "GAGAL",
        "temuan_keras": keras,
        "rute_dilindungi": rute,
        "referensi_proses": referensi_proses,
        "temuan": semua_temuan,
    }
    JSON_KELUARAN.write_text(
        json.dumps(keluaran, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Riwayat tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")
    return 0 if lulus else 1


if __name__ == "__main__":
    sys.exit(main())
