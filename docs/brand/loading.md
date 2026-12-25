# LOADING STATES GUNARA — KAIDAH MENUNGGU PUNYA TATA KRAMA

**Dokumen**: Spesifikasi Skeleton & Loading States
**Versi**: 1.7.0.47 · Tanggal ratifikasi: 26 Desember 2026
**Status**: DIKUNCI sebagai bagian dari Pengalaman Interaktif (Fase 5, Day 41 → Day 52)
**Sumber kebenaran**: `src/components/gunara/loading/*` (blok skeleton & spinner) · `globals.css` (`.sk-shimmer`, `.spinner-gunara`) · `scripts/audit_loading.py` (penegak kaidah)
**Pakar ratifikasi**: `D28` UX Architecture & Information Design (150 th) · `D27` Motion Graphics & Animation Design (150 th)

---

## 1. Doktrin tunggal: "Menunggu Punya Tata Krama"

Ruang kosong yang menggantung terasa seperti sistem macet; skeleton yang berbohong
tentang struktur halaman terasa seperti sistem nakal. Kaidah Gunara di titik tengah:

1. **Tidak ada ruang kosong tanpa jawaban.** Setiap rute yang datanya perlu waktu
   memikul `loading.tsx` — skeleton menebak struktur halaman yang datang, bukan
   spinner kosong di tengah layar kosong. Tata letak tidak melompat saat konten tiba.
2. **Gerak tunggal, GPU-only.** Skeleton bernapas lewat satu gerak saja: sapuan
   cahaya `.sk-shimmer` (translateX, GPU-only) — bukan `animate-pulse` yang
   mengedipkan seluruh balok. Spinner berputar lewat `transform: rotate` saja.
3. **Spinner hanya untuk proses yang jujur lambat.** Proses ≤ 300ms tidak boleh
   menampilkan spinner — umpan baliknya adalah teks/ikon tombol yang langsung
   berganti (optimistic UI). Spinner bermerek muncul hanya untuk proses yang tahu
   dirinya lebih lama: kirim form, unggah media, simpan draft CMS.
4. **Menunggu tetap terdengar.** Setiap loading.tsx memikul `role="status"` +
   `aria-live="polite"` + teks sr-only — pembaca layar mendengar "Memuat halaman…",
   tidak disuruh menebak dari balok diam.

---

## 2. Anatomi Sistem — tiga gerbang

### Gerbang 1 — Skeleton bermerek (rute & list konten)

| Blok (`loading/skeleton-blok.tsx`) | Menebak struktur | Dipakai di |
|---|---|---|
| `PanggungMemuat` | pembungkus aksesibel (role="status" + sr-only) | semua loading.tsx |
| `SkJudulHalaman` | kicker + judul 2 baris + deskripsi | kepala halaman publik |
| `SkKartuArtikel` | sampul 16:9 + judul + cuplikan + meta | blog, ekosistem, layanan, tentang, media |
| `SkRangkaArtikel` | breadcrumb + judul + penulis + sampul + paragraf | blog/[slug] |
| `SkBarisDaftar` | ikon + judul + meta | alat, metodologi, buletin, dasbor |
| `SkPanelDasbor` | kepala + 4 kartu statistik + 5 baris | panel internal |
| `SkRangkaEditor` | kolom sisi + bilah judul + kanvas tulis | cms/tulis, cms/[id] |

Rute dilindungi: **29 loading.tsx** — seluruh direktori ber-page.tsx kecuali
`api` (endpoint) dan `offline` (halaman fallback PWA). Auditor menolak rute baru
tanpa loading.tsx.

### Gerbang 2 — Spinner bermerek untuk proses > 300ms

`SpinnerGunara` (loading/spinner-gunara.tsx): cincin SVG dengan busur amber
`--gn-amber-500` di atas cincin dasar redup; ukuran `xs|sm|md|lg`; rotasi via
keyframe `gn-putar` (transform). **Dilarang** menaruh `animate-spin`/`Loader2`
ad-hoc — auditor menolak rilisnya. Konsumen resmi: contact-form, form-buletin,
login-form, media-library (unggah + muat pustaka), media-picker, post-editor
(autosave "MENYIMPAN…").

