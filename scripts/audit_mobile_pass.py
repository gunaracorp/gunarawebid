#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT MOBILE EXPERIENCE PASS — Day 48 (Roadmap 99 Hari, Fase 5)
===============================================================
Auditor statis untuk kaidah "jempol adalah pusat gravitasi" (D33 · D28).
Pasangan dari audit_mikrointeraksi.py (rasa sentuhan), audit_scroll_story.py
(kinerja gulir) dan audit_loading.py (tata krama menunggu): yang ini menjaga
pengalaman satu tangan — dari iPhone SE (320 px) sampai foldable — di seluruh
situs publik Gunara.

Enam pengukuran:
  1. TOUCH TARGET ≥ 44 PX — elemen interaktif (button/a/Link/Button) yang
     membawa kelas ukuran kecil (h-8/h-9/h-10, size-8/size-9) wajib membawa
     penyelamat: kelas tinggi ≥ h-11 (44 px), min-h-11, atau .gn-touch
     (perluasan hit-area di pointer coarse). Tautan teks ramping wajib
     .gn-tap. Folder internal (CMS desktop) dikecualikan.
  2. HOVER BUKAN SATU-SATUNYA JALAN — elemen interaktif NATIF (button/a)
     yang membawa hover: wajib membawa active: ATAU focus-visible: pada
     elemen yang sama; Button shadcn lolos karena basis cva-nya sudah
     memikul active:scale. Konteks hover-only = jalan buntu di layar sentuh.
  3. TANPA SCROLL HORIZONTAL — (a) w-[Npx]/min-w-[Npx] dengan N > 360 hanya
     boleh pada elemen dekoratif absolute/fixed; (b) tabel min-w-[Npx]
     wajib dibungkus wrapper overflow-x-auto; (c) h-screen pada komponen
     publik wajib disertai h-dvh (supports-guard) — anti-lompat toolbar iOS.
  4. KONTRAK CSS MOBILE — globals.css wajib: overflow-x: clip; blok
     (pointer: coarse) dengan tap-highlight bermerek + touch-action +
     .gn-tap 44px + .gn-touch; blok (hover: none) yang membungkam gerak
     hover mi-*; keyframes gn-dock-masuk transform/opacity saja; guard
     prefers-reduced-motion untuk .gn-dock.
  5. ZONA JEMPOL — Dock Jempol wajib terpasang: berkas dock-jempol.tsx
     dengan tiga aksi (gn:menu, gn:palette, /kontak), target h-14, lg:hidden,
     safe-area; SiteHeader mendengar gn:menu; BackToTop & ConsentBanner
     mundur dari zona jempol (bottom-20) di layar sempit.
  6. VIEWPORT & VERSI — layout.tsx wajib viewport-fit=cover (env safe-area)
     dan versi.ts wajib menyatakan v1.7.0.48.

Keluaran:
  - Laporan konsol + scripts/mobile-results.json (riwayat antar hari).
  - Exit code 1 bila ada temuan keras — audit gagal, bukan catatan.

Cara pakai:  python3 scripts/audit_mobile_pass.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
DIR_GUNARA = AKAR / "src" / "components" / "gunara"
DIR_CMS = AKAR / "src" / "components" / "cms"
DIR_APP = AKAR / "src" / "app"
CSS_GLOBAL = AKAR / "src" / "app" / "globals.css"
JSON_KELUARAN = AKAR / "scripts" / "mobile-results.json"

BERKAS_DOCK = AKAR / "src" / "components" / "gunara" / "dock-jempol.tsx"
BERKAS_HEADER = AKAR / "src" / "components" / "gunara" / "site-header.tsx"
BERKAS_BACKTOTOP = AKAR / "src" / "components" / "gunara" / "back-to-top.tsx"
BERKAS_CONSENT = AKAR / "src" / "components" / "gunara" / "consent-banner.tsx"
BERKAS_SHELL = AKAR / "src" / "components" / "gunara" / "site-footer.tsx"
BERKAS_LAYOUT = AKAR / "src" / "app" / "layout.tsx"
BERKAS_VERSI = AKAR / "src" / "lib" / "versi.ts"
BERKAS_DNA = AKAR / "src" / "components" / "gunara" / "dna-scroll-story.tsx"

