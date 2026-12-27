# 404 & ERROR STATES — Spesifikasi Terkunci · Day 49

> **Doktrin: "Kegagalan punya tata bahasa."**
> Pengguna tidak pernah menerima dinding mati. Ketika alamat salah, terminal
> G-DOS memindai dan menawarkan pintu terdekat; ketika render gagal, pesan
> yang muncul adalah bahasa manusia yang menjelaskan apa yang terjadi dan
> apa yang bisa dilakukan; dan di balik layar, setiap kegagalan terkategorikan
> menjadi arah perbaikan. Spesifikasi ini mengunci keputusan Day 49 (Fase 5)
> — perubahan wajib melalui revisi terdokumentasi, bukan suntingan sepihak.
>
> Pakar ratifikasi: `D28` UX Architecture & Information Design · `C21`
> Error Handling & Resilience
> Auditor: `scripts/audit_error_states.py` · Riwayat: `scripts/error-results.json`

---

## 1. Anatomi Error States (tiga pintu)

| Pintu | Menangkap apa | Tempat | Sifat |
| --- | --- | --- | --- |
| **404 Terminal** | Alamat tidak dikenal (bukan error — permintaan sah, jawabannya "tidak ada") | `src/app/not-found.tsx` + `src/components/gunara/terminal-404.tsx` | Server-first, fallback statis utuh tanpa JS |
| **Error Boundary Publik** | Kegagalan render segmen halaman | `src/app/error.tsx` | Client component, lapor otomatis, CTA tiga pintu |
| **Global Boundary** | Kegagalan ROOT LAYOUT (header/footer/provider) — di luar jangkauan `error.tsx` | `src/app/global-error.tsx` | Wajib merender `<html><body>` sendiri + `import "./globals.css"` |

Rute kegagalan lain yang sudah ada sebelumnya dan tetap berlaku:
`offline/page.tsx` (service worker), `loading.tsx` per rute (Day 47),
`/api/log-error` (Day 08). Day 49 tidak menggantikannya — hanya menaikkan
kelasnya.

## 2. Kontrak 404 — Terminal Pencari Jalan

1. **Terminal G-DOS, bukan dinding mati** — halaman 404 memakai jendela
   terminal (bar judul dengan titik status, isi monospace, kursor amber
   berkedip). Identitas konsisten dengan halaman offline & boundary.
2. **Tiga lantai sesuai doktrin situs**:
   - **Tanpa JS** — server mengirim blok statis: `SCAN` menunggu peramban,
     `STATUS: ALAMAT TIDAK DIKENAL`, dan tiga pintu cepat (`/`,
     `/metodologi`, `/kontak`). Tidak ada ruang kosong kapan pun.
   - **Gagal hidrasi** — markup klien pertama identik dengan server
     (gerbang `useSyncExternalStore`, pola Day 44/46).
   - **Hidrasi selesai** — alamat asli dibaca `usePathname`, dibandingkan
     dengan mesin saran, dan tiga rute terdekat ditampilkan dengan persen.
3. **Saran terukur, bukan saran palsu** — bila tidak ada rute yang
   cukup mirip, terminal jujur (`ROUTE SERUPA: TIDAK ADA`) dan menawarkan
   pintu cepat. Kemiripan ditampilkan sebagai persen integer.
4. **Pintu cepat enam rute** — kartu grid di bawah terminal (Beranda,
   Metodologi, Layanan, Alat, Journal, Kontak); semua rute WAJIB berasal
   dari `RUTE_PUBLIK` — auditor menolak rute liar.
5. **CTA trio** — Beranda (primer amber), Peta Ekosistem, Dukungan
   (`/kontak`). Tautan kalimat "masih tersesat?" di bawahnya.
6. **Kontrak Day 48 tetap hidup di halaman kegagalan** — CTA `min-h-12`,
   kartu `gn-touch` + `min-h-14`, tautan terminal `gn-tap` + `min-h-11`.
7. **`aria-live="polite"`** pada konten dinamis; metadata title menyebut 404.

## 3. Mesin Saran Route Terdekat (`src/lib/saran-rute.ts`)

- Sumber kebenaran tunggal: `RUTE_PUBLIK` di `src/lib/rute-publik.ts`
  (15 rute + kata kunci). Mengubah daftar = mengubah saran; tidak ada
  daftar rute liar di komponen.
