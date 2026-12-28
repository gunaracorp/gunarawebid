#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT AKSESIBILITAS PASS 1 — Day 50 (Roadmap 99 Hari, Fase 5)
=============================================================
Auditor statis untuk kaidah "keyboard penuh, dibacakan sempurna" (D34 · D28).
Pasangan dari audit_mikrointeraksi.py (fokus sudah dijaga di sana): yang ini
menjaga SEMANTIK — gambar, pengumuman dinamis, fokus ghost, overlay,
h1 halaman, form, dan pintu masuk aksesibilitas (skip link, lang).

Tujuh pengukuran:
  1. GAMBAR BEREALT — setiap <img>/<Image> (parser tag multi-baris) wajib
     membawa alt (alt="" utk dekoratif sah). WCAG 1.1.1 non-text content.
  2. PENGUMUMAN DINAMIS — aria-live/role="status"/role="alert" wajib di
     berkas yang mengubah konten tanpa perpindahan fokus: salin warna,
     progres UWA-7, hasil UMEA & asesmen, terminal 404, skeleton, buletin,
     toast salin media, feedback kontak & login.
  3. FOKUS GHOST — elemen yang "dihilangkan" via opacity-0/pointer-events
     wajib keluar dari urutan tab (tabIndex) dan dibungkam dari pembaca
     layar (aria-hidden). BackToTop adalah titik yang dikunci.
  4. SEMANTIK OVERLAY — banner persetujuan NON-MODAL wajib role="region"
     (role="dialog" tanpa trap = menipu pembaca layar); palet perintah
     wajib aria-modal; sheet seluler wajib SheetTitle Radix (trap otomatis).
  5. H1 HALAMAN — 15 halaman publik dikunci: masing-masing WAJIB tepat satu
     h1 (termasuk sr-only & motion.h1); dilarang halaman tanpa h1.
  6. SEMANTIK FORM — berkas yang memuat <input wajib memuat label: <label>,
     htmlFor, atau aria-label di berkas yang sama.
  7. SKIP & LANG & FOKUS — skip-link → #konten-utama wajib tersambung
     (layout → PublicShell), html lang="id", CSS skip-link:focus terlihat,
     dan kontrak fokus bermerek (focus-visible) hidup di globals.css.

Keluaran:
  - Laporan konsol + scripts/aksesibilitas-results.json (riwayat antar hari).
  - Exit code 1 bila ada temuan keras — audit gagal, bukan catatan.

Cara pakai:  python3 scripts/audit_aksesibilitas.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
DIR_TSX = AKAR / "src"
CSS_GLOBAL = AKAR / "src" / "app" / "globals.css"
JSON_KELUARAN = AKAR / "scripts" / "aksesibilitas-results.json"

HARI = 50

# ── Kontrak per berkas (pengukuran 2, 3, 4, 5) ──────────────────────────────
KONTRAK_LIVE = [
    (AKAR / "src" / "components" / "gunara" / "brand-system.tsx",
     'role="status"', "salin warna (ikon bertukar tanpa pengumuman)"),
    (AKAR / "src" / "components" / "gunara" / "alat" / "uwa7-explorer.tsx",
     "aria-live", "progres checklist UWA-7 berganti tanpa fokus"),
    (AKAR / "src" / "components" / "gunara" / "alat" / "umea-kalkulator.tsx",
     "aria-live", "tier UMEA berganti live saat mengetik"),
    (AKAR / "src" / "components" / "gunara" / "alat" / "asesmen.tsx",
     "aria-live", "hasil asesmen muncul tanpa perpindahan fokus"),
    (AKAR / "src" / "components" / "gunara" / "terminal-404.tsx",
     "aria-live", "hasil scan 404 setelah hidrasi"),
    (AKAR / "src" / "components" / "gunara" / "loading" / "skeleton-blok.tsx",
     "aria-live", "panggung memuat"),
    (AKAR / "src" / "components" / "gunara" / "form-buletin.tsx",
     "aria-live", "feedback langganan buletin"),
    (AKAR / "src" / "components" / "cms" / "media-library.tsx",
     "toast(", "salin tautan aset (pengumuman via toast Radix)"),
    (AKAR / "src" / "components" / "gunara" / "contact-form.tsx",
     'role="status"', "feedback sukses form kontak"),
    (AKAR / "src" / "components" / "gunara" / "contact-form.tsx",
     'role="alert"', "feedback gagal form kontak"),
    (AKAR / "src" / "components" / "internal" / "login-form.tsx",
     'role="alert"', "feedback gagal login internal"),
]

BERKAS_BACKTOTOP = AKAR / "src" / "components" / "gunara" / "back-to-top.tsx"
BERKAS_CONSENT = AKAR / "src" / "components" / "gunara" / "consent-banner.tsx"
BERKAS_PALETTE = AKAR / "src" / "components" / "gunara" / "command-palette-publik.tsx"
BERKAS_HEADER = AKAR / "src" / "components" / "gunara" / "site-header.tsx"
BERKAS_LAYOUT = AKAR / "src" / "app" / "layout.tsx"
BERKAS_SHELL = AKAR / "src" / "components" / "gunara" / "site-footer.tsx"

