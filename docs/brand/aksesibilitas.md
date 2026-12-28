# AKSESIBILITAS PASS 1 — Spesifikasi Terkunci · Day 50

> **Doktrin: "Keyboard penuh, dibacakan sempurna."**
> Situs dapat dioperasikan sepenuhnya dengan keyboard saja — tanpa satu
> jalan buntu pun — dan setiap perubahan dinamis diumumkan oleh pembaca
> layar tepat saat terjadi. Aksesibilitas bukan lapisan tambahan; ia adalah
> struktur. Spesifikasi ini mengunci keputusan Day 50 (Fase 5) — perubahan
> wajib melalui revisi terdokumentasi, bukan suntingan sepihak.
>
> Pakar ratifikasi: `D34` Accessibility & WCAG Auditor · `D28` UX
> Architecture & Information Design
> Auditor: `scripts/audit_aksesibilitas.py` · Riwayat:
> `scripts/aksesibilitas-results.json`

---

## 1. Yang Sudah Ada (warisan hari-hari sebelumnya — tetap dikunci)

| Kontrak | Sumber | Sejak |
| --- | --- | --- |
| Skip-link "Langsung ke konten utama" → `#konten-utama` | `layout.tsx` + `globals.css` (`.skip-link:focus` memunculkan) | awal |
| `html lang="id"` | `layout.tsx` | awal |
| Fokus keyboard terlihat (kontrak `mi-ring`/`focus-visible:`) | `globals.css`, auditor `audit_mikrointeraksi.py` | Day 45 |
| `prefers-reduced-motion` mematikan seluruh gerak | guard CSS per fitur | Day 44–49 |
| Dialog/sheet/palette Radix = trap fokus + Escape otomatis | `site-header`, `command-palette-*`, internal panel | awal |
| Radiogroup asesmen (`fieldset`+`legend`+`role="radio"`), progressbar UWA-7 (`aria-valuenow/min/max`), label `htmlFor` + `aria-describedby` di UMEA | `components/gunara/alat/*` | Day 42–44 |
| Ikon dekoratif `aria-hidden`, tombol ikon `aria-label` | seluruh komponen | awal |

## 2. Temuan yang Dituntaskan (Day 50)

| # | Temuan | Perbaikan | Kontrak auditor |
| --- | --- | --- | --- |
| 1 | **Fokus ghost BackToTop** — tombol `opacity-0 pointer-events-none` tetap di urutan tab; Tab berhenti di tombol tak terlihat | `aria-hidden={!visible}` + `tabIndex={visible ? 0 : -1}` | pengukuran 3 |
| 2 | **Consent banner salah semantik** — non-modal memakai `role="dialog"` (menuntut trap yang tidak ada) | `role="region"` + `aria-label` + `aria-live="polite"` (munculnya diumumkan) | pengukuran 4 |
| 3 | **Salin warna tak diumumkan** — ikon Copy→Check hanya berubah visual | `<span role="status" class="sr-only">` di dalam tombol | pengukuran 2 |
| 4 | **Progres UWA-7 tak diumumkan** — `progressbar` tidak diumumkan otomatis saat nilai berganti | `<span aria-live="polite" class="sr-only">` "N dari M butir selesai" | pengukuran 2 |
| 5 | **Hasil UMEA berganti live tanpa pengumuman** | panel hasil `aria-live="polite"` + `aria-atomic="true"` | pengukuran 2 |
| 6 | **Hasil asesmen muncul tanpa pengumuman** | wrapper hasil `aria-live="polite"` | pengukuran 2 |
| 7 | **Metodologi tanpa h1** (mulai dari h3!) | `SectionHeading` mendapat prop `level="h1"`; h1 = judul halaman | pengukuran 5 |
| 8 | **Ekosistem tanpa h1** | kicker tetap; judul "Sebelas Organ, Satu Peta Orbit" naik ke `h1` (dengan `id` dipertahankan) | pengukuran 5 |
| 9 | **Kontak tanpa h1** (halaman hero-centric) | `h1 sr-only` eksplisit sebelum CTA | pengukuran 5 |

## 3. Kontrak H1 Halaman

Setiap halaman publik WAJIB memuat **tepat satu** `h1` (termasuk
`motion.h1` dan `h1` hasil `level="h1"`):

Beranda · Metodologi · Layanan · Alat · Ekosistem · Jurnal · Buletin ·
Tentang · FAQ · Kontak · Privasi · Ketentuan · Cookie · Offline · 404.

- `SectionHeading` (pola heading seksi) mendukung `level="h1" | "h2"`
  (default `h2`) — heading PERTAMA halaman pakai `h1`, seksi lanjutan `h2`.
- Halaman yang judulnya visual-besar milik komponen lain (kontak)
  memakai `h1 sr-only` — sah dan wajib.
- Dilarang dua `h1` dalam satu halaman; dilarang halaman tanpa `h1`;
  dilarang melompat `h1 → h3` tanpa `h2`.

## 4. Kontrak Pengumuman Dinamis (aria-live)