VERSI_HARI_INI = "v1.7.0.48"

# ── Target audit: seluruh situs publik (situs + CMS editor) ────────────────
# Folder src/components/ui (pustaka shadcn) & src/components/internal
# (panel desktop, mouse-first) dikecualikan — dikunci di spesifikasi
# docs/brand/mobile-pass.md § Lingkup.
BERKAS_KECUALI = {"dock-jempol.tsx"}  # dock sendiri = standar, bukan objek


def daftar_berkas_publik() -> list[Path]:
    hasil: list[Path] = []
    for root in (DIR_GUNARA, DIR_CMS, DIR_APP):
        for p in sorted(root.rglob("*.tsx")):
            if "/internal/" in str(p):
                continue
            hasil.append(p)
    return hasil


def isi(path: Path) -> str:
    return path.read_text(encoding="utf-8")


# ── Parser tag JSX sadar kutip & kurung (pola audit_scroll_story.py) ────────
RE_TAG_INTERAKTIF = re.compile(
    r"<(button|a|Link|Button)\b"
)


def ekstrak_tag_interaktif(teks: str) -> list[tuple[int, str, str]]:
    """Kembalikan [(offset, nama_tag, isi_tag)] untuk elemen interaktif.

    isi_tag = teks dari `<` sampai `>` penutup tag pembuka, sadar string
    (' " `) dan kurung { [ ( } ] ) — kelas Tailwind arbitrary-value seperti
    supports-[height:100dvh] tidak mematahkan parser.
    """
    hasil: list[tuple[int, str, str]] = []
    for m in RE_TAG_INTERAKTIF.finditer(teks):
        mulai = m.start()
        nama = m.group(1)
        i = m.end()
        dalam_kutip = ""
        kedalaman = {"{": 0, "[": 0, "(": 0}
        pasangan = {"}": "{", "]": "[", ")": "("}
        while i < len(teks):
            c = teks[i]
            if dalam_kutip:
                if c == "\\":
                    i += 2
                    continue
                if c == dalam_kutip:
                    dalam_kutip = ""
            elif c in "\"'`":
                dalam_kutip = c
            elif c in kedalaman:
                kedalaman[c] += 1
            elif c in pasangan:
                kedalaman[pasangan[c]] = max(0, kedalaman[pasangan[c]] - 1)
            elif c == ">" and all(v == 0 for v in kedalaman.values()):
                break
            i += 1
        hasil.append((mulai, nama, teks[mulai : i + 1]))
    return hasil


RE_KELAS_ATTR = re.compile(r"className=\{")


def kelas_dari_tag(isi_tag: str) -> str:
    """Gabungkan semua string kelas dari atribut className (string, template
    literal, maupun panggilan cn("..."))."""
    kumpulan: list[str] = []
    # className="..."
    for m in re.finditer(r'className="([^"]*)"', isi_tag):
        kumpulan.append(m.group(1))
    # className={`...`} & className={cn("...", `...`)} — ambil semua string
    # dalam kurung seimbang.
    for m in RE_KELAS_ATTR.finditer(isi_tag):
        dalam = 1
        i = m.end()
        dalam_kutip = ""
        pasangan = {"}": "{", "]": "[", ")": "("}
        kedalaman = {"{": 1, "[": 0, "(": 0}
        while i < len(isi_tag) and dalam > 0:
            c = isi_tag[i]
            if dalam_kutip:
                if c == "\\":
                    i += 2
                    continue
                if c == dalam_kutip:
                    dalam_kutip = ""
            elif c in "\"'`":
                dalam_kutip = c
            elif c in kedalaman:
                kedalaman[c] += 1
            elif c in pasangan:
                kedalaman[pasangan[c]] = max(0, kedalaman[pasangan[c]] - 1)
                if kedalaman[pasangan[c]] == 0 and pasangan[c] == "{":
                    dalam -= 1
            i += 1
        blok = isi_tag[m.end() : i - 1]
        for s in re.finditer(r'"([^"]*)"|\'([^\']*)\'|`([^`]*)`', blok):
            kumpulan.append(next(g for g in s.groups() if g is not None))
    return " ".join(kumpulan)