- Tiga sinyal kemiripan (digabung, klem 0..1):
  1. Jarak **Levenshtein** antar alamat ternormalisasi (huruf kecil, tanpa
     slash tepi, tanpa query/hash) — menangkap typo & huruf hilang.
  2. **Substring** — `/blog/tulis-baru` mengandung `/blog` (+0.18).
  3. **Kata kunci rute** — `kunci[]` muncul di alamat (+0.22).
  Sub-path resmi (`/blog/…`, `/alat/…`) dianggap keluarga (+0.06).
- **Ambang 0.34** — di bawahnya saran tidak layak; fungsi mengembalikan
  kurang dari tiga, bahkan kosong. Maksimal **3 saran**, urut skor
  menurun, seri (tie-break leksikal) supaya hasil stabil antar render.
- Fungsi murni tanpa I/O — aman di klien setelah hidrasi; daftar kecil
  sehingga biaya sepele.

## 4. Kontrak Error Boundary

| Aspek | Kontrak |
| --- | --- |
| Klasifikasi | `kategoriDariPesan(pesan, stack)` → kategori tertutup (§5) |
| Pesan pengguna | `PESAN_MANUSIAWI[kategori]` — bahasa manusia, menjelaskan apa yang terjadi + tindakan. DILARANG dump stack ke pengguna |
| Log terminal | Blok `pre` dua-tiga baris (`KATEGORI / LAPORAN OTOMATIS / TINDAKAN`) — jujur tanpa teknis berlebihan |
| Laporan otomatis | `dispatchEvent("gn:error", detail.pesan = formatPesanBoundary(...))` → ErrorPelacak → `/api/log-error` → dasbor. Format: `[error-boundary] [KATEGORI] pesan asli` |
| Digest | Ditampilkan dengan ajakan dikutip saat menghubungi dukungan |
| CTA | Muat Ulang (reset) · Beranda · **Dukungan `/kontak` (wajib)** — kegagalan tidak menggantung pengguna sendirian |
| Target sentuh | Semua CTA `min-h-11` (kontrak 44 px) |
| Global boundary | Sama seluruhnya + `<html>`/`<body>` sendiri + `globals.css` diimpor; CTA "Muat Ulang Penuh" |

## 5. Kategori Error — Enam Pintu (tertutup)

Kategori TERTUTUP: tidak ada kategori liar; `LAINNYA` adalah jaring pengaman
— klasifikasi selalu memberi jawaban. Dipetakan dari pola pesan/stack
(kasus-kasus tak peka huruf), diuji berurutan:

| Kategori | Pola (ringkas) | Pesan manusiawi (inti) |
| --- | --- | --- |
| `HIDRASI` | `hydrat / did not match` | Halaman perlu disusun ulang oleh peramban |
| `SUMBERDAYA` | `chunk / dynamic import / manifest / preload` | Berkas halaman tak sempat diunduh — muat ulang versi terbaru |
| `AUTENTIKASI` | `401 / 403 / unauthorized / sesi berakhir` | Sesi berakhir — masuk kembali |
| `JARINGAN` | `network / failed to fetch / net:: / timeout / offline` | Koneksi putus — periksa jaringan, muat ulang |
| `RENDER` | `typeerror / is not a function / cannot read propert` | Bagian halaman gagal disusun — tim sudah diberi tahu |
| `LAINNYA` | (tidak cocok pola mana pun) | Kesalahan belum dikenal — laporan diterima |

**Kategori bukan database baru** — klasifikasi dilakukan saat PEMBACAAN
(`ringkasanError` memetakan seluruh sidang 30 hari), sehingga tanpa migrasi
schema dan berlaku surut ke data lama.

**Dipakai tiga tempat**: (1) boundary saat melaporkan; (2) dasbor
observabilitas — chip kategori tiap sidang + section "Distribusi Kategori —
30 Hari" (6 bar horizontal, `aria-label` per bar); (3) spesifikasi ini
sebagai daftar sumber.

## 6. Kontrak Gerak (CSS `globals.css` § 404 & ERROR STATES)

