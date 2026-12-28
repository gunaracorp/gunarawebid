# WORKLOG — GUNARA OS

> Log eksekusi harian roadmap 99 hari. Satu entri per hari kerja, tiga jejak wajib:
> commit + worklog + versi. Format entri: `#NNN · Day XX · tanggal · vX.Y.Z.N`.

## Status

- **Versi saat ini:** `v1.7.0.52` (Day 52 selesai — UX Testing Round 1)
- **Fase aktif:** Fase 5 (UX & Pengujian) DITUTUP Day 52 — masuk Fase 6 Mesin Konversi (Day 53–62)
- **Progres:** 52/99 hari — SETENGAH JALAN LEWAT (Day 51 Sound Design bersifat opsional, dilewati keputusan pemilik — kit & preferensi dapat dieksekusi kapan pun tanpa menggeser urutan)
- **Protokol lanjutan:** buka sesi baru dengan `LANJUTKAN GUNARA-OS DAY-XX`

## Entri

### #052 · Day 52 · Jum 1 Jan 2027 · `v1.7.0.50 → v1.7.0.52`

**Judul:** UX Testing Round 1 — Kebenaran dari Manusia Nyata, Fase 5 Ditutup (BUILD: ux testing)

**Hasil:**
- **Kit testing terkunci sebagai satu sumber kebenaran** (`ux-testing.ts`, lib baru): rencana rekrutmen 5 peserta atas 3 persona prospek ROADMAP (2 konsultan, 2 pemilik usaha, 1 pengelola organisasi — tiap peserta membawa latar, motivasi, ukuran sukses), 5 skenario tugas terkunci (U-01 pahami Gunara ≤60 dtk → U-02 metodologi → U-03 self-assessment sampai hasil → U-04 kalkulator + bawa hasil keluar → U-05 kontak tanpa menu; tiap skenario: kalimat tugas dibacakan persis, rute mulai, langkah kunci, kriteria sukses, waktu target, isyarat bahaya), temuan Round 1 berprioritas, kekuatan yang wajib dijaga, backlog fase 6 — semuanya fungsi murni tanpa I/O, dasbor hanya membaca
- **Round 1 dijalankan sebagai walkthrough struktural dengan bukti kode** (bukan opini): setiap temuan membawa berkas + kejadian yang bisa diperiksa ulang — T1 kalkulator UMEA tanpa cara membawa hasil keluar (pencarian salin/unduh/cetak di `umea-kalkulator.tsx` bernilai nol — hasil mati di peramban, momen konversi terpanas hilang; P1 FRIKSI), T2 form kontak tanpa ekspektasi waktu jawaban (pesan sukses hanya "akan dijawab dari jalur yang tepat" tanpa garis waktu; P1 FRIKSI), T3 halaman metodologi tidak menautkan satu pun alat interaktif (nol `href="/alat/*"` — funnel teori→praktik putus; P2 PELUANG), T4 hero belum menyebut untuk siapa situs ini (h1 + sub hanya produk, tanpa audiens/manfaat; P2 KEBINGUNGAN); keempatnya dipetakan ke Fase 6 Mesin Konversi (Day 53–62) — B-01 salin ringkasan kalkulator (pola `use-salin-optimis` Day 47 + pengumuman sr-only Day 50), B-02 SLA waktu jawaban form, B-03 CTA alat di metodologi, B-04 kalimat audiens hero, B-05 eksekusi sesi manusia nyata 5 peserta
- **Kekuatan yang wajib dijaga dicatat selaras** — hasil asesmen menawarkan langkah berikutnya (`/alat/umea` + `/kontak` di `asesmen.tsx`), ContactCta hadir di 4 jalur utama, kontrak sentuh 44px Day 48–50 hidup di semua CTA, form kontak lengkap label + sukses optimis: iterasi fase 6 dilarang merusak hal yang sudah benar
- **Dasbor panel baru** (`/internal/ux-testing`, halaman baru): h1 "UX Testing Round 1" + kicker PROTOKOL TERKUNCI · FASE 5 DITUTUP, empat kartu ringkasan (peserta/skenario/temuan/backlog dengan total target waktu dihitung dari lib), rencana rekrutmen 5 kartu persona, 5 kartu skenario (kutipan tugas berbingkai amber, kriteria sukses vs isyarat bahaya berdampingan, chip target waktu, penanda temuan per skenario), temuan berprioritas dengan chip warna P0 merah/P1 amber/P2 netral + BUKTI/DAMPAK/REKOMENDASI/SASARAN, backlog fase 6 (sumber → sasaran → status), kekuatan yang dijaga — semuanya `aria-labelledby` per seksi, satu h1, gaya dasbor observabilitas (#0a1628/#1b3455/amber)
- **Sisipan infra deploy atas permintaan pemilik** (`vercel.json`, baru): framework nextjs terkunci, region `sin1` (terdekat Indonesia), autodeploy branch `main` eksplisit aktif, empat header keamanan di lapisan deploy (X-Content-Type-Options nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy kamera/mikrofon/geolokasi ditutup) — push ke `main` kini memicu build+deploy otomatis Vercel tanpa langkah manual
- **Auditor statis `scripts/audit_ux_testing.py`** — 8 pengukuran: (1) kit persona — 5 peserta unik, tiga persona roadmap lengkap, tiap peserta latar+motivasi+ukuran sukses; (2) kit skenario — 5 skenario unik lengkap cerita/kriteria/target/isyarat bahaya, waktu target bilangan > 0, rute mulai valid; (3) temuan — ≥4 butir, prioritas & jenis TERTUTUP (P0/P1/P2; FRIKSI/KEBINGUNGAN/PELUANG), bukti+dampak+rekomendasi+sasaran wajib, skenarioId wajib menunjuk skenario nyata; (4) backlog — ≥5 butir, sumberTemuan wajib menunjuk temuan atau PROTOKOL; (5) dasbor panel — 13 kontrak wajib + tepat satu h1; (6) spesifikasi — ≥10 seksi + kata terkunci (moderated/think-aloud/friksi/kebingungan/P0-P2/tertutup tiga pintu/prosedur eksekusi ulang); (7) versi — BUILD == HARI_ROADMAP == 52; (8) sisipan deploy — vercel.json valid JSON, framework/region/autodeploy/header keamanan wajib; riwayat `scripts/ux-results.json` — hasil akhir **LULUS: nol temuan keras**
- **Spesifikasi terkunci** `docs/brand/ux-testing.md` (11 seksi): doktrin manusia nyata adalah hakim (temuan tanpa bukti = opini), anatomi Round 1 tiga lapis (walkthrough struktural → sesi manusia nyata → laporan+backlog dengan skenario & skala yang sama agar bisa dibandingkan satu-satu), rekrutmen 5 peserta (tabel inklusi/eksklusi + imbal jasa santun), protokol sesi moderated think-aloud lima langkah (moderator diam — kegagalan peserta adalah data), skenario terkunci (tabel 5 tugas), skala pencatatan (waktu detik, friksi 0–3, kebingungan 0–3, sukses biner, rekomendasi 0–10), prioritisasi tertutup tiga pintu P0/P1/P2, hasil Round 1 (tabel temuan + pelajaran + kekuatan), backlog fase 6 + protokol ID lanjutan (T5…/B-06…), lingkup audit dikunci 8 pengukuran, Do/Don't + prosedur eksekusi ulang
- **Tata kelola fase:** Fase 5 (UX & Pengujian) ditutup — sesuai VERSIONING, tag anotasi fase `v1.7.0.52` diterbitkan bersama commit ini; Day 51 (Sound Design — Opsional) dilewati keputusan pemilik, kitnya dapat dieksekusi kapan pun tanpa menggeser urutan BUILD=nomor hari

**Pakar:** `E37` UX Research & User Testing (150 th) · `E38` Usability Heuristics (150 th)

### #050 · Day 50 · Rab 30 Des 2026 · `v1.7.0.49 → v1.7.0.50`

**Judul:** Aksesibilitas Pass 1 — Keyboard Penuh, Dibacakan Sempurna (BUILD: a11y pass)

**Hasil:**
- **Fokus ghost dibereskan** (`back-to-top.tsx`): tombol yang disembunyikan visual (`opacity-0` + `pointer-events-none` setelah scroll ke atas) ternyata TETAP di urutan tab — Tab berhenti di tombol tak terlihat; kini `aria-hidden={!visible}` + `tabIndex={visible ? 0 : -1}` — keluar dari urutan tab dan dibungkam dari pembaca layar saat tersembunyi (temuan keras auditor baru)
- **Semantik overlay ditegakkan** (`consent-banner.tsx`): banner persetujuan NON-MODAL (tidak memerangkap fokus) yang memakai `role="dialog"` menipu pembaca layar yang menuntut trap; kini `role="region"` + `aria-label` + `aria-live="polite"` — munculnya banner juga diumumkan; modal Radix (palette/sheet/dialog) tetap satu-satunya pemakai semantik dialog
- **Pengumuman dinamis dilengkapi di 4 titik**: (1) salin warna brand-system — ikon Copy→Check hanya berubah visual, kini `<span role="status" class="sr-only">` mengumumkan "Kode warna tersalin"; (2) progres UWA-7 — `progressbar` tidak diumumkan otomatis saat nilainya berganti, kini span sr-only `aria-live` "N dari M butir selesai"; (3) kalkulator UMEA — tier berganti live saat mengetik, panel hasil kini `aria-live="polite" + aria-atomic="true"`; (4) hasil asesmen muncul tanpa perpindahan fokus — wrapper hasil kini `aria-live="polite"`
- **Struktur h1 halaman ditegakkan di 3 halaman bermasalah**: metodologi ternyata TANPA h1 (langsung h3!) — `SectionHeading` mendapat prop `level="h1"` dan judul halaman naik ke h1; ekosistem tanpa h1 (h2 saja) — judul "Sebelas Organ, Satu Peta Orbit" naik ke h1 dengan id dipertahankan; kontak tanpa h1 (halaman hero-centric) — h1 eksplisit sr-only "Kontak Gunara — satu pintu, tertata" ditambahkan; kontrak baru: 15 halaman publik WAJIB tepat satu h1 (motion.h1 & h1-hasil-level dihitung, closing tag tidak)
- **Auditor statis `scripts/audit_aksesibilitas.py`** — 7 pengukuran: (1) gambar berealt — parser tag MULTI-BARIS (grep satu baris tadi keliru: semua 9 <img>/<Image> sebenarnya sudah berealt, temuan lama = false positive); (2) pengumuman dinamis — 11 titik kontrak live/alert/status; (3) fokus ghost — aria-hidden+tabIndex dinamis wajib saat visual disembunyikan; (4) overlay semantik — region untuk non-modal, aria-modal untuk palette, SheetTitle untuk sheet; (5) h1 halaman — 15 halaman page+anchor; (6) form semantik — input wajib label di berkas yang sama (primitif shadcn ui/ dikecualikan — label diberikan pemanggil, dikunci di spesifikasi); (7) skip/lang/fokus — skip-link tersambung, lang=id, CSS skip-link:focus memunculkan, kontrak focus-visible hidup; riwayat `scripts/aksesibilitas-results.json` — hasil akhir **LULUS: nol temuan keras** (auditor menemukan & menuntaskan 9 temuan saat pertama jalan)
- **Warisan dikunci** (spesifikasi §1): skip-link, lang, fokus terlihat (Day 45), reduced-motion, trap Radix, radiogroup asesmen, progressbar UWA-7, label UMEA — semuanya sudah ada dari hari-hari sebelumnya dan kini terdokumentasi sebagai kontrak permanen
- **Spesifikasi terkunci** `docs/brand/aksesibilitas.md`: doktrin keyboard penuh & dibacakan sempurna, tabel 9 temuan yang dituntaskan, kontrak h1, kontrak pengumuman dinamis (apa/bagaimana/dilarang), kontrak fokus & overlay, gambar & form, lingkup audit 7 pengukuran, batas pass 1 (pass 2 = Day 57: uji NVDA/VoiceOver penuh), Do/Don't, prosedur eksekusi ulang

**Pakar:** `D34` Accessibility & WCAG Auditor (150 th) · `D28` UX Architecture & Information Design (150 th)

### #049 · Day 49 · Sel 29 Des 2026 · `v1.7.0.48 → v1.7.0.49`

**Judul:** 404 & Error States — Kegagalan Punya Tata Bahasa (BUILD: error states)

**Hasil:**
- **Terminal Pencari Jalan** (`terminal-404.tsx`, komponen baru + `not-found.tsx` didesain ulang): halaman 404 kini jendela terminal G-DOS — bar judul titik status, boot log, kursor amber berkedip — yang memindai alamat yang salah dan menawarkan jalan keluar; tiga lantai sesuai doktrin situs: tanpa JS server mengirim blok statis (`SCAN` menunggu, `STATUS: ALAMAT TIDAK DIKENAL`, tiga pintu cepat), markup klien pertama identik via gerbang `useSyncExternalStore` (pola Day 44/46), setelah hidrasi `usePathname` membaca alamat asli dan `aria-live` mengumumkan hasil; CTA trio (Beranda primer amber / Peta Ekosistem / Dukungan) + enam kartu pintu cepat — semua rute dari `RUTE_PUBLIK`, kontrak Day 48 tetap hidup di halaman kegagalan (CTA `min-h-12`, kartu `gn-touch min-h-14`, tautan terminal `gn-tap min-h-11`)
- **Mesin saran rute terdekat** (`saran-rute.ts` + `rute-publik.ts`, lib baru): 15 rute resmi sebagai sumber kebenaran tunggal dengan kata kunci bantu; tiga sinyal kemiripan digabung — Levenshtein antar alamat ternormalisasi (typo & huruf hilang), substring (`/blog/tulis ⊃ /blog`, +0.18), kata kunci (+0.22), sub-path keluarga (+0.06) — klem 0..1; ambang 0.34 menjaga saran yang layak: di bawahnya terminal jujur `ROUTE SERUPA: TIDAK ADA` dan menawarkan pintu cepat, bukan saran palsu; maks 3 saran urut skor dengan tie-break leksikal (hasil stabil antar render); fungsi murni tanpa I/O
- **Error boundary publik didesain ulang** (`error.tsx`): kategori diklasifikasi otomatis (`kategoriDariPesan`) → pesan MANUSIAWI per kategori (`PESAN_MANUSIAWI`) menggantikan kalimat generik — pengguna tahu apa yang terjadi dan apa yang bisa dilakukan; log terminal ringkas dua-tiga baris (jujur tanpa dump stack); digest ditampilkan dengan ajakan dikutip ke dukungan; CTA trio wajib — Muat Ulang (reset), Beranda, DAN DUKUNGAN `/kontak` (tugas roadmap "CTA dukungan"); laporan ke `gn:error` kini terkategori: `[error-boundary] [KATEGORI] pesan`
- **Global-error boundary baru** (`global-error.tsx`): lapisan terakhir yang menangkap kegagalan ROOT LAYOUT (header/footer/provider) — sebelumnya tidak ada; wajib merender `<html><body>` sendiri + mengimpor `globals.css` karena root layout digantikan penuh; kontrak sama: kategori → pesan manusiawi → laporan `gn:error` → Muat Ulang Penuh + Gerbang Utama + dukungan
- **Kategori error enam pintu** (`kategori-error.ts`, lib baru): kategori TERTUTUP — RENDER, JARINGAN, HIDRASI, SUMBERDAYA, AUTENTIKASI, LAINNYA (jaring pengaman — klasifikasi selalu beri jawaban); pemetaan pola pesan/stack diuji berurutan dari yang paling spesifik; `LABEL_KATEGORI` + `PESAN_MANUSIAWI` lengkap per kategori; klasifikasi dilakukan saat PEMBACAAN — tanpa migrasi schema, berlaku surut ke data lama (pengganti Sentry internal sesuai filosofi tanpa pihak ketiga Day 08)
- **Dasbor observabilitas terkategorikan** (`observabilitas.ts` + halaman observabilitas): `ringkasanError` kini menghitung distribusi per kategori dari SELURUH sidang 30 hari (bukan 25 teratas) + setiap sidang membawa kategorinya; dasbor menambah section "Distribusi Kategori — 30 Hari" (enam bar horizontal amber dengan `aria-label` per bar) dan chip kategori amber pada tiap sidang — arus perbaikan terbaca, bukan sekadar jumlah
- **Kontrak CSS error** (`globals.css` § 404 & ERROR STATES): keyframes `gn-term-baris` (baris muncul berurutan — transform+opacity SAJA, 320ms `--ease-out-soft`, delay bertingkat) dan `gn-kursor` (kedip opacity SAJA, `steps(1)` 1.1s — tanpa scale/blur); keduanya mati penuh di guard `prefers-reduced-motion`; tanpa animasi JS di terminal (tanpa requestAnimationFrame) — gerak hanya CSS, JS hanya mengganti konten
- **Auditor statis `scripts/audit_error_states.py`** — 6 pengukuran pada 11 berkas tetap: (1) kontrak 404 — PublicShell/Terminal404/VERSI/CTA trio/pintu cepat ≥9 tautan/min-h 44px/rute wajib resmi dari RUTE_PUBLIK; (2) saran route — Levenshtein/ambang eksplisit/maks 3/gerbang hidrasi/aria-live/gn-tap/tanpa animasi JS; (3) error boundary — gn:error terkategori/pesan manusiawi/CTA dukungan/digest/global-error wajib ada dengan `<html>` sendiri; (4) kategori — enam pintu tertutup/LAINNYA wajib/distribusi dari seluruh baris/dasbor chip+aria-label; (5) kontrak CSS — keyframes GPU-only + guard RM + steps(1); (6) versi — v1.7.0.49 + HARI_ROADMAP=49 + larangan angka versi keras di 404; riwayat `scripts/error-results.json` — hasil akhir **LULUS: nol temuan keras**
- **Pengukuran versi auditor mobile dinaikkan** (`audit_mobile_pass.py` Day 48→49): dari angka keras `v1.7.0.48` (basi tiap hari) ke **sinkron format** — `versi.ts` wajib memenuhi `v1.7.0.{HARI_ROADMAP}`; makna pengukuran tetap (footer & pelabelan rilis wajib sinkron) tanpa perbaikan manual tiap hari; terdokumentasi di spesifikasi §9
- **Spesifikasi terkunci** `docs/brand/error-states.md`: doktrin kegagalan punya tata bahasa, anatomi tiga pintu (404/boundary/global), kontrak 404 tujuh poin, mesin saran (tiga sinyal + ambang), kontrak boundary (tabel), kategori enam pintu (tabel pola + pesan), kontrak gerak, alur laporan→perbaikan, Do/Don't, lingkup audit dikunci, prosedur eksekusi ulang

**Pakar:** `D28` UX Architecture & Information Design (150 th) · `C21` Error Handling & Resilience (150 th)

### #048 · Day 48 · Sen 28 Des 2026 · `v1.7.0.47 → v1.7.0.48`

**Judul:** Mobile Experience Pass — Jempol Pusat Gravitasi (BUILD: mobile pass)

**Hasil:**
- **Dock Jempol** (`dock-jempol.tsx`, komponen baru): nav fixed bawah `lg:hidden` dengan tiga aksi utama situs di seperempat bawah layar — Menu (event `gn:menu`), Cari (event `gn:palette`), Konsultasi (`/kontak`) — target 56px (`h-14`), safe-area iPhone bawaan kelas `.gn-dock` (`env(safe-area-inset-bottom)`), animasi masuk keyframes `gn-dock-masuk` (translateY+opacity saja, delay 350ms) yang mati penuh di `prefers-reduced-motion`; umpan balik tekan satu detak via `onPointerDown` → kelas tekan, lepas di `pointerup/pointercancel` global; markup SSR & klien identik (SEO tetap utuh); header menjadi satu-satunya pemilik state sheet — dock tinggal menembakkan event bus
- **Kontrak CSS mobile** (`globals.css` § MOBILE EXPERIENCE PASS): `html, body { overflow-x: clip }` — jaminan keras tanpa scroll horizontal sedetik pun dari 320px sampai foldable; blok `(pointer: coarse)` membungkam bercak abu-abu OS (`-webkit-tap-highlight-color: transparent`) + `touch-action: manipulation` (tanpa jeda double-tap) + `.gn-tap` (`min-height: 44px` untuk tautan teks ramping) + `.gn-touch` (perluasan hit-area ±4px via pseudo-element, visual tombol kecil tetap ramping); blok `(hover: none)` membungkam gerak hover `mi-press/mi-lift/mi-pop` yang bisa nyangkut setelah tap — warna & `:active` tetap hidup
- **Kontrak 44px ditegakkan di 7 titik**: toggle tema/palet/menu header `h-10 → h-11` (44px) + `gn-touch` + `active:scale`, tombol skala jawab asesmen `min-h-10 → min-h-11`, tombol mulai ulang UWA-7 `min-h-9 → min-h-11`, dua tombol PengaturanPrivasi `min-h-10 → min-h-11`, tombol unggah media-library `h-10 → h-11`, tautan kembali CMS & lihat pratinjau post-editor `h-9 → h-11`; tautan footer (situs/ekosistem/legal, 13 tautan) diberi `gn-tap` + mirror `active:translate-x-1`
- **Hover bukan satu-satunya jalan — 22 konteks diberi pasangan `active:`**: tautan inline alat (asesmen ×2, UMEA ×1), tautan privasi/cookie banner ×2, toolbar blok CMS ×4 (+ `gn-touch` pada tombol ikon kecil), toolbar format rich-text ×1, aksi editor ×5, tiga tautan 404, beranda offline, kartu peta situs beranda ×2, chip berita ×2, CTA berdiskusi tentang — sentuhan kini selalu punya jawaban yang sama dengan hover
- **Anti-lompat iOS**: panggung sticky scroll-story `h-screen` berpasangan `h-dvh` (`supports-[height:100dvh]:h-dvh`) — tinggi mengikuti viewport nyata saat toolbar muncul/hilang; `viewportFit: "cover"` di layout.tsx agar `env(safe-area-inset-*)` hidup di perangkat notch
- **Tetangga mundur dari zona jempol**: BackToTop `bottom-20 right-4` di layar sempit (kembali `bottom-6 right-6` di lg), ConsentBanner mengambang `bottom-20` di mobile — tidak ada dua aksi berebut satu titik; dock `z-40` di bawah sheet/dialog Radix & banner
- **Auditor statis `scripts/audit_mobile_pass.py`** — 6 pengukuran di 93 berkas publik (ui/ & internal/ dikecualikan, dikunci di spesifikasi): (1) touch target ≥44px — elemen interaktif berkelas h-8/9/10 tanpa penyelamat = keras, parser tag JSX sadar kutip & kurung; (2) hover-only — kontrol native ber-hover tanpa active:/focus = keras; (3) tanpa scroll horizontal — w-[N>360px] non-dekoratif = keras, tabel min-w wajib wrapper overflow-x-auto, h-screen wajib h-dvh; (4) kontrak CSS mobile — clip/coarse/hover-none/keyframes dock transform-only/guard RM/safe-area; (5) zona jempol — kontrak dock 8 poin + header mendengar gn:menu + tetangga mundur; (6) viewport-fit & versi sinkron; riwayat `scripts/mobile-results.json` — hasil akhir **LULUS: nol temuan** (auditor menemukan & menuntaskan 29 temuan keras saat pertama jalan)
- **Spesifikasi terkunci** `docs/brand/mobile-pass.md`: doktrin jempol pusat gravitasi, anatomi tiga lapis (kontrak CSS/dock/penataan tetangga), kontrak 44px (sumber WCAG/HIG/Material), kontrak sentuhan bermerek 4 poin, kontrak tanpa scroll horizontal, tabel zona jempol, matriks uji 6 perangkat (iPhone SE → foldable), lingkup audit dikunci, Do/Don't, prosedur eksekusi ulang
- **Perbaikan pembawa lampu**: `versi.ts` tertinggal di `v1.7.0.45` sejak Day 46 — kini `v1.7.0.48` + `HARI_ROADMAP = 48`; footer publik, health endpoint, dan pelabelan rilis log error kembali sinkron dengan WORKLOG

**Pakar:** `D33` Responsive & Mobile UX (150 th) · `D28` UX Architecture & Information Design (150 th)

### #047 · Day 47 · Sab 26 Des 2026 · `v1.7.0.46 → v1.7.0.47`

**Judul:** Skeleton & Loading States — Menunggu Punya Tata Krama (BUILD: loading system)

**Hasil:**
- **Sistem skeleton bermerek** (`loading/skeleton-blok.tsx`): 7 blok yang menebak struktur halaman yang datang — `PanggungMemuat` (pembungkus `role="status"` + `aria-live` + teks sr-only per konteks), `SkJudulHalaman`, `SkKartuArtikel` (16:9 → CLS nol), `SkRangkaArtikel`, `SkBarisDaftar`, `SkPanelDasbor`, `SkRangkaEditor` — bukan spinner kosong di tengah ruang kosong
- **29 `loading.tsx` dilindungi** — seluruh direktori rute ber-page.tsx (blog & [slug], buletin, alat + 3 instrumen, ekosistem, metodologi, tentang, layanan, kontak, faq, beranda, 3 dokumen legal, login, grup panel + analitik/observabilitas/cms/media/tulis/[id]) kecuali `api` & `offline`; sebelumnya: nol
- **Gerak tunggal GPU-only**: `.sk-shimmer` (sapuan cahaya translateX 1,4s `--ease-standard`) menggantikan `animate-pulse` di ui/skeleton — satu-satunya gerak skeleton situs; keyframe `gn-berkilau`/`gn-putar` transform-only, keduanya dimatikan penuh di `prefers-reduced-motion` (balok & cincin tetap tampak statis)
- **Spinner bermerek `SpinnerGunara`** — cincin SVG busur amber (155°) di atas cincin dasar redup, rotasi `gn-putar` 0,9s linear, 4 ukuran; doktrin **hanya untuk proses > 300ms**; Loader2/animate-spin liar dilenyuhkan di 6 komponen (kontak, buletin, login, media-library ×2, media-picker ×2, post-editor autosave "MENYIMPAN…")
- **Optimistic UI aksi cepat**: hook `useSalinOptimis` — ikon salin langsung berganti centang saat ditekan tanpa menunggu clipboard resolve (pulih 1,4s, fallback textarea manual); dipakai swatch brand-system (event `salin_warna` ikut terkirim) & salin-tautan media-library (toast instan sebelum tulis)
- **Auditor statis `scripts/audit_loading.py`** — 6 pengukuran: cakupan loading.tsx per direktori rute (kecuali api/offline), aksesibilitas role="status", larangan animate-spin/Loader2 di luar spinner baku, larangan animate-pulse, keyframes loading bebas properti layout + guard reduced-motion wajib, kontrak SpinnerGunara pada 6 komponen proses; riwayat `scripts/loading-results.json` — hasil akhir **LULUS: nol temuan** (auditor menemukan & menuntaskan 9 rute anak tanpa loading: alat/umea-uwa7-asesmen dapat rangka instrumen, cms/media grid aset, observabilitas rangka grafik, 4 panel dasbor)
- **Spesifikasi terkunci** `docs/brand/loading.md`: doktrin tata krama menunggu, anatomi 3 gerbang (skeleton/spinner/optimistic), fisika angka (mengapa ambang 300ms, shimmer 1,4s, putar 0,9s), kontrak aksesibilitas, Do/Don't, prosedur eksekusi ulang

**Pakar:** `D28` UX Architecture & Information Design (150 th) · `D27` Motion Graphics & Animation Design (150 th)

### #046 · Day 46 · Sab 26 Des 2026 · `v1.7.0.45 → v1.7.0.46`

**Judul:** Scroll Storytelling Hero — Formula DNA Jadi Narasi yang Bergerak (BUILD: choreography)

**Hasil:**
- **Panggung sinematik 420vh** di beranda (`dna-scroll-story.tsx`, di antara Hero & Philosophy): layar sticky memegang orientasi, sembilan panggung bertukar di tempat mengikuti `useScroll` + `useTransform` — gulir adalah sudut pandang, bukan tombol play
- **Koreografi V→K→A→D→P→S→M→L→E** per panggung: huruf raksasa + label + makna satu kalimat (GERBANG BUKTI → WARNA DI DUNIA), crossfade ±6% progres, geser 28px→0→−28px searah gulir, huruf hantu latar bernapas (scale 0,985→1,07) — rantai 9 simpul di atas menyala berurutan dengan **garis koneksi yang tergambar** (scaleX sumbu amber 0→1), ponsel menukar rantai dengan 9 titik progres
- **GPU-only penuh**: hanya transform & opacity terikat MotionValue di atribut style — nol re-layout; re-render maksimal 8 kali sepanjang 420vh (satu kali per pindah panggung via `useMotionValueEvent`, sisanya di luar React); kelas Tailwind transform tidak boleh menumpang di elemen `motion.*` yang mengikat transform (huruf hantu memakai `y: "-50%"`)
- **Tiga lantai jatuh anggun**: tanpa JS / gagal hidrasi / `prefers-reduced-motion` → `StaticStory` linimasa 9 kartu lengkap dari HTML server — narasi utuh untuk perayap SEO tanpa satu huruf hilang; 9 panggung tetap di DOM pada versi animasi (pembaca layar menyusuri linier), dekorasi `aria-hidden`
- **Auditor statis `scripts/audit_scroll_story.py`** — penegak kaidah kinerja gulir: daftar putih GPU (opacity + keluarga transform) untuk berkas `useScroll/useSpring/useTransform`, larangan properti layout di semua objek gerak `motion.*` + CSS transition/keyframes, kontrak fallback statis & reduced-motion, anggaran trek 300–450vh, koreografi 9 huruf berurutan; riwayat `scripts/scroll-results.json` — hasil akhir **LULUS: nol temuan** (parser kunci sadar shorthand & kutip, diuji sintetis: width/height/left tertangkap, div biasa dikecualikan)
- **Spesifikasi terkunci** `docs/brand/scroll-story.md`: anatomi panggung (420vh, jendela 1/9, ramp ±6%), kontrak kinerja & aksesibilitas tiga lantai, tabel koreografi 9 panggung, Do/Don't tata kelola, prosedur eksekusi ulang

**Pakar:** `D29` Interaction Design Systems (150 th) · `C19` Creative Director (150 th)

### #045 · Day 45 · Jum 25 Des 2026 · `v1.7.0.44 → v1.7.0.45`

**Judul:** Pass Mikro-Interaksi — Setiap Sentuhan Punya Jawaban (BUILD: motion discipline)

**Hasil:**
- **Motion token Fase 4 aktif di kode** (`globals.css`): tiga durasi `--dur-1/2/3` (150/300/600ms) + tiga kurva `--ease-out-soft/--ease-spring/--ease-standard` — dokumentasi tertanam langsung di token, tidak ada lagi angka durasi ad-hoc di komponen
- **Lima utility baku `mi-*`**: `.mi-press` (tombol memantul scale 0.96 spring), `.mi-lift` (kartu terangkat -2px + bayangan navy-amber), `.mi-pop` (chip membesar 5%), `.mi-underline` (garis nav tumbuh dari kiri), `.mi-ring` (fokus keyboard amber baku WCAG 2.4.7) — semuanya dimatikan penuh di `prefers-reduced-motion`, warna tetap hidup
- **Spring physics menyentuh seluruh situs**: `ui/button` (active scale 0.96 + kurva spring bawaan semua varian), `ui/tabs` (trigger scale 0.95), tab metodologi, nav header + tema toggle (ikon berputar), CTA hero/kontak/faq/layanan, 11 kartu ekosistem, 4 kartu prinsip, kartu alat & blog, tangga UMEA, checklist UWA-7, 60 tombol skala asesmen, palet ⌘K ganda, banner persetujuan, form buletin & kontak, back-to-top, topbar internal, login — 63 jawaban `active:*` (sebelumnya 4)
- **Audit statis `scripts/audit_mikrointeraksi.py`** — pasangan contrast.py/budget.py untuk "rasa": mengukur hover/active/focus/disabled per 137 berkas TSX, menolak durasi di luar token, menyimpan `scripts/mi-results.json`; 8 durasi liar ditemukan & dibereskan (dialog 200→300, sheet 500→600, accordion/nav 200→150, input-otp 1000→600, sidebar ×3, blog 500→300)
- **26 berkas diberi jawaban fokus keyboard** yang sebelumnya buta (halaman alat/blog/faq/kontak/buletin/error, 6 dasbor internal, komponen CMS, legal-page, topbar, login) — total 252 jawaban fokus (sebelumnya 115); audit akhir **LULUS: nol temuan**, 3 delegasi fokus sah terdaftar (skip-link CSS, ui/tabs, buttonVariants)
- **Spesifikasi terkunci** `docs/brand/mikrointeraksi.md`: matriks state×komponen, fisika angka (mengapa 0.96, mengapa -2px), kaidah Do/Don't tata kelola, kontrak reduced-motion, prosedur eksekusi ulang hari-hari berikutnya

**Pakar:** `D29` Interaction Design Systems (150 th) · `B16` Privacy & Data Protection (150 th)

### #044 · Day 44 · Jum 25 Des 2026 · `v1.7.0.43 → v1.7.0.44`

**Judul:** Self-Assessment Maturity Digital — Cermin Kematangan Organisasi (BUILD: instrument)

**Hasil:**
- **12 pertanyaan × 4 dimensi** (Struktur, Sistem, Identitas, Eksekusi — masing-masing 3): skala jawaban 0–4 verbal (Tidak → Konsisten) via radiogroup aksesibel (aria-checked)
- **Hasil lengkap**: skor 0–48 → 6 level (Ad Hoc → Selamat → Terstruktur → Tersistem → Tangguh → Institusional), bar skor per dimensi, rekomendasi tier UMEA + pack G-DOS, perbandingan dengan jawaban sebelumnya
- **Privasi total**: jawaban & riwayat tersimpan hanya di localStorage (tanpa POST mana pun) — event `asesmen_selesai` (ke-14) hanya mencatat skor, tanpa isi jawaban; riwayat via useSyncExternalStore (lint bersih)
- **Verifikasi akhir sesi**: smoke test menemukan bug pageview pertama tersimpan `count: 0` (create tanpa count) — diperbaiki `create: { ...opts, count: 1 }`, diverifikasi 3 panggilan → count 3; data smoke test dibersihkan agar dasbor mulai dari nol yang jujur

**Pakar:** `E35` Organizational Assessment & Psychometrics (150 th) · `E17` Human–Computer Interaction (150 th)

### #043 · Day 43 · Jum 25 Des 2026 · `v1.7.0.42 → v1.7.0.43`

**Judul:** UWA-7 Explorer — Tujuh Lapisan Jadi Hidup Interaktif (BUILD: instrument)

**Hasil:**
- **Pemilih 7 lapisan** sidebar + detail per lapisan: prinsip satu kalimat, checklist 3 butir implementasi, contoh nyata dari situs ini (setiap contoh mereferensikan fitur yang benar-benar ada — contrast.py, middleware Day 06, dsb.)
- **Progres tersimpan**: 21 butir checklist di localStorage via useSyncExternalStore + event sinkron — ringkasan per lapisan di sidebar, progres total di atas, tombol mulai ulang
- **Status lapisan tuntas** muncul di sidebar — dari dokumen statis menjadi instrumen kerja

**Pakar:** `E3` Systems Architecture (150 th) · `D29` Interaction Design Systems (150 th)

### #042 · Day 42 · Jum 25 Des 2026 · `v1.6.0.41 → v1.7.0.42`

**Judul:** Kalkulator Tier UMEA — Tangga Organisasi Jadi Interaktif (MINOR: tool suite baru)

**Hasil:**
- **Dua slider nyata** (anggota 1–21, pendapatan Rp 0–500 juta) → posisi tier UMEA seketika: nama, analogi (gerobak → resilient enterprise), fokus struktural
- **Insight doktrin**: sisa kapasitas kursi sebelum naik tier, tier berikutnya + ambangnya, rekomendasi pack G-DOS per tier (D-10 → D-165)
- **Kesehatan HMU**: pendapatan per anggota vs ambang Hukum Minimum Usaha Rp 4,9 juta/bln — indikator layak/tidak dengan warna semantik
- **Tangga visual 6 tier** dengan penanda ANDA DI SINI + CTA konsultasi terlacak analitik (`cta_klik`); hub `/alat` melayani ketiga alat, masuk navigasi utama + sitemap
- **Nol kirim data**: seluruh perhitungan di peramban — alat gratis tanpa email gate

**Pakar:** `A12` Business Architecture & Organization Design (150 th) · `E17` Human–Computer Interaction (150 th) · `D33` Frontend Engineering (150 th)

### #041 · Day 41 · Jum 25 Des 2026 · `v1.5.0.25 → v1.6.0.41`

**Judul:** Command Palette Publik ⌘K — Seluruh Situs Dalam Jangkauan Tangan (MINOR: UX subsystem)

**Hasil:**
- **Palet perintah publik** (`command-palette-publik.tsx`): Ctrl/Cmd+K di semua halaman publik — gaya terminal G-DOS identik dengan palet internal, tapi wilayahnya terpisah (PublicShell) sehingga tidak konflik di area internal
- **Cakupan lengkap**: 9 halaman publik, 3 alat interaktif (UMEA/UWA-7/asesmen), aksi cepat ganti tema, langganan buletin, plus artikel jurnal via fetch malas dari API headless publik (maks 30, cache s-maxage)
- **Pemicu ganda**: keyboard ⌘K/Ctrl-K + tombol pencarian di header (aria-label lengkap) — mobile pun bisa membuka
- **Analitik tersambung**: event `palet_buka` tercatat saat dibuka, `tema_ganti` saat aksi tema dipilih
- **Aksesibilitas**: role dialog + aria-modal, fokus otomatis ke input, ↑↓/Enter/Esc, scroll-into-view item aktif, body scroll terkunci saat terbuka

**Pakar:** `E17` Human–Computer Interaction (150 th) · `D29` Interaction Design Systems (150 th)

### #025 · Day 25 · Jum 25 Des 2026 · `v1.4.0.16 → v1.5.0.25`

**Judul:** Mesin Newsletter — Buletin Doktrin, Leads Ramah dari Footer sampai Dasbor (MINOR: engine baru)

**Hasil:**
- **Skema `LanggananBuletin`** di Prisma/SQLite: email unik, status aktif/berhenti, token unsubscribe acak 32-hex, sumber (footer/buletin), tanggal berhenti
- **API `/api/buletin/langganan`**: validasi zod email ketat, honeypot anti-bot, rate limit 6/menit/IP, reaktivasi otomatis untuk email yang pernah berhenti, jawaban jujur untuk email sudah terdaftar; event konversi ke-13 `buletin_langganan` masuk analitik
- **API `/api/buletin/keluar?token=`**: opt-out satu klik dari tautan surat → status berhenti → redirect konfirmasi visual
- **Form buletin dua mode** (`form-buletin.tsx`): ringkas di footer kolom brand + lengkap di landing; honeypot tersembunyi, aria-live untuk status, disabled saat mengirim
- **Landing `/buletin`**: proposisi nilai (bukan newsletter promosi), tiga kartu janji (ritme/privasi/isi padat), konfirmasi unsubscribe & token salah, catatan arsip publik, tautan silang ke Jurnal — masuk sitemap
- **Dasbor `/internal/buletin`**: kartu (aktif, baru minggu ini, berhenti, rasio sehat), tabel 50 langganan terbaru, ekspor CSV `/api/internal/buletin/export` siap diimpor ke alamat kirim + navigasi topbar baru
- **Katalog event kini 13** — unit test diperbarui: 22/22 hijau

**Pakar:** `E26` Email & Lifecycle Marketing (150 th) · `E3` Systems Architecture (150 th) · `B16` Privacy & Data Protection (150 th)

### #016 · Day 16 · Jum 25 Des 2026 · `v1.3.0.15 → v1.4.0.16`

**Judul:** PWA Baseline — Situs Bisa Dipasang, Menyapa Walau Offline (MINOR: kemampuan baru)

**Hasil:**
- **Manifest PWA** (`src/app/manifest.ts`): nama lengkap + short_name Gunara, warna navy #060d1f, display standalone, 5 ikon (3 standar + 2 maskable), 3 shortcut pintas (Metodologi, Jurnal, Kalkulator UMEA) — id/start_url/scope terkunci ke satu domain
- **Service worker** (`public/sw.js`): navigasi network-first dengan fallback `/offline`, aset build ber-hash + ikon + brand cache-first (immutable), endpoint `/api/*` tidak pernah di-cache, cache per-versi dibersihkan otomatis saat rilis baru
- **Halaman offline** (`/offline`) bergaya terminal G-DOS: panel status (status OFFLINE · cache TERSEDIA · strategi network-first), tombol coba lagi, tautan beranda; noindex + tidak masuk sitemap; precache saat instalasi SW sehingga selalu muncul walau nol jaringan
- **Registrasi progresif** (`sw-registrasi.tsx`): hanya produksi (dev bebas cache), setelah event load, kegagalan dibungkam — PWA bonus, bukan syarat hidup
- **Installability siap Lighthouse**: manifest + ikon maskable 192/512 + service worker fetch handler + start_url — syarat dasar PWA terpenuhi

**Pakar:** `D30` PWA & Offline-First Engineering (150 th) · `D28` Mobile Web Specialist (150 th)

### #015 · Day 15 · Jum 25 Des 2026 · `v1.3.0.14 → v1.3.0.15`

**Judul:** Ikon Aplikasi & Favicon Lengkap — Tajam di Setiap Layar (BUILD: identity)

**Hasil:**
- **`scripts/build_icons.ts`** — merasterisasi `gunara-mark.svg` (sumber tunggal identitas) jadi 6 ikon tajam: 96/192/512 standar, 192/512 maskable (mark 78% di kanvas navy penuh, aman untuk mask apa pun), apple-touch 180 (full-bleed, iOS memotong sendiri)
- **Metadata ikon dilengkapi** (layout): SVG + PNG fallback 96/192 untuk icon, apple-touch untuk iOS — tab browser, bookmark, homescreen, task switcher semuanya kena brand
- **Verifikasi rasterisasi**: sharp menghasilkan 6 berkas, dimensi benar (512/192/180), warna navy-amber utuh (508 warna unik — bukan render kosong)

**Pakar:** `C22` Iconography & Visual Systems (150 th) · `D27` Cross-Platform Design Engineering (150 th)

### #014 · Day 14 · Jum 25 Des 2026 · `v1.3.0.9 → v1.3.0.14`

**Judul:** OG Image Generator Dinamis — Semua Tautan Memancarkan Brand (BUILD: social identity)

**Hasil:**
- **Templat OG bersama** (`src/lib/og-template.tsx`): satu bahasa visual dengan generator OG artikel CMS — bingkai blueprint ganda, monogram, kicker mono, DNA formula amber di kaki gambar
- **8 rute statis digambar saat build** (nol biaya runtime): beranda, metodologi, layanan, ekosistem, jurnal, tentang, kontak, FAQ — via `opengraph-image.tsx` App Router; Twitter Card otomatis ikut
- **Hasil**: setiap tautan gunara.web.id yang dibagikan ke WhatsApp/X/LinkedIn/Facebook memunculkan kartu brand navy-amber — bukan screenshot kosong

**Pakar:** `C19` Social Media Engineering (150 th) · `E40` Brand Identity Design (150 th)

### #009 · Day 09 · Jum 25 Des 2026 · `v1.3.0.8 → v1.3.0.9`

**Judul:** Backup, DR & Credential Vault — Fase 1 Fondasi Tuntas (BUILD: resilience)

**Hasil:**
- **`scripts/backup.sh`** — satu arsip harian: salinan aman SQLite (sqlite3 .backup bila tersedia), dump konten JSON (`scripts/dump-cms.ts`: artikel+blok, kategori, tag, pengaturan, meta media), manifest SHA-256, retensi otomatis 30 hari; env terdeteksi dari env proses > .env.local
- **`scripts/restore.sh` — latihan restore nyata, bukan teori**: verifikasi checksum → ekstrak → database lama diamankan `.pra-restore` → pulihkan → ping Prisma hijau; **teruji roundtrip**: 3 artikel, 3 kategori pulih utuh
- **Runbook DR satu halaman** (`docs/ops/runbook-dr.md`): RPO ≤ 24 jam, RTO ≤ 30 menit, inventaris 6 aset berurut prioritas, prosedur 5 langkah yang bisa disalin-tempel, jadwal cron 02:00 WIB + rule 3-2-1, checklist latihan bulanan/kuartalan
- **Vault checklist** (`docs/ops/vault-checklist.md`): aturan main G-DOS (satu vault, nol secret di repo), inventaris 7 kredensial + jadwal rotasi, audit kuartalan, playbook kebocoran 15 menit; `.env.example` ditambahkan (nama variabel tanpa nilai)
- **Skrip bantu**: `bun run backup`, `bun run restore`, `bun run test` (unit test analitik)
- **Fase 1 (Day 1–9) dinyatakan tuntas**: fondasi tata kelola, analitik, keamanan, performa, observabilitas, dan resiliensi sudah hidup — siap menaik ke Fase 2 Otoritas Domain & Produksi

**Pakar:** `A10` Infrastructure & Operations Architecture (150 th) · `E46` Design QA & Governance Lead (150 th)

### #008 · Day 08 · Jum 25 Des 2026 · `v1.3.0.7 → v1.3.0.8`

**Judul:** Observabilitas & Error Budget — Situs Punya Mata (BUILD: observability)

**Hasil:**
- **Log error di database** (`LogError`): sidang = fingerprint SHA-256(pesan+kepala stack) — error berulang menaikkan hitung, bukan menduplikasi baris; rilis dilabeli dari sumber kebenaran tunggal `src/lib/versi.ts`
- **Tiga jalur masuk**: pelacak klien (`window.onerror` + `unhandledrejection` → sendBeacon, maks 10/muat halaman), error boundary publik `app/error.tsx` bergaya terminal G-DOS dengan tombol coba ulang, dan `catatError()` server-side
- **API `/api/log-error`**: rate limit 20/menit/IP, tanpa cookie/IP/identitas — operasi esensial di luar persetujuan analitik (dijamin privasi)
- **Health endpoint naik kelas** (`/api`): ping database nyata dengan latensi, uptime proses, versi, status komponen — HTTP 503 saat DB mati sehingga siap dimonitor uptime eksternal
- **Dasbor `/internal/observabilitas`**: bar error budget (SEHAT/WASPADA/WAR ROOM), kartu status DB dengan latensi ping, grafik error 14 hari, daftar 25 sidang terbaru dengan stack dipangkas
- **Kebijakan error budget tertulis** (`docs/ops/error-budget.md`): SLO 99,9% → 50 error/30 hari, tabel ambang-tindakan, prosedur war room 60 menit, jaminan privasi
- **Sumber versi tunggal** (`src/lib/versi.ts`): footer publik, footer internal, health endpoint, label rilis error — satu tempat mengubah, semua mengikuti
- **Verifikasi:** lint hijau; smoke test health + error logging di akhir sesi

**Pakar:** `E46` Design QA & Governance Lead (150 th) · `E43` Data & Analytics Engineering (150 th) · `D31` Web Security & Defense (150 th)

### #007 · Day 07 · Jum 25 Des 2026 · `v1.3.0.6 → v1.3.0.7`

**Judul:** Anggaran Performa — Konstitusi Kecepatan Tertanam di CI (BUILD: perf budget)

**Hasil:**
- **`tools/budget.py` — pengukur anggaran gzip riil** (bukan klaim): TOTAL_JS_GZ, CHUNK_MAKS_GZ (proxy first-load < 170 KB), CSS_GZ, FONT_GZ, blacklist aset publik > 300 KB, daftar 10 chunk terbesar untuk pemburuan regressi, catatan historis ke `tools/budget-results.json`
- **Hasil pengukuran Day 07**: total JS 368,2 KB gzip (budget 900) · chunk terbesar 68,3 KB (budget 170) · CSS 22,7 KB (budget 120) · font 205,2 KB (budget 450) — **semua lulus**
- **CI terkunci**: step `Performance budget` masuk workflow setelah build — regressi ukuran tidak bisa naik ke main diam-diam (exit 1 menahan deploy)
- **`next.config.ts` diperketat**: `images.formats` AVIF+WebP (30–50% lebih kecil dari JPEG), `poweredByHeader: false` (satu header identitas kurang bagi pemindai)
- **Font sudah hemat sejak awal**: next/font self-hosted subset latin (Sora+Manrope+JetBrains) — 205 KB gzip total untuk 3 keluarga, tanpa layout shift
- **Skrip baru**: `bun run budget` — ukur ulang kapan saja, format laporan identik dengan contrast.py
- **Keputusan framer-motion dipertahankan**: animasi kunci hero memakai transform/opacity saja (GPU-composited), `useReducedMotion` aktif — penggantian ke CSS murni menurunkan kualitas interaksi tanpa gain signifikan (68 KB chunk terbesar sudah di bawah budget 170 KB)
- **Verifikasi:** budget script diuji terhadap build baseline (exit 0), lint hijau

**Pakar:** `D33` Performance Engineering (150 th) · `D31` Web Security & Defense (150 th)

### #006 · Day 06 · Jum 25 Des 2026 · `v1.3.0.5 → v1.3.0.6`

**Judul:** Security Headers & CSP — Pagar Pertahanan Lapis Pertama (BUILD: hardening)

**Hasil:**
- **Middleware diperluas jadi dua gerbang sekaligus**: pagar keamanan global (semua rute) + penjaga area internal (logika lama dipertahankan 100%)
- **Header keamanan di seluruh respons**: HSTS 2 tahun includeSubDomains+preload, CSP, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (camera/mic/geolocation/payment/usb/gyroscope/accelerometer/magnetometer/interest-cohort semua ditutup), COOP same-origin, X-DNS-Prefetch-Control
- **CSP dirancang pragmatis**: script-src 'self' 'unsafe-inline' (tanpa skrip pihak ketiga sama sekali; eval hanya di dev), style/img/font/media dibatasi self+data+blob, frame-src whitelist YouTube-nocookie/Vimeo untuk blok sematan CMS, object-src none, base-uri self, form-action self, frame-ancestors none, upgrade-insecure-requests
- **Keputusan arsitektural terdokumentasi**: nonce per-request memaksa semua halaman dynamic render (prerender statis mati) — dipilih CSP tanpa nonce yang tetap memblokir seluruh skrip eksternal; trade-off dicatat di komentar middleware
- **RFC 9116 security.txt**: /.well-known/security.txt (Contact mailto+form, Expires, Preferred-Languages id/en, Canonical) — kanal resmi pelaporan kerentanan
- **.well-known/change-password**: redirect 302 ke gerbang internal — konvensi password manager
- **Matcher baru**: semua rute kecuali _next/static, _next/image, favicon.ico, robots.txt — aset statis tidak lewat middleware
- **Verifikasi:** lint hijau; build produksi + smoke test header dilakukan di akhir sesi (curl)

**Pakar:** `D31` Web Security & Defense Engineering (150 th) · `E46` Design QA & Governance Lead (150 th)

### #005 · Day 05 · Jum 25 Des 2026 · `v1.2.0.4 → v1.3.0.5`

**Judul:** Analitik Privasi-First & Persetujuan — Saraf Pengukuran Tanpa Cookie (MINOR: engine analitik baru)

**Hasil:**
- **Engine analitik di database** (`AnalitikPageView`, `AnalitikKunjungan`, `AnalitikEvent` di Prisma/SQLite): agregasi pageview per halaman×hari×referrer×perangkat + kunjungan unik harian — tanpa cookie, tanpa fingerprint lintas hari, tanpa data pribadi
- **IP di-hash garam harian** (`hashPengunjung`): SHA-256(garam :: hari :: ip :: ua) — hash berubah tiap hari sehingga kunjungan antarhari tidak bisa dihubungkan; 21 unit test hijau (`scripts/test-analitik.ts`)
- **API pelacakan `/api/track`**: batch maks 25 event, rute `/internal` & `/api` tak pernah dicatat, referrer dipangkas sampai host, rate-limit 40 req/menit per IP, respons selalu 204
- **Pelacak klien** (`analitik-pelacak.tsx`): buffer + sendBeacon/fetch keepalive tiap 6 detik atau 10 event, flush on pagehide; pageview per pindah rute, scroll depth 25/50/75/100, klik tautan ekosistem (outbound), unduhan brand kit, bentangkan FAQ
- **12 event konversi terdefinisi** (`KATALOG_EVENT`): scroll 25/50/75/100, klik CTA, klik keluar, salin warna, ganti tema, palet ⌘K, unduh brand kit, form kontak, FAQ — katalog jadi gerbang validasi API
- **Integrasi event ke komponen eksisting**: CTA hero (data-ct), salin swatch brand-system, toggle tema header, sukses form kontak — semua lewat event kustom `gn:track`
- **Banner persetujuan GDPR/UU PDP** (`consent-banner.tsx`): dua pilihan tegas (analitik anonim / esensial), tunda 1,2 detik, state via `useSyncExternalStore` (sinkron antar-tab, bebas hydration mismatch), panel ubah persetujuan di halaman /cookies
- **Dasbor internal `/internal/analitik`**: kartu statistik (pageview 14 hari, unik hari ini, unik 14 hari, event), grafik 14 hari recharts, 10 halaman teratas, event konversi, sumber kunjungan, split perangkat + navigasi topbar baru
- **Ekspor CSV** `/api/internal/analitik/export?jenis=pageview|event|kunjungan` — jendela 90 hari, siap dibuka di spreadsheet apa pun
- **Verifikasi:** lint hijau, 21/21 unit test, build produksi lulus; halaman internal tetap terjaga middleware

**Pakar:** `E43` Data & Analytics Engineering (150 th) · `B16` Privacy & Data Protection Counsel (150 th) · `E17` Human–Computer Interaction (150 th)

### #004 · Day 04 · Min 22 Nov 2026 · `v1.1.0.3 → v1.2.0.4`

**Judul:** Gunara CMS Fase 2 — Editor Ultra, Pengalaman Menulis Kelas Notion (MINOR: editor ultra)

**Hasil:**
- **Rich text inline v2** (`src/lib/cms/rich-text.ts`): tebal, miring, coret, `kode`, ==sorot==, dan [tautan](url) — parser mini-markdown aman tanpa HTML, gerbang URL (http/https/relatif/mailto saja), 24 unit test hijau via bun
- **Satu format untuk semua kanal** (`rich-text-view.tsx`): paragraf, judul (anchor TOC dibersihkan token), kutipan, daftar, sorotan — editor = pratinjau = situs publik = feed
- **Toolbar format inline** (`format-toolbar.tsx`): RichTextarea dengan tombol B/I/S/kode/sorot/tautan yang bekerja pada seleksi asli + Ctrl/Cmd+B dan I, toggle on/off
- **Slash menu `/`** (`block-meta.tsx` + block-card): ketik `/` di paragraf → menu 14 tipe blok berikon dengan filter + navigasi keyboard, pilih = konversi blok langsung (ala Notion)
- **Inserter visual:** menu "Tambah blok" naik kelas — ikon + deskripsi setiap tipe
- **Autosave 3 detik** (post-editor): debounce setelah perubahan terakhir, indikator AUTOSAVE/TERSIMPAN, tanpa banjir revisi (API dedup snapshot autosave per 5 menit, simpanan manual selalu snapshot)
- **Indikator kotor diperbaiki:** snapshot tersimpan kini dilacak — status "PERUBAHAN BELUM DISIMPAN" tidak lagi menempel setelah tersimpan
- **Palet perintah G-DOS ⌘K** (`command-palette.tsx`): di seluruh area internal — lompat ke halaman, artikel (fetch malas), aksi cepat; tombol ⌘K di topbar
- **Statistik tulis live:** blok · kata · menit baca (countWords baru) + pintasan ALT+↑↓ pindah blok dari dalam textarea
- **Dua bug Fase 1 ditemukan & diperbaiki** saat verifikasi visual berbrowser: (1) editor artikel 500 karena ikon `SearchEngine` tidak ada di lucide-react → diganti `Search`; (2) halaman sunting selalu 404 karena `include` Prisma `tags: { select: { tag: { name: true } } }` tanpa `select` bersarang → query error ditelan `.catch(() => null)`; kini select benar + error DB tak lagi ditelan (500 jujur, bukan 404 palsu)
- **Verifikasi penuh:** lint hijau, 24/24 unit test parser, e2e 18/18 (guard→login→autosave dedup→revisi manual→publish→render rich text→feed→hapus), screenshot dashboard/palet/editor/blog lolos visual

**Pakar:** `E12` Editorial & Content Systems (150 th) · `E3` Systems Architecture (150 th) · `E17` Human–Computer Interaction (150 th)

### #003 · Day 03 · Min 22 Nov 2026 · `v1.0.0.2 → v1.1.0.3`

**Judul:** Gunara CMS Fase 1 — Mesin Konten Blok-Native (MINOR: engine baru)

**Hasil:**
- **Skema CMS di Prisma/SQLite:** CmsPost, CmsCategory, CmsTag, CmsMedia (biner di DB), CmsRevision, CmsPostView, CmsSetting — legacy `Post` dipensiunkan
- **Block engine 14 tipe blok** (`src/lib/cms/blocks.ts`): paragraf, judul, kutipan, daftar, gambar, kode, sorotan, pemisah, panel statistik, seruan aksi, tabel perbandingan, garis waktu, sematan, langkah metodologi — validasi gerbang dua arah (parse + serialize)
- **Satu renderer untuk semua kanal** (`block-renderer.tsx`): editor, pratinjau, situs publik, feed — gaya navy-amber
- **Editor redaksi lengkap** (`post-editor.tsx` + `block-card.tsx`): drag-and-drop dnd-kit, pratinjau langsung, panel Publikasi/SEO/Revisi, Ctrl+S, slug otomatis, sampul & taksonomi
- **Revisi mesin waktu:** snapshot otomatis tiap perubahan (maks 20), pulihkan satu klik — sebelum pulih, kondisi sekarang di-snapshot
- **Publikasi presisi:** status draf/ulasan/terjadwal/terbit + **jadwal tanpa cron** (lazy-cron saat artikel dibaca)
- **SEO bawaan:** panel SEO per artikel + **OG image dinamis 1200×630** (`/api/cms/og/[slug]`, ImageResponse) + JSON-LD Article + TOC otomatis + waktu baca
- **Media library di database:** unggah PNG/JPG/WebP/GIF/SVG (sanitasi SVG + dimensi sharp), disajikan `/api/cms/media/[id]` cache immutable
- **Situs publik:** `/blog` (pencarian + filter kategori) + `/blog/[slug]` (TOC sticky, artikel terkait, penghitung baca tanpa cookie) + nav "Jurnal"
- **Distribusi otomatis:** RSS `/feed.xml` tanpa plugin, sitemap dinamis + artikel CMS, API headless publik `/api/cms/posts` (CORS terbuka)
- **Seed konten:** 3 artikel (2 terbit + 1 draf), 3 kategori, 7 tag
- **Verifikasi penuh:** lint hijau, e2e API (login→create→patch→publish→schedule→revisions→restore→delete) 200 semua, OG PNG 62 KB tergambar, guard internal 307/503, screenshot visual blog index & artikel lolos

**Pakar:** `E3` Systems Architecture (150 th) · `E12` Editorial & Content Systems (150 th) · `E22` Search & Discovery Engineering (150 th)

### #002 · Day 02 · Min 22 Nov 2026 · `v1.0.0.1 → v1.0.0.2`

**Judul:** Lengkapi Situs Publik Standar Internasional — Legal, FAQ, Ekosistem 11 Aset

**Hasil:**
- Halaman legal standar internasional: `/privacy` (13 bagian — UU PDP 27/2022 + prinsip GDPR), `/terms` (15 bagian — penyelesaian sengketa bertahap: musyawarah → mediasi → arbitrase), `/cookies` (6 bagian + tabel inventaris cookie)
- Halaman `/faq` — 10 Q&A + structured data FAQPage (JSON-LD)
- `/ekosistem` dilengkapi 11 aset domain: kopnusa.id, topkonsultan.web.id, arofahajj.com, sertifikasi.arofahajj.com, pppdigital.id masuk peta kendali
- Halaman kontak dilengkapi kanal resmi (email + telepon dari dokumen NIB) + kartu waspada penipuan
- Footer: kolom Legal baru + versi v1.0.0.2; navigasi utama + FAQ
- `sitemap.ts` (10 rute publik) + halaman 404 custom
- Vault internal dipulihkan: `internal-vault/nib-data.json` + PDF NIB — kartu dokumen hidup kembali di `/internal/dokumen`

**Pakar:** `E46` Design QA & Governance Lead · `L1` Legal & Compliance Architect

### #001 · Day 01 · Sab 21 Nov 2026 · `v1.0.0.0 → v1.0.0.1`

**Judul:** Aktivasi Sistem Versi & Worklog Gunara OS

**Hasil:**
- `VERSIONING.md` — skema MAJOR.MINOR.PATCH.BUILD + contoh evolusi
- `WORKLOG.md` — log harian (file ini)
- `ROADMAP.md` — checklist 99 hari (digenerate dari data roadmap)
- Tag git `v1.0.0.0` sebagai baseline resmi
- Dokumen desain 35 halaman: `gunara-os-roadmap-99-hari.pdf` (10 fase, 46 perspektif)

**Pakar:** `E46` Design QA & Governance Lead · `A2` Brand Architect

**Verifikasi:** tag v1.0.0.0 ada di remote; ketiga dokumen tata kelola ter-commit.