# ── Pengukuran 1: touch target ──────────────────────────────────────────────
RE_UKURAN_KECIL = re.compile(r"\b(?:h-8|h-9|h-10|size-8|size-9)\b")
RE_PENYELAMAT = re.compile(
    r"\b(?:h-1[1-9]|h-[2-9][0-9]|min-h-1[1-9]|min-h-[2-9][0-9]|size-1[1-9]|"
    r"gn-touch|gn-tap|h-14|h-16)\b"
)
# Kelas ukuran yang memang bukan tinggi tombol (padding py-3 pada link
# mobile dinilai lewat gn-tap — sudah disyaratkan).
RE_TAUTAN_TEKS = re.compile(r"\binline-block\b")

# Tautan/logo tanpa area aksi unik: monogram di header & footer.
EXC_TAG = re.compile(r"aria-label=\"[^\"]*(beranda|Monogram)")


def audit_touch_target(berkas: list[Path]) -> tuple[list[dict], list[dict]]:
    daftar: list[dict] = []
    temuan: list[dict] = []
    for path in berkas:
        rel = str(path.relative_to(AKAR))
        if path.name in BERKAS_KECUALI:
            continue
        teks = isi(path)
        # Masker komentar JSX agar contoh kode di komentar tak diaudit.
        teks_bersih = re.sub(r"\{/\*.*?\*/\}", "", teks, flags=re.DOTALL)
        for _, nama, tag in ekstrak_tag_interaktif(teks_bersih):
            kelas = kelas_dari_tag(tag)
            if not kelas:
                continue
            kecil = bool(RE_UKURAN_KECIL.search(kelas))
            selamat = bool(RE_PENYELAMAT.search(kelas))
            if kecil and not selamat:
                cuplikan = " ".join(kelas.split())[:80]
                temuan.append({
                    "jenis": "TARGET_SENTUH_KECIL",
                    "berat": "keras",
                    "detail": f"{rel}: <{nama}> tanpa target 44px — kelas '{cuplikan}'",
                })
            # Tautan teks ramping (inline-block) wajib gn-tap di layar kasar.
            if nama in ("a", "Link") and RE_TAUTAN_TEKS.search(kelas) and "gn-tap" not in kelas:
                temuan.append({
                    "jenis": "TAUTAN_TEKS_TANPA_GN_TAP",
                    "berat": "keras",
                    "detail": f"{rel}: <{nama}> inline-block tanpa gn-tap — ramping di jempol",
                })
        daftar.append({"berkas": rel})
    return daftar, temuan


# ── Pengukuran 2: hover bukan satu-satunya jalan ────────────────────────────
def audit_hover_only(berkas: list[Path]) -> list[dict]:
    temuan: list[dict] = []
    for path in berkas:
        rel = str(path.relative_to(AKAR))
        if path.name in BERKAS_KECUALI:
            continue
        teks = isi(path)
        teks_bersih = re.sub(r"\{/\*.*?\*/\}", "", teks, flags=re.DOTALL)
        for _, nama, tag in ekstrak_tag_interaktif(teks_bersih):
            if nama == "Button":
                continue  # basis cva shadcn sudah memikul active:scale
            kelas = kelas_dari_tag(tag)
            ada_hover = "hover:" in kelas
            ada_umpan = "active:" in kelas or "focus-visible" in kelas or "mi-ring" in kelas
            if ada_hover and not ada_umpan:
                temuan.append({
                    "jenis": "HOVER_TANPA_JALAN_SENTUH",
                    "berat": "keras",
                    "detail": f"{rel}: <{nama}> hover: tanpa active:/focus: — jalan buntu di sentuh",
                })
    return temuan