# Halaman publik wajib-h1: (page.tsx, komponen anchor opsional)
HALAMAN_H1 = [
    ("Beranda", AKAR / "src" / "app" / "page.tsx", [AKAR / "src" / "components" / "gunara" / "hero.tsx"]),
    ("Metodologi", AKAR / "src" / "app" / "metodologi" / "page.tsx", [AKAR / "src" / "components" / "gunara" / "methodology.tsx"]),
    ("Layanan", AKAR / "src" / "app" / "layanan" / "page.tsx", []),
    ("Alat", AKAR / "src" / "app" / "alat" / "page.tsx", []),
    ("Ekosistem", AKAR / "src" / "app" / "ekosistem" / "page.tsx", []),
    ("Jurnal", AKAR / "src" / "app" / "blog" / "page.tsx", []),
    ("Buletin", AKAR / "src" / "app" / "buletin" / "page.tsx", []),
    ("Tentang", AKAR / "src" / "app" / "tentang" / "page.tsx", []),
    ("FAQ", AKAR / "src" / "app" / "faq" / "page.tsx", []),
    ("Kontak", AKAR / "src" / "app" / "kontak" / "page.tsx", []),
    ("Privasi", AKAR / "src" / "app" / "privacy" / "page.tsx", [AKAR / "src" / "components" / "gunara" / "legal-page.tsx"]),
    ("Ketentuan", AKAR / "src" / "app" / "terms" / "page.tsx", [AKAR / "src" / "components" / "gunara" / "legal-page.tsx"]),
    ("Cookie", AKAR / "src" / "app" / "cookies" / "page.tsx", [AKAR / "src" / "components" / "gunara" / "legal-page.tsx"]),
    ("Offline", AKAR / "src" / "app" / "offline" / "page.tsx", []),
    ("404", AKAR / "src" / "app" / "not-found.tsx", []),
]

POLA_H1 = re.compile(r"<h1[\s>]|<motion\.h1|level=\"h1\"")
POLA_IMG = re.compile(r"<(img|Image)\b[^>]*>", re.S)

# Pustaka primitif shadcn: input/textarea menerima props — label diberikan
# PEMANGGIL (htmlFor di halaman pemakai). Auditor form memeriksa pemanggil,
# bukan primitif — pengecualian dikunci di spesifikasi § Lingkup.
DIR_UI = DIR_TSX / "components" / "ui"


