# Kebijakan Error Budget — Gunara OS

> Dokumen operasional Day 08 (Roadmap 99 Hari). Ini bukan teori: anggaran
> dihitung otomatis oleh `/internal/observabilitas` dari tabel `LogError`.

## 1. SLO dan Anggaran

| Parameter | Nilai | Keterangan |
| :-- | :-- | :-- |
| SLO ketersediaan | **99,9%** per bulan | ≈ 43 menit 12 detik downtime setara/bulan |
| Error budget | **50 error per jendela 30 hari** | dihitung dari akumulasi `LogError.hitung` |
| Sumber error | `client`, `api`, `server` | semuanya berlabuh ke database lokal — tanpa Sentry/pihak ketiga |
| Deduplikasi | fingerprint SHA-256 (pesan + kepala stack) | error berulang menaikkan hitung, tidak menambah baris |

## 2. Ambang dan Tindakan

| Kondisi | Status | Tindakan wajib |
| :-- | :-- | :-- |
| 0–34 error (0–69% budget) | `SEHAT` | Lanjutkan ritme normal. |
| 35–49 error (70–99% budget) | `WASPADA` | Bekukan rilis non-kritis; buka sidang error teratas di dasbor; perbaiki 2 sidang dengan hitung tertinggi. |
| ≥ 50 error (100% budget) | `WAR ROOM` | Hentikan fitur baru. Fokus 100% pemulihan. Post-mortem wajib (5W1H) sebelum anggaran di-reset jendela berikutnya. |
| Spike > 20 error/jam pada satu sidang | `INSIDEN` | Perlakukan sebagai insiden aktif walau budget belum habis — satu sidang berulang = satu akar masalah. |

## 3. Prosedur War Room (maksimal 60 menit)

1. **Diamkan rilis** — tidak ada deploy baru selama insiden.
2. **Buka `/internal/observabilitas`** — urutkan sidang berdasarkan hitung.
3. **Reproduksi** — pakai stack + URL pada sidang teratas.
4. **Perbaiki akar** — satu commit kecil, satu fokus; `fix: ...` dengan referensi sidang.
5. **Verifikasi** — build + smoke test halaman terdampak.
6. **Catat post-mortem** — tambah entri WORKLOG dengan bukti sebelum/sesudah.

## 4. Pencatatan — Tiga Jalur Masuk

| Jalur | Mekanisme | Batas aman |
| :-- | :-- | :-- |
| Peramban | `error-pelacak.tsx` menangkap `window.onerror` + `unhandledrejection` → `POST /api/log-error` (sendBeacon) | 10 laporan per muat halaman |
| Boundary render | `src/app/error.tsx` melaporkan error React dengan digest | otomatis via event `gn:error` |
| Server/API | `catatError()` dari `src/lib/observabilitas.ts` di jalur kritis | rate limit 20/menit/IP di endpoint |

## 5. Jaminan Privasi

Log error menyimpan **pesan, kepala stack (2000 karakter), path halaman, dan
versi rilis** — tanpa cookie, tanpa IP, tanpa data identitas. Karena itu
pelacakan error berjalan di luar persetujuan analitik (operasi esensial).

## 6. Uptime Eksternal

Endpoint `/api` mengembalikan status komponen nyata (ping database, uptime
proses, versi). Monitor eksternal (Better Stack / UptimeRobot) cukup memantau
URL `/api`: HTTP 200 = sehat, 503 = database mati. Rekomendasi jadwal ping:
1 menit, alert ke Telegram sesuai roadmap Day 10+ (konfigurasi host produksi).