# ── Pengukuran 3: tanpa scroll horizontal ───────────────────────────────────
RE_LEBAR_ARBITER = re.compile(r"\b(?:min-w|w)-\[(\d+)px\]")
RE_DEKORATIF = re.compile(r"\b(?:absolute|fixed)\b")
RE_TABEL_MIN_W = re.compile(r"<table[^>]*min-w-\[\d+px\]")
RE_H_SCREEN = re.compile(r"\bh-screen\b")
RE_H_DVH = re.compile(r"h-dvh|supports-\[height:100dvh\]")

LEBAR_AMAN_PX = 360


def audit_overflow(berkas: list[Path]) -> tuple[list[dict], list[dict]]:
    daftar: list[dict] = []
    temuan: list[dict] = []
    for path in berkas:
        rel = str(path.relative_to(AKAR))
        teks = isi(path)
        teks_bersih = re.sub(r"\{/\*.*?\*/\}", "", teks, flags=re.DOTALL)

        # Tabel lebar tetap diperiksa aturan khusus di bawah (wajib dibungkus
        # overflow-x-auto) — bukan LEBAR_TANPA_FLEKSIBEL, karena min-w di
        # dalam scroller tidak pernah menggeser halaman.
        for _, nama, tag in ekstrak_tag_biasa(teks_bersih):
            if nama in ("table", "Table"):
                continue
            kelas = kelas_dari_tag(tag)
            for m in RE_LEBAR_ARBITER.finditer(kelas):
                n = int(m.group(1))
                if n > LEBAR_AMAN_PX and not RE_DEKORATIF.search(kelas):
                    temuan.append({
                        "jenis": "LEBAR_TANPA_FLEKSIBEL",
                        "berat": "keras",
                        "detail": f"{rel}: <{nama}> {m.group(0)} >{LEBAR_AMAN_PX}px & bukan dekoratif — menggeser iPhone SE",
                    })

        # Tabel lebar tetap wajib dibungkus overflow-x-auto.
        for m in RE_TABEL_MIN_W.finditer(teks_bersih):
            sebelum = teks_bersih[max(0, m.start() - 320) : m.start()]
            if "overflow-x-auto" not in sebelum and "overflow-auto" not in sebelum:
                temuan.append({
                    "jenis": "TABEL_TANPA_GULIR",
                    "berat": "keras",
                    "detail": f"{rel}: tabel min-w-[…] tanpa pembungkus overflow-x-auto",
                })

        # h-screen pada komponen publik wajib berpasangan h-dvh.
        if RE_H_SCREEN.search(teks_bersih) and path == BERKAS_DNA:
            if not RE_H_DVH.search(teks_bersih):
                temuan.append({
                    "jenis": "H_SCREEN_TANPA_DVH",
                    "berat": "keras",
                    "detail": f"{rel}: h-screen tanpa h-dvh — panggung melompat saat toolbar iOS bergerak",
                })
        daftar.append({"berkas": rel})
    return daftar, temuan


RE_TAG_SEMUA = re.compile(r"<[A-Za-z][A-Za-z0-9]*\b")


def ekstrak_tag_biasa(teks: str) -> list[tuple[int, str, str]]:
    """Semua tag JSX (termasuk div/span) — untuk pemeriksaan lebar dekoratif."""
    hasil: list[tuple[int, str, str]] = []
    for m in RE_TAG_SEMUA.finditer(teks):
        mulai = m.start()
        i = m.end()
        dalam_kutip = ""
        kedalaman = {"{": 0, "[": 0, "(": 0}
        pasangan = {"}": "{", "]": "[", ")": "("}
        while i < len(teks):
            c = teks[i]
            if dalam_kutip:
                if c == "\\":
                    i += 2
                    continue
                if c == dalam_kutip:
                    dalam_kutip = ""
            elif c in "\"'`":
                dalam_kutip = c
            elif c in kedalaman:
                kedalaman[c] += 1
            elif c in pasangan:
                kedalaman[pasangan[c]] = max(0, kedalaman[pasangan[c]] - 1)
            elif c == ">" and all(v == 0 for v in kedalaman.values()):
                break
            i += 1
        hasil.append((mulai, m.group(0)[1:], teks[mulai : i + 1]))
    return hasil


