#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AUDIT 404 & ERROR STATES — Day 49 (Roadmap 99 Hari, Fase 5)
===========================================================
Auditor statis untuk kaidah "kegagalan punya tata bahasa" (D28 · C21).
Pasangan dari audit_mikrointeraksi.py, audit_scroll_story.py,
audit_loading.py dan audit_mobile_pass.py: yang ini menjaga pengalaman
terakhir — ketika sesuatu GAGAL, pengguna tetap ditemani, diarahkan,
dan laporannya terkategorikan untuk perbaikan.

Enam pengukuran:
  1. KONTRAK 404 — not-found.tsx wajib: PublicShell, Terminal404 terpasang
     (dengan VERSI), tiga CTA (Beranda/Peta/Dukungan), pintu cepat ≥ 6 rute,
     metadata title 404, semua tautan CTA min-h ≥ 44 px (kontrak Day 48).
  2. SARAN ROUTE TERDEKAT — saran-rute.ts wajib: jarak Levenshtein, ambang
     kemiripan eksplisit, default 3 saran, sumber RUTE_PUBLIK, bobot
     substring + kata kunci. terminal-404.tsx wajib: gerbang hidrasi
     useSyncExternalStore, usePathname, saranRuteTerdekat, aria-live,
     gn-tap di tautan saran, kursor gn-term-kursor.
  3. ERROR BOUNDARY — error.tsx wajib: laporan gn:error terkategori
     (formatPesanBoundary), pesan manusiawi (PESAN_MANUSIAWI), CTA muat
     ulang + beranda + dukungan (/kontak), digest tampil; global-error.tsx
     WAJIB ADA (menangkap kegagalan root layout) dengan <html>/<body>
     sendiri, import globals.css, laporan gn:error, reset, /kontak.
  4. KATEGORI ERROR — kategori-error.ts wajib: enam kategori tertutup,
     kategoriDariPesan murni, LABEL_KATEGORI + PESAN_MANUSIAWI lengkap per
     kategori; observabilitas.ts menghitung perKategori dari seluruh baris;
     dasbor menampilkan Distribusi Kategori + chip kategori per sidang.
  5. KONTRAK CSS ERROR — globals.css wajib: keyframes gn-term-baris hanya
     transform+opacity; keyframes gn-kursor hanya opacity (tanpa properti
     lain); guard prefers-reduced-motion menonaktifkan keduanya.
  6. VERSI & RIWAYAT — versi.ts menyatakan v1.7.0.49 dan HARI_ROADMAP = 49;
     footer terminal 404 memakai VERSI dari sumber kebenaran (bukan angka
     keras).

Keluaran:
  - Laporan konsol + scripts/error-results.json (riwayat antar hari).
  - Exit code 1 bila ada temuan keras — audit gagal, bukan catatan.

Cara pakai:  python3 scripts/audit_error_states.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
BERKAS_404 = AKAR / "src" / "app" / "not-found.tsx"
BERKAS_TERMINAL = AKAR / "src" / "components" / "gunara" / "terminal-404.tsx"
BERKAS_SARAN = AKAR / "src" / "lib" / "saran-rute.ts"
BERKAS_RUTE = AKAR / "src" / "lib" / "rute-publik.ts"
BERKAS_ERROR = AKAR / "src" / "app" / "error.tsx"
BERKAS_GLOBAL = AKAR / "src" / "app" / "global-error.tsx"
BERKAS_KATEGORI = AKAR / "src" / "lib" / "kategori-error.ts"
BERKAS_OBSERVABILITAS = AKAR / "src" / "lib" / "observabilitas.ts"
BERKAS_DASBOR = AKAR / "src" / "app" / "internal" / "(panel)" / "observabilitas" / "page.tsx"
CSS_GLOBAL = AKAR / "src" / "app" / "globals.css"
BERKAS_VERSI = AKAR / "src" / "lib" / "versi.ts"
JSON_KELUARAN = AKAR / "scripts" / "error-results.json"

HARI = 49

ENAM_KATEGORI = ["RENDER", "JARINGAN", "HIDRASI", "SUMBERDAYA", "AUTENTIKASI", "LAINNYA"]


