#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# RESTORE GUNARA — uji pemulihan dari arsip backup (Day 09)
#
# Pemakaian:  bash scripts/restore.sh backups/gunara-backup-YYYYMMDD-HHMMSS.tar.gz
#
# Langkah: verifikasi checksum → ekstrak → ganti database (asli disalin dulu
# sebagai .pra-restore) → ping database. Dump JSON ikut diekstrak untuk
# kebutuhan import manual — prinsip: restore harus bisa dipraktikkan, bukan
# cuma ditulis di dokumen (roadmap Day 9: "uji restore").
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

ARSIP="${1:-}"
if [ -z "$ARSIP" ] || [ ! -f "$ARSIP" ]; then
  echo "[GAGAL] Pemakaian: bash scripts/restore.sh <path/gunara-backup-*.tar.gz>"
  exit 1
fi

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

echo "[RESTORE] Verifikasi manifest checksum..."
tar -xzf "$ARSIP" -C "$WORK"
DIR_ISI=$(find "$WORK" -maxdepth 1 -type d -name 'gunara-backup-*' | head -1)
( cd "$DIR_ISI" && sha256sum -c MANIFEST.sha256 --quiet ) && echo "[RESTORE] Checksum lulus."

echo "[RESTORE] Isi arsip:"
ls -la "$DIR_ISI"

# Ganti database jika ada di arsip
if [ -f "${DIR_ISI}/database.db" ]; then
  # Cari database aktif seperti backup.sh — env proses > .env.local
  if [ -n "${DATABASE_URL:-}" ]; then
    DB_URL="$DATABASE_URL"
  elif [ -f .env.local ] && grep -q '^DATABASE_URL=' .env.local; then
    DB_URL=$(grep '^DATABASE_URL=' .env.local | head -1 | cut -d'"' -f2)
  else
    DB_URL=""
  fi
  DB_PATH="${DB_URL#file:}"
  [ -f "$DB_PATH" ] || DB_PATH="prisma/${DB_PATH#./}"
  [ -f "$DB_PATH" ] || DB_PATH="db/$(basename "$DB_PATH")"

  if [ -f "$DB_PATH" ]; then
    cp "$DB_PATH" "${DB_PATH}.pra-restore"
    echo "[RESTORE] Database lama diamankan: ${DB_PATH}.pra-restore"
  fi
  mkdir -p "$(dirname "$DB_PATH")"
  cp "${DIR_ISI}/database.db" "$DB_PATH"
  echo "[RESTORE] Database dipulihkan → ${DB_PATH}"

  # Ping — pastikan hasil restore benar-benar hidup
  if command -v bun >/dev/null 2>&1; then
    bun -e "const {PrismaClient}=require('@prisma/client'); const db=new PrismaClient();
      const [a,k,m,e]=await Promise.all([db.cmsPost.count(),db.cmsCategory.count(),db.cmsMedia.count(),db.cmsSetting.count()]);
      console.log('[RESTORE] Ping database OK — artikel:',a,'· kategori:',k,'· media:',m,'· pengaturan:',e);
      await db.\$disconnect();" && echo "[RESTORE] Pemulihan terverifikasi."
  fi
else
  echo "[RESTORE] Arsip tanpa database.db — hanya dump JSON. Import manual bila perlu."
fi

echo "[RESTORE] Selesai. Dump JSON tersedia di: ${DIR_ISI}/cms-dump.json (arsip asli tetap utuh)"