| Prinsip | Ketentuan |
| --- | --- |
| Apa yang wajib diumumkan | Perubahan konten yang terjadi TANPA perpindahan fokus: hasil salin, progres checklist, hasil kalkulasi live, hasil asesmen yang muncul, status muat, feedback form |
| Bagaimana | `aria-live="polite"` untuk hasil & progres; `role="status"` untuk keberhasilan salin; `role="alert"` untuk kegagalan (interupsi sah) |
| Error boundary & 404 | `aria-live` di terminal 404 (Day 49); boundary menampilkan pesan penuh saat digantikan ( DOM diganti = diumumkan) |
| Skeleton | `PanggungMemuat` `role="status"` + `aria-live` + teks sr-only per konteks (Day 47) |
| Salin media CMS | pengumuman via toast Radix (viewport toast bawaan `aria-live`) |
| Dilarang | Dilarang memasang `aria-live` pada teks yang berganti tiap detik (berisik); dilarang `assertive` untuk hal non-darurat |

## 5. Kontrak Fokus & Overlay

1. **Fokus ghost dilarang** — elemen yang disembunyikan visual
   (`opacity-0` / `pointer-events-none` / `translate`) WAJIB keluar dari
   urutan tab (`tabIndex={-1}` saat tersembunyi) dan dibungkam dari
   pembaca layar (`aria-hidden` dinamis). Titik terkunci: `BackToTop`.
2. **Overlay non-modal** = `role="region"` + `aria-label`
   (+ `aria-live` bila muncul tiba-tiba). `role="dialog"` HANYA untuk
   modal sejati yang memerangkap fokus (Radix Dialog/Sheet/CommandDialog).
3. **Modal Radix** wajib membawa nama (`DialogTitle`/`aria-label`/`aria-modal`).
4. Skip-link tetap pintu masuk pertama urutan tab; fokusnya jelas terlihat.

## 6. Gambar & Form

- Setiap `<img>`/`<Image>` wajib membawa `alt` — `alt=""` sah untuk
  dekoratif murni; auditor memindai tag multi-baris (9 gambar, nol temuan).
- Setiap berkas yang memuat `<input`/`<textarea` wajib membawa label di
  berkas yang sama (`<label`/`htmlFor`/`aria-label`); primitif
  `src/components/ui/*` (shadcn) dikecualikan — label diberikan pemanggil
  (pengecualian dikunci di § Lingkup).

## 7. Lingkup Audit (dikunci)

`scripts/audit_aksesibilitas.py` — 7 pengukuran: (1) gambar berealt —
seluruh `src/**/*.tsx`, parser multi-baris; (2) pengumuman dinamis — 11
titik kontrak (brand-system, uwa7, umea, asesmen, terminal-404, skeleton,
form-buletin, media-library, contact-form ×2, login-form); (3) fokus ghost —
back-to-top; (4) overlay semantik — consent-banner, palette, header sheet;
(5) h1 halaman — 15 halaman (page + komponen anchor); (6) form semantik —
seluruh tsx kecuali `ui/`; (7) skip/lang/fokus — layout, PublicShell,
globals.css. Exit 1 bila ada temuan keras.

Batas pass 1 (Day 50): navigasi keyboard MENYELURUH sudah dijaga Day 45
(fokus terlihat) + Radix (trap/Escape); kontras dijaga `tools/contrast.py`;
reduced-motion dijaga per fitur. Pass 2 (Day 57 — Aksesibilitas Pass 2)
menyusul untuk uji pembaca layar penuh (NVDA/VoiceOver) dan laporan
`aria-*` tuntas per dialog internal.

## 8. Do / Don't

**Do**
- Uji setiap fitur baru dengan Tab saja dari atas halaman: semua tujuan
  fokus terlihat, tidak ada jalan buntu, Escape menutup overlay.
- Beri pengumuman untuk setiap perubahan yang terjadi di luar fokus.
- Satu `h1` per halaman — judul paling penting, bukan logo.
- `alt` bermakna untuk gambar konten; `alt=""` untuk dekorasi murni.

**Don't**
- Dilarang menyembunyikan elemen interaktif hanya secara visual tanpa
  keluar dari urutan tab.
- Dilarang `role="dialog"` untuk overlay non-modal; dilarang modal tanpa nama.
- Dilarang menyembunyikan teks dari pembaca layar (`aria-hidden`) yang
  tetap terlihat — dilarang juga teks `sr-only` yang menyesatkan.
- Dilarang mengandalkan warna/ikon saja untuk menyampaikan status (salin:
  ikon + pengumuman, bukan ikon saja).

## 9. Prosedur Eksekusi Ulang

1. `python3 scripts/audit_aksesibilitas.py` — wajib LULUS (0 temuan keras).
2. Keyboard saja: Tab dari halaman beranda → skip-link muncul pertama →
   Enter menuju konten; navigasi seluruh seksi, buka palet (⌘K), sheet
   menu, tutup dengan Escape — nol jalan buntu.
3. Pembaca layar (NVDA/VoiceOver): salin warna → terdengar "tersalin";
   checklist UWA-7 → "N dari M butir selesai"; kalkulator UMEA → tier
   terbaca saat berganti; hasil asesmen → level terbaca saat muncul.
4. `bun run lint && bun run build && bun run contrast && bun run budget`
   + seluruh auditor statis lain — semuanya hijau sebelum commit.
