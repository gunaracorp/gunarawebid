#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT MIKRO-INTERAKSI — Day 45 (Roadmap 99 Hari, Fase 5)
=========================================================
Auditor statis untuk kaidah gerak & state interaktif seluruh situs Gunara.
Pasangan dari tools/contrast.py (warna) dan budget.py (performa): yang satu
mengukur "rasa" — setiap sentuhan harus punya jawaban, dengan fisika yang
konsisten dari motion token Fase 4 (150/300/600ms + 3 kurva easing).

Empat pengukuran per berkas TSX:
  1. ELEMEN INTERAKTIF  — button, a, input, select, textarea, [role],
     TabsTrigger, SheetTrigger, DropdownMenuTrigger, dsb.
  2. HOVER   — kelas `hover:*`          (jawaban saat kursor melayang)
  3. ACTIVE  — kelas `active:*`         (jawaban saat ditekan — fisika spring)
  4. FOKUS   — `focus-visible:` / `mi-ring` (jawaban saat navigasi keyboard)
  5. DISABLED— kelas `disabled:*`       (tampak mati dengan jujur)

Dua penegakan kaidah (governance):
  A. DURASI LIAR    — duration-* di TSX yang bukan 150/300/600 (token Fase 4).
                      Durasi memang boleh absen (animasi framer-motion dihitung
                      terpisah), tapi angka di luar token = pelanggaran.
  B. UTILITY MI-*   — pemakaian .mi-press/.mi-lift/.mi-pop/.mi-underline/
                      .mi-ring sebagai bukti adopsi pola baku.

Keluaran:
  - Laporan konsol (tabel per berkas + ringkasan).
  - scripts/mi-results.json (riwayat terukur, bisa dibandingkan antar hari).
  - Exit code 1 bila: elemen interaktif tanpa fokus keyboard, atau durasi liar
    terdeteksi — audit gagal, bukan sekadar catatan.

Cara pakai:  python3 scripts/audit_mikrointeraksi.py [--strict-fokus]
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
DIR_TSX = AKAR / "src"
JSON_KELUARAN = AKAR / "scripts" / "mi-results.json"

# Token durasi resmi Fase 4 (globals.css) — satu-satunya angka yang sah di TSX.
DURASI_TOKEN = {"150", "300", "600"}

# Pola elemen/trigger interaktif dalam JSX.
POLA_INTERAKTIF = re.compile(
    r"<(button|a|input|select|textarea)\b"
    r"|role=[\"'](button|radio|checkbox|tab|switch|menuitem)[\"']"
    r"|<(TabsTrigger|SheetTrigger|DialogTrigger|DropdownMenuTrigger|"
    r"PopoverTrigger|AccordionTrigger|CollapsibleTrigger|CommandItem)\b"
)

# Pola state (dihitung pada level berkas — sebuah berkas "hidup" bila semua
# state wajib muncul minimal sekali untuk elemen interaktifnya).
POLA_HOVER = re.compile(r"hover:[a-z\[]")
POLA_ACTIVE = re.compile(r"active:[a-z\[s]")
POLA_FOKUS = re.compile(
    r"focus-visible:|mi-ring|focus-visible={|onFocus"
)
POLA_DISABLED = re.compile(r"disabled:[a-z\[]|aria-disabled")

# Durasi liar: duration-<angka> di TSX di luar token.
POLA_DURASI = re.compile(r"\bduration-(\d+)\b")

# Adopsi utility mikro-interaksi.
MI_UTILITIES = ["mi-press", "mi-lift", "mi-pop", "mi-underline", "mi-ring"]

# Berkas yang sengaja dikecualikan dari penilaian fokus: isinya tidak
# dirender sebagai kontrol (hanya tipe/utilitas), atau fokusnya ditangani
# oleh Radix di file lain.
KECUALI_FOKUS = {
    "analitik-pelacak.tsx",   # pemancar event, tanpa UI
    "error-pelacak.tsx",      # pelacak global, tanpa UI
    "nav-links.ts",           # data tautan
    "theme-provider.tsx",     # konteks tema
    "sw-registrasi.tsx",      # registrasi service worker
    "section-heading.tsx",    # heading statis
    "reveal.tsx",             # pembungkus animasi
    "scroll-progress.tsx",    # indikator non-interaktif
}