def isi(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def temuan(jenis: str, detail: str, berat: str = "keras", lokasi: str = "") -> dict:
    return {"jenis": jenis, "berat": berat, "lokasi": lokasi, "detail": detail}


def audit_gambar() -> list[dict]:
    t: list[dict] = []
    jumlah = 0
    for p in sorted(DIR_TSX.rglob("*.tsx")):
        teks = isi(p)
        for m in POLA_IMG.finditer(teks):
            jumlah += 1
            if "alt=" not in m.group(0):
                baris = teks[: m.start()].count("\n") + 1
                t.append(temuan(
                    "gambar-tanpa-alt",
                    f"{p.relative_to(AKAR)}:{baris} — <{m.group(1)}> tanpa alt (WCAG 1.1.1)",
                    lokasi=str(p.relative_to(AKAR)),
                ))
    print(f"    (cakupan: {jumlah} <img>/<Image> dipindai)")
    return t


def audit_live() -> list[dict]:
    t: list[dict] = []
    for path, pola, alasan in KONTRAK_LIVE:
        if not path.exists():
            t.append(temuan("pengumuman-dinamis", f"berkas kontrak hilang: {path.name} — {alasan}", lokasi=path.name))
            continue
        if pola not in isi(path):
            t.append(temuan(
                "pengumuman-dinamis",
                f"{path.relative_to(AKAR)} kehilangan {pola} — {alasan}",
                lokasi=path.name,
            ))
    return t


def audit_fokus_ghost() -> list[dict]:
    t: list[dict] = []
    teks = isi(BERKAS_BACKTOTOP)
    if "opacity-0" in teks or "pointer-events-none" in teks:
        if "aria-hidden={!visible}" not in teks:
            t.append(temuan("fokus-ghost", "back-to-top disembunyikan visual tanpa aria-hidden dinamis — Tab berhenti di tombol tak terlihat", lokasi="back-to-top.tsx"))
        if "tabIndex={visible ? 0 : -1}" not in teks:
            t.append(temuan("fokus-ghost", "back-to-top disembunyikan visual tanpa keluar dari urutan tab (tabIndex -1)", lokasi="back-to-top.tsx"))
    return t


def audit_overlay() -> list[dict]:
    t: list[dict] = []
    consent = isi(BERKAS_CONSENT)
    if 'role="dialog"' in consent:
        t.append(temuan("overlay-semantik", "consent-banner non-modal memakai role=dialog — menipu pembaca layar (dialog menuntut trap fokus)", lokasi="consent-banner.tsx"))
    if 'role="region"' not in consent:
        t.append(temuan("overlay-semantik", "consent-banner wajib role=region + aria-label (overlay non-modal)", lokasi="consent-banner.tsx"))
    if "aria-live" not in consent:
        t.append(temuan("overlay-semantik", "munculnya consent-banner wajib diumumkan (aria-live polite)", lokasi="consent-banner.tsx"))

    palette = isi(BERKAS_PALETTE)
    if 'aria-modal="true"' not in palette:
        t.append(temuan("overlay-semantik", "command palette wajib aria-modal=true (modal penuh)", lokasi="command-palette-publik.tsx"))

    header = isi(BERKAS_HEADER)
    if "SheetTitle" not in header:
        t.append(temuan("overlay-semantik", "sheet menu seluler wajib SheetTitle Radix (nama dialog untuk pembaca layar + trap otomatis)", lokasi="site-header.tsx"))
    return t


def audit_h1() -> list[dict]:
    t: list[dict] = []
    for nama, page, anchor in HALAMAN_H1:
        teks = isi(page) + "".join(isi(a) for a in anchor if a.exists())
        jumlah_h1 = len(POLA_H1.findall(teks))
        if jumlah_h1 == 0:
            t.append(temuan("h1-halaman", f"halaman {nama} tanpa h1 — pembaca layar tidak punya judul dokumen", lokasi=page.name))
        elif jumlah_h1 > 1:
            t.append(temuan("h1-halaman", f"halaman {nama} memuat {jumlah_h1} h1 — wajib tepat satu", lokasi=page.name))
    return t


def audit_form() -> list[dict]:
    t: list[dict] = []
    for p in sorted(DIR_TSX.rglob("*.tsx")):
        if DIR_UI in p.parents:
            continue
        teks = isi(p)
        if "<input" not in teks and "<textarea" not in teks:
            continue
        if "<label" not in teks and "htmlFor" not in teks and "aria-label" not in teks:
            t.append(temuan("form-tanpa-label", f"{p.relative_to(AKAR)} memuat input tanpa <label/htmlFor/aria-label di berkas yang sama", lokasi=p.name))
    return t


def audit_skip_lang() -> list[dict]:
    t: list[dict] = []
    layout = isi(BERKAS_LAYOUT)
    if "skip-link" not in layout or 'href="#konten-utama"' not in layout:
        t.append(temuan("skip-lang", "layout.tsx wajib skip-link ke #konten-utama — pintu masuk pertama pengguna keyboard", lokasi="layout.tsx"))
    if 'lang="id"' not in layout:
        t.append(temuan("skip-lang", "html wajib lang=id (pengucapan bahasa pembaca layar)", lokasi="layout.tsx"))
    shell = isi(BERKAS_SHELL)
    if 'id="konten-utama"' not in shell:
        t.append(temuan("skip-lang", "PublicShell wajib main id=konten-utama — tujuan skip-link", lokasi="site-footer.tsx"))

    css = isi(CSS_GLOBAL)
    m = re.search(r"\.skip-link:focus \{(.*?)\}", css, re.S)
    if not m:
        t.append(temuan("skip-lang", "CSS skip-link:focus wajib ada — skip-link tersembunyi sampai difokuskan", lokasi="globals.css"))
    elif "left: -9999" in m.group(1) or "opacity-0" in m.group(1):
        t.append(temuan("skip-lang", "skip-link:focus wajib MEMUNCULKAN tautan (posisi terlihat saat fokus)", lokasi="globals.css"))
    if "focus-visible" not in css:
        t.append(temuan("skip-lang", "kontrak fokus bermerek (focus-visible) wajib hidup di globals.css", lokasi="globals.css"))
    return t


def main() -> int:
    print("Memindai gambar...")
    tg = audit_gambar()
    tl = audit_live()
    tf = audit_fokus_ghost()
    to = audit_overlay()
    th = audit_h1()
    tm = audit_form()
    ts = audit_skip_lang()

    semua = tg + tl + tf + to + th + tm + ts
    keras = sum(1 for x in semua if x["berat"] == "keras")
    lulus = keras == 0

    print("=" * 72)
    print(f"AUDIT AKSESIBILITAS PASS 1 — Day {HARI} · keyboard penuh, dibacakan sempurna")
    print("=" * 72)
    for label, daftar in [
        ("Gambar berealt     ", tg),
        ("Pengumuman dinamis ", tl),
        ("Fokus ghost        ", tf),
        ("Overlay semantik   ", to),
        ("H1 halaman         ", th),
        ("Form semantik      ", tm),
        ("Skip/lang/fokus    ", ts),
    ]:
        print(f"\n{label}: {len(daftar)} temuan")
        for x in daftar:
            print(f"        !! {x['detail']}")

    print("-" * 72)
    print(f"Total temuan keras: {keras} — hasil: {'LULUS ✔' if lulus else 'GAGAL ✘'}")

    keluaran = {
        "hari": HARI,
        "fase": "F5 — Pengalaman Interaktif",
        "hasil": "LULUS" if lulus else "GAGAL",
        "temuan_keras": keras,
        "pengukuran": 7,
        "temuan": semua,
    }
    JSON_KELUARAN.write_text(
        json.dumps(keluaran, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Riwayat tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")
    return 0 if lulus else 1


if __name__ == "__main__":
    sys.exit(main())