### Gerbang 3 — Optimistic UI untuk aksi cepat

`useSalinOptimis` (lib/use-salin-optimis.ts): aksi salin langsung membalik ikon
ke centang saat ditekan — tanpa menunggu `navigator.clipboard` resolve — lalu
pulih sendiri setelah 1,4s; gagal clipboard jatuh ke fallback textarea manual
tanpa mengubah UI jujur. Konsumen: swatch brand-system (event `salin_warna`),
salin-tautan media-library (toast instan sebelum tulis). Toggle tema sudah
optimistik sejak Day 45 (kelas `dark` ditukar sinkron sebelum paint).

---

## 3. Fisika Angka — mengapa nilai-nilai ini

| Parameter | Nilai | Alasan |
|---|---|---|
| Ambang spinner | **> 300ms** | Di bawahnya, persepsi manusia masih menganggap respon "instan" — spinner justru membuat terasa lambat (Nielsen). 300ms juga pasangannya `--dur-2` motion token. |
| Siklus shimmer | **1.4s** `--ease-standard` | Sekali sapu per ~1,4 detik cukup hidup tanpa membingungkan; kurva simetris bawaan token Fase 4. |
| Pulih centang salin | **1.4s** | Konsisten dengan siklus shimmer; cukup lama untuk terbaca, cukup cepat untuk aksi berikutnya. |
| Kecepatan putar | **0.9s/putaran** linear | Standar ergonomi spinner (0.8–1.2s); linear agar ritme konstan seperti proses yang sedang bekerja. |
| Rasio kartu skeleton | **16:9** | Sama dengan aspek sampul artikel nyata — CLS nol saat konten tiba. |
| Sudut busur spinner | `stroke-dasharray 17/39.6` (≈ 155°) | Busur seperempat-kelebihan: terbaca berputar tanpa tampak "putus". |

---

## 4. Kontrak Aksesibilitas

- Semua balok skeleton `aria-hidden`; panggung `PanggungMemuat` memikul
  `role="status"` + `aria-live="polite"` + teks sr-only per konteks rute
  ("Memuat jurnal…", "Menyiapkan editor…", dst.).
- `prefers-reduced-motion`: `.sk-shimmer::after` dan `.spinner-gunara` berhenti
  beranimasi — balok tetap tampil statis (kontur terjaga), cincin tetap tampak
  sebagai tanda, label teks tetap terbaca. Gerak hilang, tanda tidak hilang.
- Spinner yang diikat tombol mewarisi `disabled` tombolnya — tidak ada spinner
  yang bisa difokus atau diklik.

---

## 5. Kaidah Tata Kelola (Do & Don't)

**Do**
- Rute baru wajib lahir bersama `loading.tsx` yang menebak struktur nyata
  halamannya — bukan satu spinner di tengah.
- Proses > 300ms baru wajib memakai `SpinnerGunara` dengan ukuran yang menyatu
  dengan teks tombolnya (`sm` untuk h-4, `xs` untuk label mikro).
- Jalankan `python3 scripts/audit_loading.py` sebelum commit; riwayat
  `scripts/loading-results.json` dibandingkan antar hari.

**Don't**
- Jangan menghidupkan `animate-pulse`/`animate-spin` di TSX mana pun.
- Jangan menampilkan spinner untuk aksi instan (salin, toggle tema, buka palette).
- Jangan menulis loading.tsx yang strukturnya bohong (kartu 3 kolom untuk halaman
  yang sebenarnya daftar 1 kolom) — skeleton adalah janji tata letak.
- Jangan menganimasikan properti layout di keyframes baru.

---

## 6. Prosedur Eksekusi Ulang (hari-hari berikutnya)

1. Rute baru → tambahkan loading.tsx + daftarkan skeletonnya di tabel bagian 2.
2. Proses lambat baru → bungkus tombolnya dengan `SpinnerGunara` + teks status.
3. Aksi cepat baru → pakai `useSalinOptimis`/pola balik-instans, bukan spinner.
4. Jalankan auditor: `python3 scripts/audit_loading.py` — wajib LULUS (nol temuan keras).
5. Perbarui tabel/dokumen ini bila parameter berubah — dokumen dan kode satu sumber kebenaran.
