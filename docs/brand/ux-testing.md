# UX TESTING — PROTOKOL TERKUNCI GUNARA OS

> Day 52 · Penutup Fase 5 (UX & Pengujian) · `v1.7.0.52`.
> Kebenaran kegunaan tidak bisa diimbau teori: prototipe diserahkan kepada manusia
> nyata, dan kebenaran yang muncul dicatat apa adanya — waktu, friksi, kebingungan.
> Dokumen ini mengunci protokol, skenario, skala, dan alur temuan → backlog.

## 1. Doktrin: Manusia Nyata adalah Hakim

- Teori, audit statis, dan heuristik menyiapkan kualitas; hanya manusia nyata yang
  memutuskan apakah situs ini **berguna**. Keputusan desain setelah Day 52 wajib
  mengutip bukti sesi atau walkthrough — bukan selera.
- Temuan tanpa bukti adalah opini. BUKTI wajib: berkas + kejadian (kode) atau
  peserta + menit + kalimat (sesi).
- Setiap temuan wajib berakhir di backlog dengan sasaran fase — tidak ada temuan
  menggantung tanpa tujuan.
- Kekuatan dicatat selaras dengan temuan: iterasi fase berikutnya dilarang merusak
  hal yang sudah benar (daftar di §8.3).

## 2. Anatomi Round 1 — Tiga Lapis

| Lapis | Siapa | Kapan | Output |
|---|---|---|---|
| **Walkthrough struktural** | Pakar dalam (`E37` UX Research · `E38` Usability) | Day 52 | Temuan bersertifikat bukti kode, prioritas P0–P2 |
| **Sesi manusia nyata** | 5 peserta rekrutan (§3) | Sejak Day 53, protokol sama | Waktu, friksi, kebingungan per skenario per peserta |
| **Laporan + backlog** | Pakar dalam | Setiap putaran | Temuan terprioritas → backlog fase berikutnya |

- Walkthrough struktural dilakukan lebih dulu supaya sesi manusia nyata tidak
  membuang waktu menemukan kegagalan yang sudah terbaca dari kode.
- Sesi manusia nyata MEMAKAI skenario dan skala yang sama (§5–§6) sehingga hasil
  kedua lapis bisa dibandingkan satu-satu.
- Satu "Round" = satu putaran lengkap tiga lapis. Round 1 selesai ketika 5 sesi
  manusia nyata tercatat dan laporan terbit.

## 3. Rekrutmen — 5 Peserta, 3 Persona Prospek

Persona diamanatkan ROADMAP Day 52; lima kursi dibagi: 2 konsultan, 2 pemilik usaha,
1 pengelola organisasi (proporsi mengikuti prospek utama layanan).

| ID | Nama sampul | Persona | Kriteria inklusi |
|---|---|---|---|
| P1 | Rahman Hakim | Konsultan | Konsultan manajemen/digital UMKM, klien ≥ 10 |
| P2 | Sari Wulandari | Pemilik usaha | Usaha berjalan ≥ 2 tahun, karyawan 5–25, memakai ≥ 3 alat digital |
| P3 | Andi Prasetyo | Pengelola organisasi | Pengurus/asosiasi/komunitas ≥ 50 anggota |
| P4 | Dewi Anggraini | Konsultan | Latar QA/arsitektur, teliti bukti metodologi |
| P5 | Bimo Adiwidjaja | Pemilik usaha | Waktu menjelajah < 5 menit, keputusan cepat |

- **Eksklusi:** pegawai/keluhuran Gunara, praktisi yang sudah mengenal UMEA™, peserta
  Round sebelumnya (hindari bias keakraban).
- **Imbal jasa:** satu sesi 30–45 menit + kado digital; dilarang membayar besar
  (menghasilkan pujian, bukan kebenaran).
- Peserta sampul adalah profil rekrutmen (nama pemeberi wajah pada protokol);
  orang nyata mengisi kursi itu — catat ganti nama di formulir sesi.

## 4. Protokol Sesi — Moderated Think-Aloud

1. **Pembukaan (3 menit):** "Kami menguji situsnya, bukan Anda. Tidak ada jawaban
   salah. Silakan bicara apa pun yang Anda pikirkan." Minta izin merekam layar + waktu.
2. **Skenario dibacakan PERSIS** sebagaimana tertulis di §5 — dilarang memparafrasa
   yang mengurangi/ menambah petunjuk.
3. **Moderator diam:** tanpa bantuan arah, tanpa "coba klik…". Kegagalan peserta =
   data, bukan malu.
