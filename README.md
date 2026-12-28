<div align="center">

<img src="docs/assets/banner.svg" alt="gunara.web.id — Personal Command Center" width="100%"/>

<br/>

<a href="https://gunara.web.id"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=22&duration=2800&pause=1100&color=F59E0B&center=true&vCenter=true&repeat=true&lines=Satu+Otak%2C+Banyak+Organ.;Struktur+Sebelum+Karya.;Sistem+Sebelum+Skala.;V+%E2%86%92+K+%E2%86%92+A+%E2%86%92+D+%E2%86%92+P+%E2%86%92+S+%E2%86%92+M+%E2%86%92+L+%E2%86%92+E." alt="Mengetik: satu otak banyak organ"/></a>

<br/>

<!-- badge utama -->
[![Next.js](https://img.shields.io/badge/Next.js-16-0A1628?style=for-the-badge&logo=nextdotjs&logoColor=F59E0B)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-0A1628?style=for-the-badge&logo=react&logoColor=F59E0B)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-0A1628?style=for-the-badge&logo=typescript&logoColor=F59E0B)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0A1628?style=for-the-badge&logo=tailwindcss&logoColor=F59E0B)](https://tailwindcss.com)
[![Bun](https://img.shields.io/badge/Bun-Runtime-0A1628?style=for-the-badge&logo=bun&logoColor=F59E0B)](https://bun.sh)

<!-- badge kualitas -->
[![WCAG AAA](https://img.shields.io/badge/WCAG-AAA_9.01%3A1-F59E0B?style=for-the-badge&logo=webaccessibilityinitiative&logoColor=0A1628)](#-sistem-warna-tersertifikasi)
[![License MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge&logo=opensourceinitiative&logoColor=0A1628)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Produksi-F59E0B?style=for-the-badge&logo=statuspage&logoColor=0A1628)](https://gunara.web.id)
[![Versi](https://img.shields.io/badge/VERSI_v1.3.0.5-DAY_05-F59E0B?style=for-the-badge)](VERSIONING.md)
[![Roadmap 99 Hari](https://img.shields.io/badge/ROADMAP-99_HARI_10_FASE-0A1628?style=for-the-badge&labelColor=060D1F)](ROADMAP.md)
[![Kunjungan](https://komarev.com/ghpvc/?username=gunaracorp&label=PENGUNJUNG&color=F59E0B&style=for-the-badge)](https://github.com/gunaracorp/gunarawebid)

<br/>

**gunara.web.id** adalah pusat kendali ekosistem digital **Gugun Gunara** — arsitek di balik
**Gunara OS** (165 dokumen arsitektur kelembagaan), metodologi **UMEA / Hukum Minimum Usaha**,
**G-DOS**, dan **UWA-7**. Satu otak, banyak organ.

[🚀 Kunjungi Situs Langsung](https://gunara.web.id) ·
[📖 Brand Guideline PDF](docs/brand/gunara-brand-guideline.pdf) ·
[🧰 Tools Kontras](tools/contrast.py) ·
[🐛 Laporkan Bug](https://github.com/gunaracorp/gunarawebid/issues)

<br/>

</div>

<!-- ══════════════════════ GALERI ══════════════════════ -->

## Galeri Antarmuka

<div align="center">

| Dark Mode — Hero | Light Mode — Hero |
| :---: | :---: |
| <img src="docs/assets/preview-hero-dark.png" alt="Hero dark mode" width="100%"/> | <img src="docs/assets/preview-hero-light.png" alt="Hero light mode" width="100%"/> |

| Metodologi — Tabs Interaktif | Ekosistem — 6 Domain |
| :---: | :---: |
| <img src="docs/assets/preview-methodology.png" alt="Section metodologi" width="100%"/> | <img src="docs/assets/preview-ecosystem.png" alt="Section ekosistem" width="100%"/> |

| Brand System — Palet & Kontras | CTA — Kontak |
| :---: | :---: |
| <img src="docs/assets/preview-brand-system.png" alt="Sistem warna brand" width="100%"/> | <img src="docs/assets/preview-cta.png" alt="Section kontak" width="100%"/> |

</div>

<!-- ══════════════════════ FITUR ══════════════════════ -->

## Fitur Utama

- **Personal Command Center** — satu halaman memetakan seluruh ekosistem digital: metodologi, ekosistem domain, dan sistem identitas.
- **DNA Formula Interaktif** — rumus `V → K → A → D → P → S → M → L → E` di hero dengan animasi reveal bertahap.
- **Scroll Storytelling Hero** — panggung sinematik 420vh: sembilan huruf DNA berurutan dengan garis koneksi yang tergambar (`useScroll + useTransform`), animasi GPU-only (transform & opacity), dan fallback statis penuh tanpa JS/reduced-motion; audit statis `audit_scroll_story.py` menolak animasi properti layout (Day 46).
- **Loading States Tersertifikasi** — skeleton bermerek menebak struktur halaman (29 loading.tsx di seluruh rute), spinner bermerek hanya untuk proses > 300ms, optimistic UI untuk aksi salin; audit statis `audit_loading.py` menolak rute tanpa loading, spinner liar & animate-pulse (Day 47).
- **Mobile Experience Pass** — dock jempol: tiga aksi utama (menu, ⌘K, konsultasi) di seperempat bawah layar dengan safe-area iPhone; kontrak touch target ≥44px, tap-highlight bermerek di `(pointer: coarse)`, konteks hover selalu berpasangan `active:`; `overflow-x: clip` menjamin nol scroll horizontal dari iPhone SE sampai foldable; audit statis `audit_mobile_pass.py` memindai 93 berkas publik (Day 48).
- **404 & Error States Bermerek** — terminal G-DOS di 404 memindai alamat dan menawarkan tiga rute terdekat dengan persen kemiripan (Levenshtein + substring + kata kunci atas 15 rute resmi); error boundary publik & global dengan pesan manusiawi per kategori, digest, dan CTA dukungan; setiap error terkategorikan enam pintu (RENDER/JARINGAN/HIDRASI/SUMBERDAYA/AUTENTIKASI/LAINNYA) dan terbaca distribusinya di dasbor observabilitas; audit statis `audit_error_states.py` (Day 49).
- **Aksesibilitas Pass 1** — situs dioperasikan penuh dengan keyboard: nol fokus ghost (elemen tersembunyi keluar dari urutan tab), overlay non-modal pakai semantik `region` (bukan dialog palsu), setiap perubahan dinamis diumumkan pembaca layar (salin warna, progres UWA-7, tier UMEA live, hasil asesmen); satu `h1` di seluruh 15 halaman publik; audit statis `audit_aksesibilitas.py` 7 pengukuran (Day 50).
- **UX Testing Round 1** — kit testing terkunci: 5 peserta × 3 persona prospek, 5 skenario tugas dengan kriteria sukses & waktu target, temuan berprioritas P0/P1/P2 yang semuanya bersertifikat bukti kode (kalkulator tanpa salin hasil, form tanpa SLA, metodologi tanpa taut alat, hero tanpa audiens), kekuatan yang dijaga, dan backlog fase 6; dasbor `/internal/ux-testing` + protokol moderated think-aloud di `docs/brand/ux-testing.md` (Day 52, fase 5 ditutup).
- **Autodeploy Vercel** — `vercel.json` mengunci framework nextjs, region `sin1`, autodeploy branch `main`, dan empat header keamanan di lapisan deploy: setiap push ke `main` langsung build + deploy tanpa langkah manual.
- **Command Palette ⌘K Ganda** — palet publik (seluruh situs + alat + artikel jurnal) dan palet internal (CMS + dasbor) — satu gaya terminal G-DOS, dua wilayah.
- **Suite Alat Interaktif** — Kalkulator Tier UMEA, UWA-7 Explorer (checklist tersimpan), dan Self-Assessment Maturity Digital: gratis, jalan di peramban, tanpa kirim data.
- **Analitik Privasi-First** — tanpa cookie: IP di-hash garam harian, 14 event konversi terukur, dasbor internal + ekspor CSV; banner persetujuan GDPR/UU PDP dua pilihan.
- **Observabilitas** — log error tiga jalur (klien/boundary/API) dengan fingerprint dedup, health endpoint ping database, error budget SLO 99,9% di dasbor.
- **PWA Baseline** — manifest + ikon maskable + service worker network-first + halaman offline bergaya terminal; situs bisa dipasang.
- **OG Image Brand Otomatis** — 8 rute statis digambar saat build dengan frame blueprint navy-amber; artikel CMS punya generator dinamis 1200×630.
- **Mesin Buletin** — langganan dari footer/landing, honeypot + rate limit, unsubscribe satu klik via token, dasbor + ekspor CSV.
- **Security Headers** — HSTS preload 2 tahun, CSP, Permissions-Policy, security.txt (RFC 9116) — di middleware, tanpa bergantung host.
- **Anggaran Performa di CI** — tools/budget.py mengukur gzip riil (JS/CSS/font) dan menahan regressi sebelum deploy.
- **Backup & DR Teruji** — arsip harian + dump JSON + manifest SHA-256, retensi 30 hari, runbook pemulihan satu halaman yang sudah dipraktikkan.
- **Dual Theme** — mode gelap (default) dan terang dengan transisi halus; token warna terpusat di CSS variables.
- **Mikro-Interaksi Tersertifikasi** — motion token 150/300/600ms + tiga kurva easing, fisika spring pada tombol/kartu/tab, audit statis `audit_mikrointeraksi.py` menolak durasi liar & elemen tanpa jawaban fokus (Day 45).
- **Sistem Warna Tersertifikasi** — tabel kontras WCAG riil, dihitung dengan script Python, bukan klaim kosong.
- **Aksesibilitas** — semantic HTML, skip-link, `aria-labelledby`, dukungan `prefers-reduced-motion`, radiogroup/aria-live di semua form.
- **Performa** — Next.js 16 Turbopack, React 19, font self-hosted via `next/font` (Sora, Manrope, JetBrains Mono), gambar AVIF/WebP.

<!-- ══════════════════════ FILOSOFI ══════════════════════ -->

## Filosofi & DNA Formula

Setiap keputusan desain situs ini lahir dari satu rumus belajar seumur hidup:

```text
   V ──→ K ──→ A ──→ D ──→ P ──→ S ──→ M ──→ L ──→ E
   │     │     │     │     │     │     │     │     └─ Eksistensi
   │     │     │     │     │     │     │     └─────── Lepas
   │     │     │     │     │     │     └───────────── Mandekati
   │     │     │     │     │     └─────────────────── Sabar
   │     │     │     │     └───────────────────────── Perduli
   │     │     │     └─────────────────────────────── Dikuasai
   │     │     └───────────────────────────────────── Amanah
   │     └─────────────────────────────────────────── Kuasai
   └───────────────────────────────────────────────── Verifikasi
```

Empat prinsip yang mengikat seluruh sistem:

| Prinsip | Makna |
| :--- | :--- |
| **Struktur sebelum karya** | Arsitektur didokumentasikan (UWA-7) sebelum satu baris kode ditulis. |
| **Sistem sebelum skala** | Skala tidak dikejar — sistem yang membuat skala tak terhindarkan. |
| **Function-first** | Setiap domain adalah organ dengan satu fungsi spesifik, tanpa duplikasi. |
| **Satu otak, banyak organ** | gunara.web.id adalah pusat kendali; semua domain terhubung ke satu sumber kebenaran. |

<!-- ══════════════════════ METODOLOGI ══════════════════════ -->

## Tiga Doktrin, Satu Fondasi

### UMEA — Universal Minimum Enterprise Architecture

Tangga organisasi dari unit terkecil yang tetap bisa bertahan hidup:

| Tier | Nama | Analogi |
| :--- | :--- | :--- |
| UMEA-03 | Sel Survival | Gerobak makanan |
| UMEA-05 | Sel Peluncuran | Warung keluarga |
| UMEA-07 | Organisasi Inti | Bengkel hidup |
| UMEA-10 | Organisasi Operasional | Kapal kerja |
| UMEA-15 | Organisasi Skala | Armada niaga |
| UMEA-21 | Organisasi Tangguh | Resilient enterprise |

### G-DOS — Gugun Digital Operating System

Paket peluncuran yang dipilih sesuai skala target:

| Pack | Nama |
| :--- | :--- |
| D-10 | Minimum Launch Pack |
| D-21 | Professional Foundation |
| D-39 | International Scale |
| D-75 | Enterprise Architecture |
| D-165 | Institutional Architecture |

### UWA-7 — Unified Web Architecture

Tujuh lapisan yang memandu setiap proyek web di ekosistem:

`01 Alam Fisik` · `02 Akal` · `03 Ilmu` · `04 Penglihatan` · `05 Rahmah` · `06 Otoritas` · `07 Waktu`

<!-- ══════════════════════ EKOSISTEM ══════════════════════ -->

## Ekosistem Digital

| Domain | Status | Fungsi |
| :--- | :---: | :--- |
| [digiman.id](https://www.digiman.id) | <img src="https://img.shields.io/badge/AKTIF-16A34A?style=flat-square" alt="Aktif"/> | 165 dokumen siap pakai dalam 20 domain kepemimpinan, tier P0–P3 — dari Gunara OS Core (39 dokumen) hingga Super Organisasi (165 dokumen). |
| [gconsultant.web.id](https://www.gconsultant.web.id) | <img src="https://img.shields.io/badge/AKTIF-16A34A?style=flat-square" alt="Aktif"/> | Konsultasi & pendampingan strategi. |
| [muhdin.id](https://muhdin.id) | <img src="https://img.shields.io/badge/AKTIF-16A34A?style=flat-square" alt="Aktif"/> | MUHDIN Indonesia — organisasi masa depan. |
| [pusatperizinan.com](https://www.pusatperizinan.com) | <img src="https://img.shields.io/badge/PEMBANGUNAN-F59E0B?style=flat-square" alt="Pembangunan"/> | Pusat layanan perizinan usaha. |
| [juraganwebsite.web.id](https://juraganwebsite.web.id) | <img src="https://img.shields.io/badge/PEMBANGUNAN-F59E0B?style=flat-square" alt="Pembangunan"/> | Gunara OS — mesin produk web. |
| [topmanajemen.biz.id](https://topmanajemen.biz.id) | <img src="https://img.shields.io/badge/PEMBANGUNAN-F59E0B?style=flat-square" alt="Pembangunan"/> | Publikasi manajemen puncak. |

> Prinsip arsitektur ekosistem: **setiap domain satu fungsi** — dibangun di atas infrastruktur bersama, tanpa duplikasi.

<!-- ══════════════════════ BRAND ══════════════════════ -->

## Sistem Warna Tersertifikasi

Kontras dihitung dengan [tools/contrast.py](tools/contrast.py) sesuai algoritma WCAG 2.1 — bukan klaim manual.

<div align="center">

| Midnight Abyss | Midnight Navy | Navy Surface |
| :---: | :---: | :---: |
| <img src="docs/assets/swatches/midnight-abyss.png" alt="#060D1F" width="100%"/> | <img src="docs/assets/swatches/midnight-navy.png" alt="#0A1628" width="100%"/> | <img src="docs/assets/swatches/navy-surface.png" alt="#12233D" width="100%"/> |
| **Snow** | **Amber 500** | **Amber 400** |
| <img src="docs/assets/swatches/snow.png" alt="#F8FAFC" width="100%"/> | <img src="docs/assets/swatches/amber-500.png" alt="#F59E0B" width="100%"/> | <img src="docs/assets/swatches/amber-400.png" alt="#FBBF24" width="100%"/> |

</div>

Pasangan warna paling kritis, hasil pengukuran:

| Kombinasi | Rasio | Level |
| :--- | :---: | :---: |
| **Amber 500** `#F59E0B` di atas **Midnight Abyss** `#060D1F` | **9.01 : 1** | `AAA` |
| Amber 400 `#FBBF24` di atas Midnight Abyss `#060D1F` | 11.59 : 1 | `AAA` |
| Midnight Navy 900 `#0A1628` di atas Amber 500 `#F59E0B` | 8.44 : 1 | `AAA` |
| Mist Foreground `#E6EEF8` di atas Midnight Abyss `#060D1F` | 16.54 : 1 | `AAA` |
| Midnight Navy 900 `#0A1628` di atas Snow Mist `#F8FAFC` | 17.33 : 1 | `AAA` |
| Navy 400 `#5C87B8` di atas Midnight Abyss `#060D1F` | 5.17 : 1 | `AA` |

Ulangi pengukuran sendiri kapan saja:

```bash
bun run contrast        # python3 tools/contrast.py
```

### Tipografi

| Peran | Font | Catatan |
| :--- | :--- | :--- |
| Heading | **Sora** | Geometris, tegas — identitas "arsitek". |
| Body | **Manrope** | Nyaman dibaca panjang. |
| Token / Kode | **JetBrains Mono** | Formula, angka kontras, command palette. |

Semua font dimuat via `next/font` — self-hosted otomatis, tanpa layout shift.

<!-- ══════════════════════ TEKNOLOGI ══════════════════════ -->

## Teknologi

| Lapisan | Teknologi |
| :--- | :--- |
| Framework | Next.js 16 (App Router, Turbopack, standalone output) |
| UI | React 19 · TypeScript 5 · Tailwind CSS 4 · shadcn/ui · Radix UI |
| Animasi | Framer Motion 12 · CSS custom animations |
| Font | Sora · Manrope · JetBrains Mono (`next/font`) |
| Runtime | Bun 1.3+ (dev, build, start) |
| Kualitas | ESLint 9 · WCAG 2.1 contrast checker |

## Struktur Proyek

```text
gunarawebid/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # metadata SEO + JSON-LD Person + ThemeProvider
│   │   ├── page.tsx            # komposisi 7 section
│   │   ├── globals.css         # design tokens navy-amber + animasi
│   │   ├── alat/               # kalkulator UMEA, UWA-7 explorer, asesmen
│   │   ├── buletin/            # landing buletin + API langganan/keluar
│   │   ├── offline/            # fallback PWA (service worker)
│   │   └── api/route.ts        # health check endpoint (ping DB + komponen)
│   ├── components/
│   │   ├── gunara/             # hero, philosophy, methodology, ecosystem,
│   │   │                       # brand-system, contact-cta, header, footer
│   │   └── ui/                 # komponen shadcn/ui
│   ├── hooks/                  # use-toast, use-mobile
│   └── lib/                    # utils, db client
├── docs/
│   ├── assets/                 # banner animasi, screenshot, swatch
│   └── brand/                  # gunara-brand-guideline.pdf (9 halaman)
├── tools/
│   ├── contrast.py             # pengukur kontras WCAG 2.1
│   ├── budget.py               # pengukur anggaran performa gzip
│   ├── contrast-results.json   # 15 pasangan warna terukur
│   └── stamp_pages.py          # penomoran halaman PDF brand guideline
├── docs/ops/                   # runbook DR, kebijakan error budget, vault
├── .github/workflows/          # CI lint+build+budget + snake animation
├── public/                     # logo.svg, gunara-mark.svg, icons/, sw.js
├── prisma/                     # schema database (CMS + analitik + ops)
└── package.json
```

<!-- ══════════════════════ MULAI ══════════════════════ -->

## Mulai Cepat

**Prasyarat:** Node.js >= 20 · Bun >= 1.3

```bash
# 1. Clone
git clone https://github.com/gunaracorp/gunarawebid.git
cd gunarawebid

# 2. Install dependensi
bun install

# 3. Mode pengembangan (http://localhost:3000)
bun run dev

# 4. Build produksi + jalankan
bun run build
bun run start
```

Atau dengan npm/pnpm — semua skrip kompatibel:

```bash
npm install && npm run dev
```

### Skrip

| Perintah | Fungsi |
| :--- | :--- |
| `bun run dev` | Development server di port 3000 |
| `bun run build` | Build produksi standalone + salin static/public |
| `bun run start` | Jalankan hasil build produksi |
| `bun run lint` | ESLint seluruh proyek |
| `bun run contrast` | Ukur ulang kontras WCAG (Python) |
| `bun run budget` | Ukur anggaran performa gzip (Python) |
| `bun run mobile` | Audit mobile pass: touch target, hover-only, overflow (Python) |
| `bun run test` | Unit test pustaka analitik (Bun) |
| `bun run backup` | Arsip backup DB + konten (retensi 30 hari) |
| `bun run restore` | Pulihkan dari arsip backup terverifikasi |
| `bun run db:generate` | Generate Prisma client |

### Deployment

Rekomendasi mengikuti lapisan **Otoritas** pada UWA-7:

1. Push ke branch `main` — CI membangun dan memverifikasi.
2. Import repo ke [Vercel](https://vercel.com) — zero-config untuk Next.js standalone.
3. DNS diarahkan ke Vercel melalui **Cloudflare** (internet edge G-DOS).
4. Domain produksi: `gunara.web.id`.

<!-- ══════════════════════ ROADMAP ══════════════════════ -->

## Roadmap 99 Hari — v1.0.0.0 → v2.0.0.0

Peta jalan upgrade 99 hari (21 Nov 2026 – 27 Feb 2027) dalam 10 fase mengikuti lapisan UWA-7.
Satu hari = satu roadmap = satu commit = satu entri worklog = satu kenaikan versi.

| Dokumen Tata Kelola | Fungsi |
| :--- | :--- |
| [ROADMAP.md](ROADMAP.md) | Checklist 99 hari — 10 fase, 46 perspektif dewan pakar, target versi per hari |
| [WORKLOG.md](WORKLOG.md) | Log eksekusi harian: hasil, bukti, versi |
| [VERSIONING.md](VERSIONING.md) | Skema versi `MAJOR.MINOR.PATCH.BUILD` Gunara OS |
| [Roadmap PDF](docs/roadmap/gunara-os-roadmap-99-hari.pdf) | Dokumen desain lengkap 99 hari (35 halaman) |
| [Brand Guideline PDF](docs/brand/gunara-brand-guideline.pdf) | Identitas navy-amber v1.0 (9 halaman) |

**Status saat ini:** `v1.7.0.52` · Day 52 (UX Testing Round 1 — kit terkunci, temuan berprioritas berbukti, backlog fase 6) dieksekusi forward · Progres 52/99 hari — **FASE 5 DITUTUP** (Day 51 Sound Design opsional dilewati keputusan pemilik) · Berikutnya: Fase 6 Mesin Konversi (Day 53–62).

**Protokol lanjutan:** buka sesi baru dengan perintah `LANJUTKAN GUNARA-OS DAY-XX` —
seluruh hari tersisa dieksekusi berurutan, lengkap dengan update README/worklog/versi.

<details>
<summary><b>Ringkasan 10 Fase (klik untuk buka)</b></summary>

| Fase | Hari | Fokus | Target |
|---|---|---|---|
| F1 | 1–9 | Fondasi & Tata Kelola | v1.1.0.9 |
| F2 | 10–18 | Otoritas Domain & Produksi (Vercel + Cloudflare) | v1.2.0.18 |
| F3 | 19–30 | Arsitektur Konten (metodologi, blog, layanan) | v1.3.0.30 |
| F4 | 31–40 | Sistem Identitas Visual 2.0 | v1.4.0.40 |
| F5 | 41–52 | Pengalaman Interaktif (kalkulator UMEA, explorer UWA-7) | v1.5.0.52 |
| F6 | 53–62 | Mesin Konversi | v1.6.0.62 |
| F7 | 63–72 | Intelijen & Otomasi AI (G-DOS Copilot) | v1.7.0.72 |
| F8 | 73–84 | Ekosistem & Produk (portal Gunara OS, member area, API) | v1.8.0.84 |
| F9 | 85–92 | Sertifikasi & Tata Kelola Mutu (WCAG 2.2, OWASP) | v1.9.0.92 |
| F10 | 93–99 | Peluncuran Peradaban v2.0.0.0 | v2.0.0.99 |

</details>

<details>
<summary><b>Capaian generasi 1 (klik untuk buka)</b></summary>

- [x] Sistem identitas navy-amber + token terpusat
- [x] 7 section lengkap dengan animasi reveal
- [x] Sertifikasi kontras WCAG (script terukur)
- [x] Brand guideline PDF 9 halaman
- [x] Analitik privasi-first + persetujuan (Day 05)
- [x] Security headers & security.txt (Day 06)
- [x] Anggaran performa di CI (Day 07)
- [x] Observabilitas & error budget (Day 08)
- [x] Backup/restore teruji + runbook DR (Day 09)
- [x] OG image semua rute + paket ikon lengkap (Day 14–15)
- [x] PWA baseline + halaman offline (Day 16)
- [x] Mesin buletin footer→landing→dasbor (Day 25)
- [x] Command palette publik ⌘K (Day 41)
- [x] Suite alat interaktif UMEA/UWA-7/asesmen (Day 42–44)
- [x] Pass mikro-interaksi: motion token + spring + audit statis (Day 45)
- [x] Scroll storytelling hero: koreografi DNA + garis tergambar + fallback statis (Day 46)
- [x] Skeleton & loading states: 29 loading.tsx + spinner bermerek + optimistic copy (Day 47)
- [x] Mobile experience pass: dock jempol + kontrak 44px + hover/active pasangan + nol overflow horizontal (Day 48)
- [x] 404 & error states: terminal pencari jalan + saran rute terdekat + boundary global + kategori enam pintu (Day 49)
- [x] Aksesibilitas pass 1: nol fokus ghost + pengumuman dinamis + semantik overlay + satu h1 per halaman (Day 50)
- [x] UX testing round 1: kit terkunci 5 peserta × 5 skenario + temuan berprioritas berbukti + backlog fase 6 — fase 5 ditutup (Day 52)
- [ ] Foto profil resmi menggantikan placeholder (terjadwal ulang di roadmap 99 hari)
- [ ] Halaman Gunara OS di juraganwebsite.web.id → Day 73
- [ ] Multi-bahasa (id / en) via `next-intl` → Day 29

</details>

<!-- ══════════════════════ STATS ══════════════════════ -->

## Statistik Repository

<div align="center">

<img height="170" src="https://github-readme-stats.vercel.app/api?username=gunaracorp&show_icons=true&hide_border=true&bg_color=00000000&title_color=F59E0B&text_color=E6EEF8&icon_color=F59E0B" alt="Statistik GitHub gunaracorp"/>
&nbsp;
<img height="170" src="https://streak-stats.demolab.com?user=gunaracorp&hide_border=true&background_transparency=0&ring=F59E0B&fire=FBBF24&currStreakLabel=F59E0B&sideLabels=A9BCD6&dates=5C87B8&currStreakNum=E6EEF8&sideNums=E6EEF8&maxStreakNum=E6EEF8" alt="Streak kontribusi"/>

<br/>

<img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=gunaracorp&layout=compact&hide_border=true&bg_color=00000000&title_color=F59E0B&text_color=E6EEF8&langs_count=8" alt="Bahasa terbanyak"/>
&nbsp;
<img height="170" src="https://github-profile-trophy.vercel.app/?username=gunaracorp&no-frame=true&no-bg=true&column=4&title_color=F59E0B&icon_color=FBBF24&text_color=E6EEF8" alt="Trofi profil"/>

<br/>

### Animasi Kontribusi

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gunaracorp/gunarawebid/output/github-contribution-grid-snake-dark.svg"/>
  <img src="https://raw.githubusercontent.com/gunaracorp/gunarawebid/output/github-contribution-grid-snake.svg" alt="Animasi ular kontribusi"/>
</picture>

_Dihasilkan otomatis oleh [GitHub Actions](.github/workflows/snake.yml) setiap 12 jam._

</div>

<!-- ══════════════════════ KONTRIBUSI ══════════════════════ -->

## Kontribusi

Improvement dipersilakan mengikuti rambu brand:

1. Fork repo ini.
2. Buat branch fitur: `git checkout -b fitur/nama-fitur`.
3. Commit mengikuti [Conventional Commits](https://www.conventionalcommits.org/id/v1.0.0/): `feat: ...`, `fix: ...`, `docs: ...`.
4. Pastikan `bun run lint` dan `bun run build` lulus.
5. Buka Pull Request ke `main`.

Palet dan tipografi **tidak boleh diubah tanpa sinkronisasi** dengan [docs/brand/gunara-brand-guideline.pdf](docs/brand/gunara-brand-guideline.pdf) — konsistensi adalah bagian dari sistem.

## Lisensi

- **Kode** dirilis di bawah [MIT License](LICENSE) — bebas dipelajari, digunakan, dan dimodifikasi.
- **Identitas merek** (nama Gunara, logo, palet warna, brand guideline, metodologi UMEA / G-DOS / UWA-7) adalah hak milik **Gugun Gunara** dan tidak termasuk dalam lisensi kode.

---

<div align="center">

**Dibangun mengikuti UWA-7 · Dikelola lewat G-DOS · Diarsiteki dengan UMEA**

[gunara.web.id](https://gunara.web.id) · [digiman.id](https://www.digiman.id) · [gconsultant.web.id](https://www.gconsultant.web.id) · [muhdin.id](https://muhdin.id)

<br/>

<img src="https://img.shields.io/badge/STRUKTUR_SEBELUM_KARYA-0A1628?style=for-the-badge&labelColor=060D1F&logoColor=F59E0B"/>

<br/><br/>

© 2026 Gugun Gunara — Satu otak, banyak organ.

</div>
