#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDITOR UX TESTING ROUND 1 — Day 52 (penutup Fase 5).

Mengunci kit testing Gunara OS: persona, skenario, temuan berprioritas,
backlog fase 6, dasbor panel, spesifikasi terkunci, sinkronisasi versi,
dan sisipan deploy (vercel.json). Prinsip sama dengan auditor hari lain:
pengukuran pada sumber kode, bukan opini. Keluaran riwayat:
scripts/ux-results.json. Exit 1 bila temuan keras > 0.
"""

from __future__ import annotations

import json
import re
from datetime import datetime, timezone
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
RIWAYAT = AKAR / "scripts" / "ux-results.json"

LIST_MERAH: list[str] = []
LIST_KUNING: list[str] = []


def keras(pengukuran: str, pesan: str) -> None:
    LIST_MERAH.append(f"[{pengukuran}] {pesan}")


def lembut(pengukuran: str, pesan: str) -> None:
    LIST_KUNING.append(f"[{pengukuran}] {pesan}")


def muat(rel: str) -> str:
    p = AKAR / rel
    if not p.exists():
        keras("BERKAS", f"wajib ada: {rel}")
        return ""
    return p.read_text(encoding="utf-8")


def hitung(re_teks: str, pola: str, berkas: str, minimum: int, label: str) -> int:
    jml = len(re.findall(pola, re_teks, re.MULTILINE))
    if jml < minimum:
        keras(label, f"{berkas}: butuh >= {minimum}, ketemu {jml}")
    return jml


# ─────────────────────────────────────────────────────────────────────────────
# 1. KIT PERSONA — 5 peserta, tiga persona roadmap lengkap
# ─────────────────────────────────────────────────────────────────────────────
def audit_persona(lib: str) -> None:
    hitung(lib, r"id: \"P\d\"", "ux-testing.ts", 5, "PERSONA")

    for persona in ("Konsultan", "Pemilik usaha", "Pengelola organisasi"):
        if persona not in lib:
            keras("PERSONA", f"persona roadmap hilang: {persona}")

    # Tiap peserta membawa latar, motivasi, dan ukuran sukses
    if lib.count("latar:") < 5 or lib.count("motivasi:") < 5 or lib.count("ukuranSukses:") < 5:
        keras("PERSONA", "setiap peserta wajib latar + motivasi + ukuranSukses")


# ─────────────────────────────────────────────────────────────────────────────
# 2. KIT SKENARIO — 5 tugas, tiap butir lengkap
# ─────────────────────────────────────────────────────────────────────────────
def audit_skenario(lib: str) -> None:
    ids = re.findall(r'id: "(U-\d+)"', lib)
    if len(set(ids)) < 5:
        keras("SKENARIO", f"wajib 5 skenario unik, ketemu {len(set(ids))}")

    hitung(lib, r"cerita:", "ux-testing.ts", 5, "SKENARIO")
    hitung(lib, r"kriteriaSukses:", "ux-testing.ts", 5, "SKENARIO")
    hitung(lib, r"isyaratBahaya:", "ux-testing.ts", 5, "SKENARIO")
    hitung(lib, r"waktuTargetDetik:", "ux-testing.ts", 5, "SKENARIO")

    # Target waktu wajib bilangan > 0 (bukan placeholder)
    waktu = [int(w) for w in re.findall(r"waktuTargetDetik: (\d+)", lib)]
    if len(waktu) < 5 or any(w <= 0 for w in waktu):
        keras("SKENARIO", "waktuTargetDetik wajib lima bilangan > 0")

    # Skenario menyasar jalur konversi: mulai rute wajib valid
    for mulai in re.findall(r'mulai: "([^"]+)"', lib):
        if not mulai.startswith("/"):
            keras("SKENARIO", f"rute mulai tidak valid: {mulai}")


# ─────────────────────────────────────────────────────────────────────────────
# 3. TEMUAN BERPRIORITAS — semua butir bersertifikat bukti
# ─────────────────────────────────────────────────────────────────────────────
def audit_temuan(lib: str) -> None:
    ids_temuan = re.findall(r'id: "(T\d+)"', lib)
    if len(set(ids_temuan)) < 4:
        keras("TEMUAN", f"wajib >= 4 temuan unik, ketemu {len(set(ids_temuan))}")

    hitung(lib, r"bukti:", "ux-testing.ts", 4, "TEMUAN")
    hitung(lib, r"dampak:", "ux-testing.ts", 4, "TEMUAN")
    hitung(lib, r"rekomendasi:", "ux-testing.ts", 4, "TEMUAN")
    hitung(lib, r"sasaran:", "ux-testing.ts", 4, "TEMUAN")

    # Prioritas tertutup P0/P1/P2 — tanpa kategori lain
    prioritas = set(re.findall(r'prioritas: "(P\d)"', lib))
    if not prioritas.issubset({"P0", "P1", "P2"}):
        keras("TEMUAN", f"prioritas di luar enum tertutup: {prioritas - {'P0', 'P1', 'P2'}}")
    if "P0" not in prioritas | set(re.findall(r'"(P0)"', lib)):
        lembut("TEMUAN", "P0 tidak muncul di enum Round 1 — masih sah (tidak ada penghalang tugas inti)")

    # Jenis tertutup FRIKSI/KEBINGUNGAN/PELUANG
    jenis = set(re.findall(r'jenis: "(\w+)"', lib))
    if not jenis.issubset({"FRIKSI", "KEBINGUNGAN", "PELUANG"}):
        keras("TEMUAN", f"jenis di luar enum tertutup: {jenis}")

    # skenarioId temuan wajib menunjuk skenario yang ada
    ids_skenario = set(re.findall(r'id: "(U-\d+)"', lib))
    for t_sken in re.findall(r'skenarioId: "(U-\d+)"', lib):
        if t_sken not in ids_skenario:
            keras("TEMUAN", f"skenarioId {t_sken} tidak menunjuk skenario manapun")


# ─────────────────────────────────────────────────────────────────────────────
# 4. BACKLOG — setiap temuan dipetakan
# ─────────────────────────────────────────────────────────────────────────────
def audit_backlog(lib: str) -> None:
    ids_backlog = re.findall(r'id: "(B-\d+)"', lib)
    if len(set(ids_backlog)) < 5:
        keras("BACKLOG", f"wajib >= 5 butir unik, ketemu {len(set(ids_backlog))}")

    ids_temuan = set(re.findall(r'id: "(T\d+)"', lib))
    for sumber in re.findall(r'sumberTemuan: "([\w-]+)"', lib):
        if sumber != "PROTOKOL" and sumber not in ids_temuan:
            keras("BACKLOG", f"sumberTemuan {sumber} tidak menunjuk temuan/protokol")

    hitung(lib, r'status: "(BACKLOG|TERJADWAL)"', "ux-testing.ts", 5, "BACKLOG")


# ─────────────────────────────────────────────────────────────────────────────
# 5. DASBOR PANEL — /internal/ux-testing wajib lengkap
# ─────────────────────────────────────────────────────────────────────────────
def audit_panel(halaman: str) -> None:
    for wajib, label in (
        ("InternalUxTestingPage", "komponen halaman"),
        ("from \"@/lib/ux-testing\"", "import lib statis"),
        ("ringkasanUx()", "ringkasan untuk kartu"),
        ("PESERTA_UX.map", "daftar peserta"),
        ("SKENARIO_UX.map", "daftar skenario"),
        ("TEMUAN_UX.map", "daftar temuan"),
        ("BACKLOG_FASE_6.map", "daftar backlog"),
        ("KEKUATAN_UX.map", "daftar kekuatan"),
        ("aria-labelledby=\"judul-ux-peserta\"", "aria seksi peserta"),
        ("aria-labelledby=\"judul-ux-skenario\"", "aria seksi skenario"),
        ("aria-labelledby=\"judul-ux-temuan\"", "aria seksi temuan"),
        ("aria-labelledby=\"judul-ux-backlog\"", "aria seksi backlog"),
        ("aria-labelledby=\"judul-ux-kekuatan\"", "aria seksi kekuatan"),
    ):
        if wajib not in halaman:
            keras("PANEL", f"halaman panel kehilangan: {label}")

    # H1 unik di halaman panel
    if halaman.count("<h1") != 1:
        keras("PANEL", f"panel wajib tepat satu <h1>, ketemu {halaman.count('<h1')}")


# ─────────────────────────────────────────────────────────────────────────────
# 6. SPESIFIKASI TERKUNCI — docs/brand/ux-testing.md
# ─────────────────────────────────────────────────────────────────────────────
def audit_spesifikasi(spec: str) -> None:
    seksi = re.findall(r"^## ", spec, re.MULTILINE)
    if len(seksi) < 10:
        keras("SPESIFIKASI", f"wajib >= 10 seksi `## `, ketemu {len(seksi)}")

    for kata in (
        "moderated",
        "think-aloud",
        "friksi",
        "kebingungan",
        "P0",
        "P1",
        "P2",
        "prosedur eksekusi ulang",
        "Tertutup Tiga Pintu",
        "Kekuatan yang Wajib Dijaga",
    ):
        if kata not in spec:
            keras("SPESIFIKASI", f"kata terkunci hilang: {kata}")


# ─────────────────────────────────────────────────────────────────────────────
# 7. VERSI SINKRON — BUILD == HARI_ROADMAP
# ─────────────────────────────────────────────────────────────────────────────
def audit_versi(lib_versi: str) -> None:
    m = re.search(r'VERSI = "(v\d+\.\d+\.(\d+)\.(\d+))"', lib_versi)
    h = re.search(r"HARI_ROADMAP = (\d+)", lib_versi)
    if not m or not h:
        keras("VERSI", "versi.ts tidak bisa dibaca pola VERSI/HARI_ROADMAP")
        return
    build = int(m.group(3))
    hari = int(h.group(1))
    if build != hari:
        keras("VERSI", f"segmen BUILD ({build}) wajib == HARI_ROADMAP ({hari})")
    if m.group(1) != "v1.7.0.52":
        keras("VERSI", f"versi hari ini wajib v1.7.0.52, ketemu {m.group(1)}")


# ─────────────────────────────────────────────────────────────────────────────
# 8. SISIPAN DEPLOY — vercel.json wajib lengkap
# ─────────────────────────────────────────────────────────────────────────────
def audit_vercel(isi: str) -> None:
    try:
        cfg = json.loads(isi)
    except json.JSONDecodeError as e:
        keras("DEPLOY", f"vercel.json tidak valid JSON: {e}")
        return

    if cfg.get("framework") != "nextjs":
        keras("DEPLOY", "framework wajib nextjs")
    if "sin1" not in (cfg.get("regions") or []):
        keras("DEPLOY", "region wajib memuat sin1 (terdekat Indonesia)")
    git = cfg.get("git") or {}
    if not (git.get("deploymentEnabled") or {}).get("main"):
        keras("DEPLOY", "autodeploy branch main wajib aktif")

    header_json = json.dumps(cfg.get("headers") or [])
    for kunci in ("X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"):
        if kunci not in header_json:
            keras("DEPLOY", f"header keamanan hilang: {kunci}")


def main() -> int:
    lib = muat("src/lib/ux-testing.ts")
    panel = muat("src/app/internal/(panel)/ux-testing/page.tsx")
    spec = muat("docs/brand/ux-testing.md")
    lib_versi = muat("src/lib/versi.ts")
    vercel = muat("vercel.json")

    audit_persona(lib)
    audit_skenario(lib)
    audit_temuan(lib)
    audit_backlog(lib)
    audit_panel(panel)
    audit_spesifikasi(spec)
    audit_versi(lib_versi)
    audit_vercel(vercel)

    hasil = {
        "hari": 52,
        "versi": "v1.7.0.52",
        "waktu": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "lulus": len(LIST_MERAH) == 0,
        "keras": LIST_MERAH,
        "lembut": LIST_KUNING,
        "pengukuran": {
            "persona": {"peserta": len(re.findall(r'id: "P\d"', lib))},
            "skenario": {"butir": len(set(re.findall(r'id: "(U-\d+)"', lib)))},
            "temuan": {"butir": len(set(re.findall(r'id: "(T\d+)"', lib)))},
            "backlog": {"butir": len(set(re.findall(r'id: "(B-\d+)"', lib)))},
            "panel": {"berkas": bool(panel)},
            "spesifikasi": {"seksi": len(re.findall(r"^## ", spec, re.MULTILINE))},
        },
    }
    RIWAYAT.write_text(json.dumps(hasil, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print("=== AUDIT UX TESTING — Day 52 ===")
    for k in LIST_MERAH:
        print(f"  KERAS  {k}")
    for k in LIST_KUNING:
        print(f"  lembut {k}")
    print(f"  → {len(LIST_MERAH)} keras · {len(LIST_KUNING)} lembut · riwayat {RIWAYAT.name}")
    if LIST_MERAH:
        print("  LULUS: TIDAK")
        return 1
    print("  LULUS: YA — kit UX testing terkunci penuh")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