4. **Tiga hal direkam per skenario:** waktu (detik, mulai bacakan → peserta selesai),
   friksi (skala §6), kebingungan (skala §6) + kutipan verbatim 1–2 kalimat.
5. **Penutup (5 menit):** satu hal paling membingungkan, satu hal paling berharga,
   apakah peserta akan memakai/merekomendasikan (0–10).

## 5. Skenario Terkunci — 5 Tugas

Sumber kebenaran: `src/lib/ux-testing.ts` (`SKENARIO_UX`). Tabel ringkas:

| ID | Tugas | Peserta | Mulai | Target | Kriteria sukses inti |
|---|---|---|---|---|---|
| U-01 | Pahami Gunara dalam 60 detik | P5 | `/` | 60 dtk | Sebut UMEA/G-DOS/UWA-7 + untuk siapa, ≤ 60 dtk |
| U-02 | Temukan & jelaskan ulang metodologi | P1 | `/` | 180 dtk | Tiba di metodologi, sebut 3 nama + makna UMEA |
| U-03 | Selesaikan self-assessment sampai hasil | P3 | `/alat/asesmen` | 420 dtk | 12 jawaban → hasil tier + pack + langkah berikutnya |
| U-04 | Hitung tier UMEA & bawa hasil keluar | P2 | `/alat/umea` | 180 dtk | Tier muncul + hasil bisa disalin/dibawa keluar |
| U-05 | Hubungi tanpa lewat menu | P4 | `/blog` | 120 dtk | Sampai kontak tanpa menu + sebut kanal + ekspektasi balasan |

- Skenario menyasar jalur konversi utama: paham → ukur → hitung → hubungi.
- Mengubah cerita/kriteria/waktu target = mengubah protokol: hanya boleh lewat
  revisi dokumen ini + `ux-testing.ts` bersamaan, dengan catatan di WORKLOG.
- Isyarat bahaya per skenario tercantum di lib — moderator mencatat kemunculannya
  meski skenario akhirnya sukses.

## 6. Skala Pencatatan

| Skala | Nilai | Makna |
|---|---|---|
| Waktu | detik | Mulai pembacaan skenario → peserta menyatakan selesai |
| Friksi | 0–3 | 0 lancar · 1 ragu sebentar · 2 tersesat/perlu percobaan ulang · 3 gagal |
| Kebingungan | 0–3 | 0 paham penuh · 1 ragu makna istilah · 2 salah paham · 3 bingung total |
| Sukses | biner | Seluruh kriteria sukses terpenuhi = sukses; satu saja gagal = gagal |
| Rekomendasi | 0–10 | Skor penutup per peserta |

- Rata-rata friksi ≥ 1.5 pada satu skenario = masalah sistemik (wajib temuan).
- Kutipan verbatim dicatat apa adanya, tanpa parafrasa.

## 7. Prioritisasi — Tertutup Tiga Pintu

| Prioritas | Makna | Aturan |
|---|---|---|
| **P0** | Menghalangi tugas inti/konversi | Dibereskan SEBELUM rilis fitur apa pun |
| **P1** | Friksi nyata, masih ada jalan pintas | Dijadwalkan ke fase berikutnya |
| **P2** | Peluang & polesan | Backlog bila kapasitas menyisa |

- Tidak ada prioritas lain (seperti kategori error enam pintu — jaring pengaman
  keputusan). Ragam = naikkan, bukan turunkan.
- Temuan dari sesi manusia nyata SELALU menang atas opini internal pada
  prioritas yang sama.
- Satu temuan satu tindakan: rekomendasi wajib konkret dan bisa dijadwalkan.

## 8. Hasil Round 1

### 8.1 Temuan (walkthrough struktural, semua bersertifikat bukti)

| ID | Temuan | Prioritas | Bukti | Sasaran |
|---|---|---|---|---|
| T1 | Kalkulator UMEA tanpa cara membawa hasil keluar (salin/unduh/cetak = nol di `umea-kalkulator.tsx`) | P1 · FRIKSI | hasil hanya ke layar; satu-satunya jalan = foto layar | Fase 6 |
| T2 | Form kontak tanpa ekspektasi waktu jawaban | P1 · FRIKSI | pesan sukses tanpa garis waktu (`contact-form.tsx`) | Fase 6 |
| T3 | Metodologi tidak menautkan alat interaktif | P2 · PELUANG | nol `href="/alat/*"` di `metodologi/page.tsx` + `methodology.tsx` | Fase 6 |
| T4 | Hero belum menyebut untuk siapa situs ini | P2 · KEBINGUNGAN | h1 + sub hanya produk, tanpa audiens/manfaat (`hero.tsx`) | Fase 6 |

