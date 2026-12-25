# Vault Kredensial — Checklist & Rotasi (Gunara OS)

> Day 09 · Penutup Fase 1. Prinsip G-DOS: satu vault, satu sumber kebenaran,
> nol kredensial di repo. File ini adalah **checklist tempat + jadwal rotasi** —
> nilai kredensial TIDAK PERNAH ditulis di sini (atau di mana pun di repo).

## 1. Aturan Main

1. Semua kredensial hidup di **satu password manager** (1Password / Bitwarden) —
   vault bernama `G-DOS`.
2. Repo **tidak pernah** memuat secret — `.env*` sudah di-gitignore; yang boleh
   masuk repo hanya `.env.example` berisi nama variabel tanpa nilai.
3. Kunci akses internal (`INTERNAL_ACCESS_KEY`) hanya di env produksi + vault.
4. Token GitHub memakai **fine-grained + scoped per repo**, bukan classic.
5. Rotasi = buat baru → pasang di env → cabut yang lama → catat tanggal di vault.

## 2. Inventaris Kredensial (tempat & rotasi)

| Aset | Variabel/Lokasi | Pemilik | Rotasi | Terakhir |
| :-- | :-- | :-- | :-- | :-- |
| Kunci area internal | `INTERNAL_ACCESS_KEY` (env) | Gugun | 90 hari | Day 04 |
| Database produksi | `DATABASE_URL` (env Vercel) | Gugun | Saat insiden | Day 03 |
| Token GitHub (CI/push) | GitHub → Settings → Tokens | Gugun | 90 hari, fine-grained | TBD |
| Akun Vercel | 2FA wajib + token deploy | Gugun | Token 180 hari | TBD |
| Akun Cloudflare (DNS/WAF) | 2FA wajib + API token scoped | Gugun | Token 180 hari | TBD |
| Email brand (hello@/press@/legal@) | Google Workspace/Zoho + 2FA | Gugun | Sandi 180 hari | TBD |
| Garam analitik | `ANALITIK_SALT` (env) | Gugun | Perubahan = statistik anonim reset — opsional | Day 05 |

> Kolom "Terakhir" diisi saat rotasi dilakukan — checklist ini bagian dari
> worklog operasional, bukan dekorasi.

## 3. Checklist Audit Kuartalan

- [ ] Semua kredensial baru masih di vault yang sama (tidak ada yang "sementara" di chat/nota)?
- [ ] Tidak ada token classic GitHub aktif — hanya fine-grained scoped?
- [ ] 2FA aktif di seluruh akun kritis (GitHub, Vercel, Cloudflare, email)?
- [ ] `.env.example` masih tanpa nilai? `git log -p -- .env*` bersih?
- [ ] Anggota keluar / perangkat hilang → sesi dicabut (`INTERNAL_ACCESS_KEY` dirotasi)?
- [ ] `git log --all --full-history -- "*.pem" "*.env"` dan `trufflehog`/`gitleaks` lokal bersih?

## 4. Kredensial Yang Sudah Dipensunkan

| Aset | Alasan pensiun | Tanggal |
| :-- | :-- | :-- |
| (kosong — tulis saat ada) | | |

## 5. Jika Kredensial Bocor (playbook 15 menit)

1. **Cabut/rotasi segera** di penyedianya (GitHub/Vercel/Cloudflare).
2. Rotasi kunci turunan yang memakai kunci tersebut.
3. Periksa log penggunaan provider untuk aktivitas asing.
4. Jika terkait repo publik: `git log -S <nilai>` di seluruh riwayat; bila terlanjur
   di-commit history → anggap bocor permanen, rotasi wajib (riwayat git tidak
   dibasuh dengan aman tanpa rewrite + force push yang terkoordinasi).
5. Catat insiden di WORKLOG dengan post-mortem singkat.
