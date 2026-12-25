# Runbook Pemulihan Bencana (DR) — Gunara OS

> Day 09 · Roadmap 99 Hari. Satu halaman, langsung dipraktikkan — bukan dokumen
> hiasan. Latihan restore sudah dilakukan: `scripts/restore.sh` terverifikasi
> (checksum → ekstrak → ganti DB → ping hijau).

## 1. Sasaran

| Metrik | Nilai | Cara dipenuhi |
| :-- | :-- | :-- |
| RPO (kehilangan data maks) | ≤ 24 jam | backup harian otomatis pukul 02:00 WIB |
| RTO (lama pemulihan) | ≤ 30 menit | runbook ini + arsip backup + host cadangan |
| Integritas | wajib | manifest SHA-256 di dalam setiap arsip |

## 2. Inventaris Yang Dipulihkan (urut prioritas)

| # | Aset | Lokasi | Cara pulih |
| :-- | :-- | :-- | :-- |
| 1 | Database SQLite | `DATABASE_URL` (env proses > `.env.local`) | `scripts/restore.sh <arsip>` |
| 2 | Konten CMS | tabel `CmsPost/CmsCategory/CmsTag/CmsSetting` | `cms-dump.json` di dalam arsip (import manual bila DB hilang total) |
| 3 | Kode + konfigurasi | repo GitHub `gunaracorp/gunarawebid` | `git clone` + `bun install` + `bun run build` |
| 4 | Env produksi | Vercel → Project → Environment Variables | set manual per daftar vault-checklist |
| 5 | DNS | Cloudflare | zona diekspor berkala (maks 90 hari sekali) |
| 6 | Media biner | tabel `CmsMedia` (di dalam DB) | ikut point 1 — biner tersimpan di database |

## 3. Prosedur Pemulihan (dipraktikkan, bukan teori)

```bash
# 1. Kode terbaru
git clone https://github.com/gunaracorp/gunarawebid.git && cd gunarawebid
bun install && bunx prisma generate

# 2. Env minimal
#    DATABASE_URL="file:./dev.db"  INTERNAL_ACCESS_KEY=<dari vault>

# 3. Restore dari arsip backup terbaru
bash scripts/restore.sh backups/gunara-backup-TERBARU.tar.gz
#    → checksum diverifikasi otomatis, DB diganti, ping harus hijau

# 4. Build + jalankan
bun run build && bun run start

# 5. Verifikasi aplikasi
curl -s https://<host>/api | jq .status        # → "online"
```

## 4. Jadwal Backup Produksi

```cron
# crontab — backup harian 02:00 WIB, retensi 30 hari (script menghapus otomatis)
0 2 * * * cd /srv/gunarawebid && bash scripts/backup.sh /srv/backups >> /var/log/gn-backup.log 2>&1
```

Salinan luar-server (3-2-1 rule): rsync arsip `/srv/backups` ke penyimpanan
kedua (object storage / drive kedua) **sekali seminggu**.

## 5. Latihan Wajib

- [ ] Sekali per bulan: jalankan `scripts/restore.sh` ke DB tiruan → ping hijau.
- [ ] Sekali per kuartal: full DR drill di host bersih (clone → restore → build → curl `/api`).
- [ ] Setiap latihan: catat tanggal + hasil + kendala di WORKLOG.

## 6. Kontak Eskalasi

| Peran | Kanal |
| :-- | :-- |
| Pemilik sistem (Gugun Gunara) | `gunara@digiman.id` |
| Kanal pelaporan teknis | `/.well-known/security.txt` |
| Status sistem | `GET /api` → JSON komponen + versi |