### 8.2 Pelajaran Round 1

- Jalur **ukur → hitung → hubungi** sudah hidup, tetapi hasil alat mati di
  peramban (T1) dan titik konversi tertinggi (form) tidak memberi kepastian (T2).
- Fase 6 (Mesin Konversi) berdiri di fondasi yang benar: temuan Round 1 seluruhnya
  tentang *menutup pintu terakhir*, bukan membangun ulang jalur.

### 8.3 Kekuatan yang Wajib Dijaga

1. Hasil asesmen menawarkan langkah berikutnya (`/alat/umea` + `/kontak`).
2. ContactCta hadir di beranda, ekosistem, metodologi, kontak.
3. Kontrak sentuh 44px Day 48–50 hidup di semua CTA.
4. Form kontak lengkap label + umpan balik sukses optimis Day 47.

## 9. Backlog Fase 6 — Mesin Konversi (Day 53–62)

| Butir | Sumber | Prioritas | Judul |
|---|---|---|---|
| B-01 | T1 | P1 | Salin ringkasan kalkulator UMEA (teks siap-tempel + pengumuman sr-only) |
| B-02 | T2 | P1 | SLA waktu jawaban form kontak + penanda kanal mendesak |
| B-03 | T3 | P2 | CTA alat interaktif di akhir seksi metodologi |
| B-04 | T4 | P2 | Kalimat audiens pada sub-copy hero |
| B-05 | Protokol | P1 | Eksekusi sesi manusia nyata 5 peserta → laporan Round 1 penuh |

- Integrasi hasil sesi manusia nyata: setiap sesi menghasilkan satu blok temuan
  (skenario × peserta) dengan skala §6; temuan baru memakai ID lanjutan (T5, T6, …)
  dan butir backlog lanjutan (B-06, B-07, …) — dilarang mendaur ulang ID.
- Laporan Round 1 penuh terbit setelah 5 sesi: tabel per skenario (waktu median,
  friksi rata-rata, tingkat sukses) + temuan terprioritas yang menggantikan
  tabel §8.1 sebagai sumber kebenaran.

## 10. Lingkup Audit Dikunci

Auditor statis `scripts/audit_ux_testing.py` mengunci (hasil:
`scripts/ux-results.json`):

1. **Kit persona** — 5 entri `PESERTA_UX`, tiga persona roadmap lengkap.
2. **Kit skenario** — 5 entri `SKENARIO_UX`, tiap butir membawa `kriteriaSukses`,
   `waktuTargetDetik`, `personaId`, `mulai`, dan isyarat bahaya.
3. **Temuan berprioritas** — ≥ 4 temuan, tiap butir membawa prioritas dari enum
   tertutup P0/P1/P2, bukti non-kosong, rekomendasi, skenarioId valid, sasaran.
4. **Backlog** — ≥ 5 butir, tiap butir menunjuk sumber temuan/protokol yang valid.
5. **Dasbor panel** — `/internal/ux-testing` wajib ada: h1, lima seksi aria
   (peserta, skenario, temuan, backlog, kekuatan), import lib statis.
6. **Spesifikasi** — dokumen ini wajib ≥ 10 seksi dan memuat kata terkunci
   (moderated, think-aloud, friksi, kebingungan, P0/P1/P2, prosedur eksekusi ulang).
7. **Versi** — `v1.7.0.52` dan `HARI_ROADMAP = 52` sinkron (BUILD == hari).
8. **Sisipan deploy** — `vercel.json` wajib ada: framework nextjs, region sin1,
   header keamanan, autodeploy branch `main` aktif.

## 11. Do / Don't & Prosedur Eksekusi Ulang

**Do:**
- Bacakan skenario persis; rekam waktu sejak pembacaan.
- Catat kutipan verbatim; satu temuan satu bukti.
- Utamakan temuan sesi manusia atas opini internal.

**Don't:**
- Dilarang membantu peserta di tengah skenario (bantu = data rusak).
- Dilarang menambah kategori prioritas di luar P0/P1/P2.
- Dilarang menutup temuan tanpa butir backlog atau bukti perbaikan.

**Prosedur eksekusi ulang:**
1. Perbarui data kit di `src/lib/ux-testing.ts` (peserta, skenario, temuan, backlog).
2. Jalankan `python3 scripts/audit_ux_testing.py` — wajib LULUS nol temuan keras.
3. Sinkron tabel §5, §8, §9 dengan lib; naikkan versi BUILD = hari.
4. Catat putaran di WORKLOG dengan bukti hasil audit.