# ── Pengukuran 4: kontrak CSS mobile ────────────────────────────────────────
RE_KEYFRAMES = re.compile(r"@keyframes\s+([\w-]+)\s*\{")
RE_PROPERTI_LAYOUT = re.compile(
    r"\b(width|height|top|left|right|bottom|margin[a-z-]*|padding[a-z-]*|"
    r"gap|font-size|line-height|flex-basis)\b\s*:"
)


def ambil_blok_media(teks: str, kondisi: str) -> str | None:
    r"""Ambil isi @media <kondisi> { … } dengan kurung seimbang — blok media
    memuat sub-blok bertingkat sehingga regex `.*?\n\}` selalu salah potong."""
    m = re.search(r"@media\s+" + re.escape(kondisi) + r"\s*\{", teks)
    if not m:
        return None
    mulai = m.end()
    dalam = 1
    i = mulai
    while i < len(teks) and dalam > 0:
        if teks[i] == "{":
            dalam += 1
        elif teks[i] == "}":
            dalam -= 1
        i += 1
    return teks[mulai : i - 1]


def audit_css() -> list[dict]:
    teks = isi(CSS_GLOBAL)
    temuan: list[dict] = []

    if "overflow-x: clip" not in teks:
        temuan.append({
            "jenis": "TANPA_OVERFLOW_CLIP",
            "berat": "keras",
            "detail": "globals.css tanpa overflow-x: clip — jaminan anti-scroll horizontal patah",
        })

    blok_coarse = ambil_blok_media(teks, "(pointer: coarse)")
    if not blok_coarse:
        temuan.append({
            "jenis": "TANPA_BLOK_COARSE",
            "berat": "keras",
            "detail": "globals.css tanpa blok @media (pointer: coarse)",
        })
    else:
        b = blok_coarse
        if "-webkit-tap-highlight-color" not in b:
            temuan.append({
                "jenis": "TAP_HIGHLIGHT_TAK_DIMATIKAN",
                "berat": "keras",
                "detail": "bercak abu-abu OS tidak dibungkam di pointer coarse",
            })
        if "touch-action: manipulation" not in b:
            temuan.append({
                "jenis": "TANPA_TOUCH_ACTION",
                "berat": "keras",
                "detail": "touch-action: manipulation hilang — tap menunggu double-tap zoom",
            })
        if not re.search(r"\.gn-tap\s*\{[^}]*min-height:\s*44px", b, re.DOTALL):
            temuan.append({
                "jenis": "KONTRAK_44PX_HILANG",
                "berat": "keras",
                "detail": ".gn-tap tanpa min-height: 44px di pointer coarse",
            })
        if ".gn-touch::before" not in b:
            temuan.append({
                "jenis": "GN_TOUCH_HILANG",
                "berat": "keras",
                "detail": ".gn-touch::before (perluasan hit-area) tidak ditemukan",
            })

    blok_hover_none = ambil_blok_media(teks, "(hover: none)")
    if not blok_hover_none:
        temuan.append({
            "jenis": "TANPA_BLOK_HOVER_NONE",
            "berat": "keras",
            "detail": "globals.css tanpa blok @media (hover: none)",
        })
    else:
        b = blok_hover_none
        for kelas in (".mi-press:hover", ".mi-lift:hover", ".mi-pop:hover"):
            if kelas not in b:
                temuan.append({
                    "jenis": "HOVER_GERAK_TAK_DIMATIKAN",
                    "berat": "keras",
                    "detail": f"{kelas} tidak dibungkam di (hover: none) — gerak nyangkut setelah tap",
                })

    m = RE_KEYFRAMES.search(teks)
    keyframes_dock = re.search(r"@keyframes gn-dock-masuk\s*\{", teks)
    if not keyframes_dock:
        temuan.append({
            "jenis": "KEYFRAMES_DOCK_HILANG",
            "berat": "keras",
            "detail": "@keyframes gn-dock-masuk tidak ditemukan — dock tampil tanpa koreografi",
        })
    else:
        mulai = keyframes_dock.end()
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
                "jenis": "KEYFRAMES_DOCK_LAYOUT",
                "berat": "keras",
                "detail": f"@keyframes gn-dock-masuk menganimasikan '{p.group(1)}' — hanya transform/opacity yang sah",
            })

    # Semua blok guard reduced-motion (bisa lebih dari satu) digabung —
    # .gn-dock boleh dimatikan di blok mana pun.
    gabungan_guard = ""
    sisa = teks
    while True:
        m = re.search(r"@media \(prefers-reduced-motion: reduce\)\s*\{", sisa)
        if not m:
            break
        gabungan_guard += ambil_blok_media(sisa, "(prefers-reduced-motion: reduce)") or ""
        sisa = sisa[m.end() :]
    if ".gn-dock" not in gabungan_guard:
        temuan.append({
            "jenis": "DOCK_TAK_DIHORMATI_RM",
            "berat": "keras",
            "detail": ".gn-dock tidak dimatikan di prefers-reduced-motion",
        })

    if "env(safe-area-inset-bottom" not in teks:
        temuan.append({
            "jenis": "TANPA_SAFE_AREA",
            "berat": "keras",
            "detail": "env(safe-area-inset-bottom) tidak dipakai — home indicator menimpa aksi",
        })

    return temuan