# Delegasi fokus yang sah — fokus tetap ada, hanya ditangani di tempat lain.
# Format: nama berkas → alasan (tercantum di laporan bila delegasi dipakai).
DELEGASI_FOKUS = {
    "layout.tsx": "skip-link punya fokus via .skip-link:focus di globals.css",
    "methodology.tsx": "fokus TabsTrigger ditangani base ui/tabs (ring amber)",
    "pagination.tsx": "fokus PaginationLink ditangani buttonVariants (ui/button)",
}

# Anggota ui/ dari shadcn yang fokusnya ditangani Radix/eksternal — dihitung
# tetapi tidak dijadikan syarat kegagalan (fokus ring dari base sudah ada).
UI_RADIX = {
    "accordion", "alert-dialog", "command", "context-menu", "dialog",
    "drawer", "dropdown-menu", "hover-card", "input-otp", "menubar",
    "navigation-menu", "popover", "resizable", "scroll-area", "select",
    "sheet", "sidebar", "toggle", "toggle-group", "tooltip",
}


def berkas_tsx() -> list[Path]:
    return sorted(p for p in DIR_TSX.rglob("*.tsx") if "node_modules" not in p.parts)


def audit_berkas(jalur: Path) -> dict:
    teks = jalur.read_text(encoding="utf-8", errors="replace")

    interaktif = len(POLA_INTERAKTIF.findall(teks))
    hover = len(POLA_HOVER.findall(teks))
    aktif = len(POLA_ACTIVE.findall(teks))
    fokus = len(POLA_FOKUS.findall(teks))
    disabled = len(POLA_DISABLED.findall(teks))

    # Durasi liar — hanya berkas klien dengan kelas Tailwind.
    durasi = {m for m in POLA_DURASI.findall(teks)}
    durasi_liar = sorted(d for d in durasi if d not in DURASI_TOKEN)

    mi_dipakai = [m for m in MI_UTILITIES if m in teks]

    rel = jalur.relative_to(AKAR).as_posix()
    nama = jalur.name

    # Syarat fokus: berkas dengan elemen interaktif harus punya jawaban fokus,
    # kecuali berkas yang fokusnya didelegasikan (UI Radix / komponen tanpa UI).
    delegasi_fokus = nama in KECUALI_FOKUS or nama in DELEGASI_FOKUS or (
        jalur.parent.name == "ui" and jalur.stem in UI_RADIX
    )
    alasan_delegasi = DELEGASI_FOKUS.get(nama, "")
    fokus_gagal = interaktif > 0 and fokus == 0 and not delegasi_fokus

    return {
        "berkas": rel,
        "elemen_interaktif": interaktif,
        "hover": hover,
        "active": aktif,
        "fokus": fokus,
        "disabled": disabled,
        "mi_utilities": mi_dipakai,
        "durasi_terpakai": sorted(durasi),
        "durasi_liar": durasi_liar,
        "fokus_gagal": fokus_gagal,
        "delegasi_fokus": delegasi_fokus,
        "alasan_delegasi": alasan_delegasi,
    }


def audit_token_css() -> dict:
    """Verifikasi motion token benar-benar terdefinisi di globals.css."""
    css = (AKAR / "src" / "app" / "globals.css").read_text(encoding="utf-8")
    token_durasi = [t for t in ("--dur-1", "--dur-2", "--dur-3") if f"{t}:" in css]
    token_easing = [
        t for t in ("--ease-out-soft", "--ease-spring", "--ease-standard")
        if f"{t}:" in css
    ]
    utility = [u for u in MI_UTILITIES if f".{u} " in css or f".{u}:" in css
               or f".{u} {{".replace(" {", "") in css]
    utility = [u for u in MI_UTILITIES if re.search(rf"\.{u}\s*(,|:|{{)", css)]
    reduced_motion = (
        "prefers-reduced-motion" in css and ".mi-press" in css
    )  # utility mi ikut dimatikan pada blok reduced-motion
    return {
        "token_durasi": token_durasi,
        "token_easing": token_easing,
        "utility_mi": utility,
        "reduced_motion_menjangkau_mi": reduced_motion,
    }