def isi(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def temuan(jenis: str, detail: str, berat: str = "keras", lokasi: str = "") -> dict:
    return {"jenis": jenis, "berat": berat, "lokasi": lokasi, "detail": detail}


def audit_404() -> list[dict]:
    t: list[dict] = []
    teks = isi(BERKAS_404)

    wajib = [
        ("PublicShell", "404 wajib di dalam PublicShell (header/footer utuh)"),
        ("Terminal404", "404 wajib memasang Terminal404"),
        ("versi={VERSI}", "terminal wajib menerima VERSI dari sumber kebenaran"),
        ('title: "404', "metadata title wajib menyebut 404"),
        ('href="/ekosistem"', "CTA Peta Ekosistem wajib ada"),
        ('href="/kontak"', "CTA dukungan /kontak wajib ada"),
        ("PINTU CEPAT", "blok pintu cepat wajib ada"),
        ("bg-blueprint", "latar blueprint bermerek wajib ada"),
    ]
    for pola, alasan in wajib:
        if pola not in teks:
            t.append(temuan("kontrak-404", f"not-found.tsx kehilangan {pola} — {alasan}", lokasi="not-found.tsx"))

    # Kontrak 44 px Day 48 tetap berlaku di halaman kegagalan.
    if 'min-h-12' not in teks and 'min-h-11' not in teks:
        t.append(temuan("kontrak-404", "CTA 404 tanpa min-h-11/12 — target sentuh 44 px tidak terjaga", lokasi="not-found.tsx"))
    if 'gn-touch' not in teks:
        t.append(temuan("kontrak-404", "kartu pintu cepat tanpa gn-touch — hit-area ±4px hilang", lokasi="not-found.tsx"))

    # Rute pintu cepat harus semuanya rute resmi dari RUTE_PUBLIK.
    rute_resmi = set(re.findall(r'href: "([^"]+)"', isi(BERKAS_RUTE)))
    rute_kartu = set(re.findall(r'\{ href: "([^"]+)"', teks))
    liar = {r for r in rute_kartu if r not in rute_resmi and not r.startswith("/blog") and not r.startswith("/alat")}
    if liar:
        t.append(temuan("kontrak-404", f"pintu cepat memuat rute di luar RUTE_PUBLIK: {sorted(liar)}", lokasi="not-found.tsx"))

    # Cakupan tautan: CTA JSX (href=) + data kartu (href: ") — terminal menambah sisanya.
    jumlah_tautan = teks.count("href=") + teks.count('href: "')
    if jumlah_tautan < 9:
        t.append(temuan(
            "kontrak-404",
            f"tautan keluar 404 terlalu sedikit ({jumlah_tautan}) — 3 CTA + 6 pintu cepat minimal 9",
            lokasi="not-found.tsx",
        ))

    return t


def audit_saran_route() -> list[dict]:
    t: list[dict] = []
    saran = isi(BERKAS_SARAN)
    terminal = isi(BERKAS_TERMINAL)

    for pola, alasan in [
        ("function levenshtein", "mesin saran wajib pakai jarak Levenshtein"),
        ("AMBANG", "ambang kemiripan wajib eksplisit (bukan saran palsu)"),
        ("RUTE_PUBLIK", "sumber saran wajib RUTE_PUBLIK (satu sumber kebenaran)"),
        ("function saranRuteTerdekat", "fungsi saran wajib diekspor"),
        ("jumlah = 3", "default maksimal 3 saran"),
        ("AWALAN_RUTE_PUBLIK", "sub-path resmi wajib dikenali sebagai keluarga"),
    ]:
        if pola not in saran:
            t.append(temuan("saran-route", f"saran-rute.ts kehilangan {pola} — {alasan}", lokasi="saran-rute.ts"))

    for pola, alasan in [
        ("useSyncExternalStore", "gerbang hidrasi wajib (markup server & klien identik)"),
        ("usePathname", "alamat nyata wajib dibaca dari peramban"),
        ("saranRuteTerdekat", "mesin saran wajib dipakai"),
        ("aria-live", "pengumuman dinamis wajib aria-live untuk pembaca layar"),
        ("gn-tap", "tautan saran ramping wajib gn-tap (kontrak 44px Day 48)"),
        ("gn-term-kursor", "kursor terminal wajib pakai kelas CSS bermerek"),
        ("PINTU_CEPAT", "fallback tanpa JS wajib menawarkan pintu cepat"),
        ("Math.round", "kemiripan wajib ditampilkan sebagai persen"),
    ]:
        if pola not in terminal:
            t.append(temuan("saran-route", f"terminal-404.tsx kehilangan {pola} — {alasan}", lokasi="terminal-404.tsx"))

    # Kontrak GPU: tidak ada animasi inline JS di terminal — gerak hanya CSS.
    if re.search(r"\banimate\w*\(", terminal) or "requestAnimationFrame" in terminal:
        t.append(temuan("saran-route", "terminal-404.tsx menganimasi via JS — kontrak GPU-only dilanggar", lokasi="terminal-404.tsx"))

    return t


def audit_boundary() -> list[dict]:
    t: list[dict] = []
    err = isi(BERKAS_ERROR)

    for pola, alasan in [
        ('CustomEvent("gn:error"', "error wajib dilaporkan ke event gn:error"),
        ("formatPesanBoundary", "pesan laporan wajib berformat terkategori"),
        ("kategoriDariPesan", "kategori wajib diklasifikasi otomatis"),
        ("PESAN_MANUSIAWI", "pesan wajib manusiawi per kategori — bukan dump stack"),
        ("LABEL_KATEGORI", "label kategori wajib tampil di UI"),
        ("onClick={reset}", "CTA muat ulang (reset) wajib ada"),
        ('href="/"', "CTA beranda wajib ada"),
        ('href="/kontak"', "CTA dukungan wajib ada"),
        ("error.digest", "digest wajib ditampilkan agar dukungan bisa menelusuri"),
        ("min-h-11", "target sentuh CTA wajib ≥44 px"),
    ]:
        if pola not in err:
            t.append(temuan("error-boundary", f"error.tsx kehilangan {pola} — {alasan}", lokasi="error.tsx"))

    if not BERKAS_GLOBAL.exists():
        t.append(temuan("error-boundary", "global-error.tsx TIDAK ADA — kegagalan root layout tidak tertangkap", lokasi="src/app/"))
        return t

    g = isi(BERKAS_GLOBAL)
    for pola, alasan in [
        ("<html", "global-error wajib merender <html> sendiri"),
        ("<body", "global-error wajib merender <body> sendiri"),
        ("globals.css", "global-error wajib mengimpor globals.css (root layout digantikan)"),
        ('CustomEvent("gn:error"', "global-error wajib melaporkan ke gn:error"),
        ("kategoriDariPesan", "global-error wajib mengklasifikasi kategori"),
        ("PESAN_MANUSIAWI", "global-error wajib pesan manusiawi"),
        ("onClick={reset}", "global-error wajib punya CTA reset"),
        ('href="/kontak"', "global-error wajib punya CTA dukungan"),
    ]:
        if pola not in g:
            t.append(temuan("error-boundary", f"global-error.tsx kehilangan {pola} — {alasan}", lokasi="global-error.tsx"))

    return t


def audit_kategori() -> list[dict]:
    t: list[dict] = []
    k = isi(BERKAS_KATEGORI)

    for nama in ENAM_KATEGORI:
        if f'"{nama}"' not in k:
            t.append(temuan("kategori-error", f"kategori {nama} hilang dari daftar tertutup", lokasi="kategori-error.ts"))
    for pola, alasan in [
        ("kategoriDariPesan", "fungsi klasifikasi wajib ada"),
        ("PESAN_MANUSIAWI", "peta pesan manusiawi wajib ada"),
        ("LABEL_KATEGORI", "peta label wajib ada"),
        ("formatPesanBoundary", "format laporan boundary wajib ada"),
        ("LAINNYA", "jaring pengaman LAINNYA wajib ada — klasifikasi selalu beri jawaban"),
    ]:
        if pola not in k:
            t.append(temuan("kategori-error", f"kategori-error.ts kehilangan {pola} — {alasan}", lokasi="kategori-error.ts"))

    obs = isi(BERKAS_OBSERVABILITAS)
    for pola, alasan in [
        ("perKategori", "ringkasan error wajib menghitung distribusi kategori"),
        ("kategoriDariPesan", "klasifikasi wajib dari modul kategori-error"),
        ("KATEGORI_ERROR", "kategori wajib dari daftar tertutup"),
        ("baris30", "distribusi wajib dari SELURUH baris 30 hari, bukan 25 teratas"),
    ]:
        if pola not in obs:
            t.append(temuan("kategori-error", f"observabilitas.ts kehilangan {pola} — {alasan}", lokasi="observabilitas.ts"))

    dasbor = isi(BERKAS_DASBOR)
    for pola, alasan in [
        ("Distribusi Kategori", "dasbor wajib menampilkan distribusi kategori"),
        ("LABEL_KATEGORI", "label manusiawi kategori wajib tampil di dasbor"),
        ("e.kategori", "chip kategori wajib melekat pada tiap sidang error"),
        ("aria-label", "bar kategori wajib punya aria-label pembaca layar"),
    ]:
        if pola not in dasbor:
            t.append(temuan("kategori-error", f"dasbor observabilitas kehilangan {pola} — {alasan}", lokasi="observabilitas/page.tsx"))

    return t


def audit_css() -> list[dict]:
    t: list[dict] = []
    css = isi(CSS_GLOBAL)

    if "404 & ERROR STATES" not in css:
        t.append(temuan("kontrak-css", "blok CSS '404 & ERROR STATES' tidak ada di globals.css", lokasi="globals.css"))
        return t

    for nama in ("gn-term-baris", "gn-kursor"):
        m = re.search(rf"@keyframes {re.escape(nama)} \{{(.*?)\n\}}", css, re.S)
        if not m:
            t.append(temuan("kontrak-css", f"keyframes {nama} tidak ditemukan", lokasi="globals.css"))
            continue
        badan = m.group(1)
        # Kontrak GPU-only: hanya transform & opacity boleh muncul di keyframes.
        properti = set(re.findall(r"([a-z-]+)\s*:", badan))
        properti -= {"transform", "opacity"}
        if properti:
            t.append(temuan(
                "kontrak-css",
                f"keyframes {nama} memuat properti non-GPU: {sorted(properti)} — hanya transform & opacity",
                lokasi="globals.css",
            ))

    # Guard reduced-motion wajib menonaktifkan keduanya (ada banyak guard di CSS —
    # yang dituntut adalah guard yang MEMUAT kelas terminal).
    ada_guard = any(
        ".gn-term-baris" in m.group(1) and ".gn-term-kursor" in m.group(1)
        for m in re.finditer(r"@media \(prefers-reduced-motion: reduce\) \{(.*?)\n\}", css, re.S)
    )
    if not ada_guard:
        t.append(temuan("kontrak-css", "guard prefers-reduced-motion wajib mematikan .gn-term-baris & .gn-term-kursor", lokasi="globals.css"))

    if "steps(1)" not in css:
        t.append(temuan("kontrak-css", "kursor wajib kedip steps(1) — pergeseran opacity instan tanpa interpolasi", lokasi="globals.css"))

    return t


def audit_versi() -> list[dict]:
    t: list[dict] = []
    # Day 50: dari angka keras ke sinkron format v1.7.0.{HARI_ROADMAP} —
    # makna tetap (footer & pelabelan rilis wajib sinkron), tidak basi tiap hari.
    m = re.search(r'VERSI = "(v\d+\.\d+\.(\d+)\.(\d+))"', isi(BERKAS_VERSI))
    m_hari = re.search(r"HARI_ROADMAP = (\d+)", isi(BERKAS_VERSI))
    if not m or not m_hari:
        t.append(temuan("versi", "versi.ts tidak bisa dibaca (pola VERSI/HARI_ROADMAP hilang)", lokasi="versi.ts"))
    elif m.group(3) != m_hari.group(1):
        t.append(temuan("versi", f"versi.ts {m.group(1)} tidak sinkron dengan HARI_ROADMAP={m_hari.group(1)} — angka akhir versi wajib sama dengan hari roadmap", lokasi="versi.ts"))

    notfound = isi(BERKAS_404)
    if re.search(r"G-DOS v\d", notfound):
        t.append(temuan("versi", "nomor versi keras di not-found.tsx — wajib dari VERSI (sumber kebenaran)", lokasi="not-found.tsx"))
    return t


def main() -> int:
    t404 = audit_404()
    tsaran = audit_saran_route()
    tboundary = audit_boundary()
    tkategori = audit_kategori()
    tcss = audit_css()
    tversi = audit_versi()

    semua = t404 + tsaran + tboundary + tkategori + tcss + tversi
    keras = sum(1 for x in semua if x["berat"] == "keras")
    lulus = keras == 0

    print("=" * 72)
    print(f"AUDIT 404 & ERROR STATES — Day {HARI} · kegagalan punya tata bahasa")
    print("=" * 72)
    print(f"\nKontrak 404          : {len(t404)} temuan")
    for x in t404:
        print(f"        !! {x['detail']}")
    print(f"Saran route terdekat : {len(tsaran)} temuan")
    for x in tsaran:
        print(f"        !! {x['detail']}")
    print(f"Error boundary       : {len(tboundary)} temuan")
    for x in tboundary:
        print(f"        !! {x['detail']}")
    print(f"Kategori error       : {len(tkategori)} temuan")
    for x in tkategori:
        print(f"        !! {x['detail']}")
    print(f"Kontrak CSS error    : {len(tcss)} temuan")
    for x in tcss:
        print(f"        !! {x['detail']}")
    print(f"Versi & riwayat      : {len(tversi)} temuan")
    for x in tversi:
        print(f"        !! {x['detail']}")

    print("-" * 72)
    print(f"Total temuan keras: {keras} — hasil: {'LULUS ✔' if lulus else 'GAGAL ✘'}")

    keluaran = {
        "hari": HARI,
        "fase": "F5 — Pengalaman Interaktif",
        "hasil": "LULUS" if lulus else "GAGAL",
        "temuan_keras": keras,
        "pengukuran": 6,
        "temuan": semua,
    }
    JSON_KELUARAN.write_text(
        json.dumps(keluaran, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Riwayat tersimpan: {JSON_KELUARAN.relative_to(AKAR)}")
    return 0 if lulus else 1


if __name__ == "__main__":
    sys.exit(main())