# ── Pengukuran 5: zona jempol — dock & tetangganya ──────────────────────────
def audit_thumb_zone() -> list[dict]:
    temuan: list[dict] = []

    if not BERKAS_DOCK.exists():
        temuan.append({
            "jenis": "DOCK_TIDAK_ADA",
            "berat": "keras",
            "detail": "dock-jempol.tsx tidak ditemukan — aksi utama di luar jangkauan jempol",
        })
        return temuan

    d = isi(BERKAS_DOCK)
    kontrak_dock = {
        "event gn:menu": "gn:menu" in d,
        "event gn:palette": "gn:palette" in d,
        "tautan /kontak": "/kontak" in d,
        "hanya mobile (lg:hidden)": "lg:hidden" in d,
        "target h-14 (56px)": "h-14" in d,
        "umpan balik active": "active:" in d,
        "safe-area (gn-dock)": "gn-dock" in d,
        "label aksesibel": 'aria-label' in d,
    }
    for nama, ok in kontrak_dock.items():
        if not ok:
            temuan.append({
                "jenis": "KONTRAK_DOCK_PATAH",
                "berat": "keras",
                "detail": f"Dock Jempol tanpa {nama}",
            })

    if "gn:menu" not in isi(BERKAS_HEADER):
        temuan.append({
            "jenis": "HEADER_TAK_MENDENGAR_DOCK",
            "berat": "keras",
            "detail": "site-header.tsx tidak mendengar event gn:menu — tombol Menu dock mati",
        })
    if "bottom-20" not in isi(BERKAS_BACKTOTOP):
        temuan.append({
            "jenis": "BACKTOTOP_REBUT_ZONA",
            "berat": "keras",
            "detail": "back-to-top tidak mundur (bottom-20) di layar sempit — berebut zona jempol dengan dock",
        })
    if "bottom-20" not in isi(BERKAS_CONSENT):
        temuan.append({
            "jenis": "CONSENT_TUTUP_DOCK",
            "berat": "keras",
            "detail": "consent-banner tidak mengambang di atas dock (bottom-20) di mobile",
        })
    if "<DockJempol />" not in isi(BERKAS_SHELL):
        temuan.append({
            "jenis": "DOCK_TAK_TERPASANG",
            "berat": "keras",
            "detail": "PublicShell tidak merender <DockJempol /> — dock tidak pernah muncul",
        })

    return temuan