| Kelas/keyframes | Gerak | Kontrak |
| --- | --- | --- |
| `@keyframes gn-term-baris` | Baris terminal muncul berurutan (delay bertingkat via `animation-delay`) | `transform` + `opacity` SAJA, 320 ms `var(--ease-out-soft)` |
| `.gn-term-kursor` + `@keyframes gn-kursor` | Kursor kedip | `opacity` SAJA, `steps(1)` 1.1 s — tanpa scale/blur |
| Guard `prefers-reduced-motion` | — | Wajib `animation: none` untuk keduanya; teks tetap terbaca statis |

Tidak ada animasi JS di terminal (tanpa `requestAnimationFrame`, tanpa
library animasi) — gerak hanya CSS; JS hanya mengganti konten.

## 7. Alur Laporan → Perbaikan

1. Kejadian (boundary / window.onerror / unhandledrejection / manual)
2. `gn:error` terkategori → `ErrorPelacak` (gembok lonjakan 10/muat) →
   `POST /api/log-error` (rate limit 20/menit/IP)
3. `catatError` — fingerprint SHA-256 (sidang), hitung naik, rilis =
   `VERSI` dari `versi.ts`
4. Dasbor Observabilitas: sidang + chip kategori + distribusi 30 hari +
   error budget 50/30 hari
5. Kategori teratas = arah perbaikan berikutnya (arus kerja, bukan tebakan)

## 8. Do / Don't

**Do**
- Tampilkan status + saran + pintu keluar dalam satu layar pertama.
- Gunakan `VERSI` dari `src/lib/versi.ts` di judul terminal — bukan angka keras.
- Jaga fallback statis: matikan JS, halaman 404 tetap lengkap.
- Kutip digest di CTA dukungan — mempercepat penelusuran.
- Kategorikan SEBELUM menyimpan pesan laporan (format terkategori).

**Don't**
- Dilarang menampilkan stack trace mentah, "Unexpected token <", atau
  pesan bahasa Inggris teknis ke pengguna.
- Dilarang membuat 404 "kreatif" tanpa jalan keluar (hanya lelucon, tanpa
  tautan) — humor boleh, arah wajib.
- Dilarang menambah kategori ke-7 tanpa revisi spesifikasi ini.
- Dilarang animasi terminal di luar kontrak §6 (typewriter JS, scanline, dsb.).
- Dilarang saran rute di bawah ambang 0.34 — saran palsu menipu pengguna.

## 9. Lingkup Audit (dikunci)

`scripts/audit_error_states.py` memeriksa 6 pengukuran (kontrak 404,
saran route, error boundary + global-error, kategori error, kontrak CSS,
versi) pada 11 berkas tetap: `not-found.tsx`, `terminal-404.tsx`,
`saran-rute.ts`, `rute-publik.ts`, `error.tsx`, `global-error.tsx`,
`kategori-error.ts`, `observabilitas.ts`, dasbor observabilitas,
`globals.css`, `versi.ts`. Exit 1 bila ada temuan keras.

Pengukuran versi di `audit_mobile_pass.py` (Day 48) dinaikkan Day 49 dari
angka keras ke **sinkron format**: `versi.ts` wajib memenuhi
`v1.7.0.{HARI_ROADMAP}` — footer & pelabelan rilis tetap wajib sinkron tanpa
auditor basi tiap hari.

## 10. Prosedur Eksekusi Ulang

1. `python3 scripts/audit_error_states.py` — wajib LULUS (0 temuan keras).
2. Matikan JS di peramban → buka `/alamat-palsu-xyz` → terminal menampilkan
   blok statis + pintu cepat; nyalakan JS → SCAN menampilkan alamat nyata
   + saran dengan persen.
3. `bun run build && bun run start` → `curl -s -o /dev/null -w "%{http_code}" localhost:3000/tidak-ada`
   wajib **404** dan HTML memuat `TERMINAL PENCARI JALAN` + `PINTU CEPAT`.
4. Uji kategori: lempar error uji (`window.dispatchEvent(new CustomEvent(
   "gn:error", { detail: { pesan: "[error-boundary] [RENDER] uji" } }))`) →
   cek masuk dasbor dengan chip kategori benar.
5. `bun run lint && bun run build && bun run contrast && bun run budget` —
   semua hijau sebelum commit.
