#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# BACKUP GUNARA — jaminan data tidak hilang (Day 09 · Roadmap 99 Hari)
#
# Membuat satu paket backup (.tar.gz) berisi:
#   1. Database SQLite  (salinan aman via sqlite3 .backup bila tersedia)
#   2. Dump konten JSON (artikel/kategori/tag/pengaturan via scripts/dump-cms.ts)
#   3. Manifest SHA-256 semua berkas — integritas bisa diverifikasi
#
# Retensi 30 hari: backup lebih tua dari ANGGARAN_HARI dihapus otomatis.
# Pemakaian:   bash scripts/backup.sh [direktori-tujuan]
# Jadwal prod: cron harian 02:00 WIB → lihat docs/ops/runbook-dr.md
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

ANGGARAN_HARI=30
STAMP=$(TZ=Asia/Jakarta date +%Y%m%d-%H%M%S)
TUJUAN="${1:-./backups}"
DIR_AKHIR="${TUJUAN}/gunara-backup-${STAMP}"

mkdir -p "$DIR_AKHIR"
echo "[BACKUP] Mulai — tujuan ${DIR_AKHIR}"

# 1) Database SQLite — cari path dari DATABASE_URL (env proses > .env.local)
if [ -n "${DATABASE_URL:-}" ]; then
  DB_URL="$DATABASE_URL"
elif [ -f .env.local ] && grep -q '^DATABASE_URL=' .env.local; then
  DB_URL=$(grep '^DATABASE_URL=' .env.local | head -1 | cut -d'"' -f2)
else
  DB_URL=""
fi
DB_PATH="${DB_URL#file:}"
# Path relatif skema → relatif terhadap prisma/
[ -f "$DB_PATH" ] || DB_PATH="prisma/${DB_PATH#./}"
[ -f "$DB_PATH" ] || DB_PATH="db/$(basename "$DB_PATH")"

if [ -f "$DB_PATH" ]; then
  if command -v sqlite3 >/dev/null 2>&1; then
    sqlite3 "$DB_PATH" ".backup '${DIR_AKHIR}/database.db'"
    echo "[BACKUP] Database disalin aman (sqlite3 .backup): ${DB_PATH}"
  else
    cp "$DB_PATH" "${DIR_AKHIR}/database.db"
    echo "[BACKUP] Database disalin (cp — pasang sqlite3 untuk salinan aman): ${DB_PATH}"
  fi
else
  echo "[PERINGATAN] Database tidak ditemukan di '${DB_PATH}' — backup lanjut tanpa DB."
fi

# 2) Dump konten JSON
if command -v bun >/dev/null 2>&1; then
  bun scripts/dump-cms.ts "${DIR_AKHIR}/cms-dump.json" || echo "[PERINGATAN] Dump CMS gagal — lanjut."
else
  echo "[PERINGATAN] bun tidak tersedia — dump JSON dilewati."
fi

# 3) Manifest integritas
( cd "$DIR_AKHIR" && sha256sum * > MANIFEST.sha256 )
echo "[BACKUP] Manifest SHA-256 ditulis."

# 4) Kemas satu arsip
( cd "$TUJUAN" && tar -czf "gunara-backup-${STAMP}.tar.gz" "gunara-backup-${STAMP}" )
rm -rf "$DIR_AKHIR"
UKURAN=$(du -h "${TUJUAN}/gunara-backup-${STAMP}.tar.gz" | cut -f1)
echo "[BACKUP] Arsip siap: ${TUJUAN}/gunara-backup-${STAMP}.tar.gz (${UKURAN})"

# 5) Retensi 30 hari — hapus backup yang kedaluwarsa
DIHAPUS=$(find "$TUJUAN" -name 'gunara-backup-*.tar.gz' -mtime +${ANGGARAN_HARI} -print -delete | wc -l)
echo "[BACKUP] Retensi ${ANGGARAN_HARI} hari — ${DIHAPUS} arsip lama dihapus."
echo "[BACKUP] Selesai."