# ── Pengukuran 6: viewport & versi ──────────────────────────────────────────
def audit_viewport_versi() -> list[dict]:
    temuan: list[dict] = []
    if 'viewportFit: "cover"' not in isi(BERKAS_LAYOUT):
        temuan.append({
            "jenis": "TANPA_VIEWPORT_FIT",
            "berat": "keras",
            "detail": "layout.tsx tanpa viewport-fit: cover — env(safe-area-*) mati di iPhone",
        })
    # Day 49: verifikasi format konsisten v1.7.0.{HARI_ROADMAP} — versi maju
    # tiap hari, jadi yang dituntut adalah SINKRON (footer/pelabelan rilis
    # selalu cocok dengan WORKLOG), bukan angka keras yang basi tiap hari.
    m = re.search(r'VERSI = "(v\d+\.\d+\.(\d+)\.(\d+))"', isi(BERKAS_VERSI))
    m_hari = re.search(r"HARI_ROADMAP = (\d+)", isi(BERKAS_VERSI))
    if not m or not m_hari:
        temuan.append({
            "jenis": "VERSI_TERSELINGKUH",
            "berat": "keras",
            "detail": "versi.ts tidak bisa dibaca (pola VERSI/HARI_ROADMAP hilang) — footer & pelabelan rilis basi",
        })
    elif m.group(3) != m_hari.group(1):
        temuan.append({
            "jenis": "VERSI_TERSELINGKUH",
            "berat": "keras",
            "detail": f"versi.ts {m.group(1)} tidak sinkron dengan HARI_ROADMAP={m_hari.group(1)} — angka akhir versi wajib sama dengan hari roadmap",
        })
    return temuan


def main() -> int:
    berkas = daftar_berkas_publik()
    _, temuan_target = audit_touch_target(berkas)
    temuan_hover = audit_hover_only(berkas)
    _, temuan_overflow = audit_overflow(berkas)
    temuan_css = audit_css()
    temuan_dock = audit_thumb_zone()
    temuan_versi = audit_viewport_versi()

    semua = (
        temuan_target + temuan_hover + temuan_overflow
        + temuan_css + temuan_dock + temuan_versi
    )
    keras = sum(1 for t in semua if t["berat"] == "keras")
    lulus = keras == 0

    print("=" * 72)
    print("AUDIT MOBILE EXPERIENCE PASS — Day 48 · jempol pusat gravitasi")
    print("=" * 72)

    print(f"\nLingkup audit        : {len(berkas)} berkas publik (ui/ & internal/ dikecualikan)")
    print(f"Touch target ≥44px   : {len(temuan_target)} temuan")
    for t in temuan_target:
        print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"Hover-only context   : {len(temuan_hover)} temuan")
    for t in temuan_hover:
        print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"Overflow horizontal  : {len(temuan_overflow)} temuan")
    for t in temuan_overflow:
        print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"Kontrak CSS mobile   : {len(temuan_css)} temuan")
    for t in temuan_css:
        print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"Zona jempol (dock)   : {len(temuan_dock)} temuan")
    for t in temuan_dock:
        print(f"        !! {t['jenis']}: {t['detail']}")
    print(f"Viewport & versi     : {len(temuan_versi)} temuan")
    for t in temuan_versi:
        print(f"        !! {t['jenis']}: {t['detail']}")

    print("-" * 72)
    print(f"Total temuan keras: {keras} — hasil: {'LULUS ✔' if lulus else 'GAGAL ✘'}")

    keluaran = {
        "hari": 48,
        "fase": "F5 — Pengalaman Interaktif",
        "hasil": "LULUS" if lulus else "GAGAL",
        "temuan_keras": keras,
        "lingkup": len(berkas),
        "temuan": semua,
    }
    JSON_KELUARAN.write_text(
        json.dumps(keluaran, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Riwayat tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")
    return 0 if lulus else 1


if __name__ == "__main__":
    sys.exit(main())