def main() -> int:
    verbose = "--ringkas" not in sys.argv
    hasil_css = audit_token_css()
    laporan = [audit_berkas(p) for p in berkas_tsx()]

    total_interaktif = sum(h["elemen_interaktif"] for h in laporan)
    total_hover = sum(h["hover"] for h in laporan)
    total_aktif = sum(h["active"] for h in laporan)
    total_fokus = sum(h["fokus"] for h in laporan)
    total_disabled = sum(h["disabled"] for h in laporan)
    berkas_mi = sum(1 for h in laporan if h["mi_utilities"])
    gagal_fokus = [h for h in laporan if h["fokus_gagal"]]
    durasi_liar = [h for h in laporan if h["durasi_liar"]]

    print("=" * 74)
    print("AUDIT MIKRO-INTERAKSI — Day 45 · Fase 5 (Roadmap 99 Hari)")
    print("=" * 74)

    print("\n[MOTION TOKEN — src/app/globals.css]")
    print(f"  Token durasi terdefinisi : {', '.join(hasil_css['token_durasi']) or 'TIDAK ADA'}")
    print(f"  Token easing terdefinisi : {', '.join(hasil_css['token_easing']) or 'TIDAK ADA'}")
    print(f"  Utility mi-* terdefinisi : {', '.join(hasil_css['utility_mi']) or 'TIDAK ADA'}")
    ok_reduced = hasil_css["reduced_motion_menjangkau_mi"]
    print(f"  Reduced-motion menjangkau utility mi-* : {'YA' if ok_reduced else 'TIDAK'}")

    if verbose:
        print("\n[PER BERKAS — hanya berkas dengan elemen interaktif]")
        kepala = f"  {'BERKAS':58s} {'INT':>4} {'HOV':>4} {'ACT':>4} {'FOK':>4} {'DIS':>4} {'MI':>2}"
        print(kepala)
        print("  " + "-" * (len(kepala) - 2))
        for h in laporan:
            if h["elemen_interaktif"] == 0:
                continue
            print(
                f"  {h['berkas'][:58]:58s} {h['elemen_interaktif']:>4} "
                f"{h['hover']:>4} {h['active']:>4} {h['fokus']:>4} "
                f"{h['disabled']:>4} {len(h['mi_utilities']):>2}"
            )

    print("\n[RINGKASAN]")
    print(f"  Berkas TSX diaudit            : {len(laporan)}")
    print(f"  Elemen interaktif             : {total_interaktif}")
    print(f"  Jawaban hover   (hover:*)     : {total_hover}")
    print(f"  Jawaban tekan   (active:*)    : {total_aktif}")
    print(f"  Jawaban fokus   (keyboard)    : {total_fokus}")
    print(f"  State disabled  (jujur mati)  : {total_disabled}")
    print(f"  Berkas memakai utility mi-*   : {berkas_mi}/{len(laporan)}")

    status = 0
    if gagal_fokus:
        status = 1
        print("\n[GAGAL — elemen interaktif tanpa jawaban fokus keyboard]")
        for h in gagal_fokus:
            print(f"  - {h['berkas']}")
    else:
        print("\n  Fokus keyboard: semua berkas interaktif punya jawaban (atau delegasi Radix).")

    if durasi_liar:
        status = 1
        print("\n[GAGAL — durasi di luar token Fase 4 (150/300/600ms)]")
        for h in durasi_liar:
            print(f"  - {h['berkas']}: duration-{', duration-'.join(h['durasi_liar'])}")
    else:
        print("  Durasi: nol angka liar — semua durasi TSX dari token (150/300/600).")

    # Simpan riwayat terukur.
    dokumen = {
        "hari": 45,
        "versi": "v1.7.0.45",
        "ringkasan": {
            "berkas_tsx": len(laporan),
            "elemen_interaktif": total_interaktif,
            "hover": total_hover,
            "active": total_aktif,
            "fokus": total_fokus,
            "disabled": total_disabled,
            "berkas_mi": berkas_mi,
            "durasi_liar": sum(len(h["durasi_liar"]) for h in laporan),
            "fokus_gagal": len(gagal_fokus),
        },
        "token_css": hasil_css,
        "berkas": laporan,
    }
    JSON_KELUARAN.write_text(json.dumps(dokumen, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\n  Hasil tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")

    print("\n" + ("AUDIT LULUS — semua sentuhan punya jawaban." if status == 0
                  else "AUDIT GAGAL — perbaiki temuan di atas."))
    return status


if __name__ == "__main__":
    raise SystemExit(main())
