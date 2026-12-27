# MOBILE EXPERIENCE PASS — Spesifikasi Terkunci · Day 48

> **Doktrin: "Jempol adalah pusat gravitasi."**
> Seluruh situs diuji ulang dengan satu tangan. Yang paling sering ditekan
> harus paling mudah dijangkau; yang bergerak harus menanggapi sentuhan;
> tidak satu piksel pun boleh menggeser layar ke samping. Spesifikasi ini
> mengunci keputusan Day 48 (Fase 5) — perubahan wajib melalui revisi
> terdokumentasi, bukan suntingan sepihak.
>
> Pakar ratifikasi: `D33` Responsive & Mobile UX · `D28` Accessibility
> Auditor: `scripts/audit_mobile_pass.py` · Riwayat: `scripts/mobile-results.json`

---

## 1. Anatomi Mobile Pass (tiga lapis)

| Lapis | Isi | Tempat |
| --- | --- | --- |
| **Kontrak CSS** | `overflow-x: clip` (anti-scroll horizontal), `pointer: coarse` (tap-highlight bermerek + `touch-action: manipulation` + `.gn-tap` 44px + `.gn-touch`), `(hover: none)` (gerak hover dibungkam), keyframes `gn-dock-masuk` (transform+opacity), guard `prefers-reduced-motion`, safe-area `env(safe-area-inset-bottom)` | `globals.css` § MOBILE EXPERIENCE PASS |
| **Dock Jempol** | `nav` fixed bawah, tiga aksi utama — Menu (`gn:menu`), Cari (`gn:palette`), Konsultasi (`/kontak`) — target 56px, `lg:hidden`, safe-area bawaan kelas `.gn-dock` | `src/components/gunara/dock-jempol.tsx` |
| **Penataan tetangga** | `BackToTop` mundur ke `bottom-20 right-4` di layar sempit; `ConsentBanner` mengambang `bottom-20` di mobile; `SiteHeader` mendengar `gn:menu`; viewport `viewportFit: cover` | `site-footer.tsx` (PublicShell), `back-to-top.tsx`, `consent-banner.tsx`, `site-header.tsx`, `layout.tsx` |

## 2. Kontrak Touch Target ≥ 44 px

| Sumber | Ukuran minimum | Cara |
| --- | --- | --- |
| WCAG 2.5.8 (AAA-ish) / Apple HIG / Material | 44 × 44 px (Apple) · 48 × 48 dp (Material) | GUNARA memakai **44 px** sebagai lantai bersama |
| Tombol ikon header | 44 px (`h-11 w-11`) | ukuran visual diperbesar langsung |
| Tombol ikon yang visualnya kecil (CMS) | area hit ≥ 44 px | kelas `.gn-touch` — pseudo-element transparan `inset: -4px`, visual tetap |
| Tautan teks ramping (footer, legal) | tinggi sentuh ≥ 44 px di layar kasar | kelas `.gn-tap` — `min-height: 44px` hanya di `(pointer: coarse)` |
| Dock Jempol | 56 px (`h-14`) | ukuran penuh, bukan perluasan |

**Ukuran yang terlarang pada elemen interaktif publik:** `h-8`, `h-9`, `h-10`,
`size-8`, `size-9` tanpa penyelamat (`h-11`+ / `min-h-11` / `gn-touch` / `gn-tap`).
Auditor memindai 93 berkas publik; folder `ui/` (pustaka shadcn) dan
`components/internal/` (panel desktop mouse-first) di luar lingkup — dikunci
di § Lingkup di bawah.

## 3. Kontrak Sentuhan Bermerek

1. **Tanpa bercak abu-abu** — di `(pointer: coarse)`, `-webkit-tap-highlight-color:
   transparent` pada semua kontrol; umpan balik yang terlihat adalah `:active`
   bermerek (`active:scale`, warna amber), bukan bercak OS.
2. **Tanpa jeda double-tap** — `touch-action: manipulation` pada kontrol;
   tap merespons seketika.
3. **Hover bukan satu-satunya jalan** — elemen interaktif NATIF yang membawa
   `hover:` wajib membawa `active:` (atau `focus-visible`) di elemen yang sama.
   Di `(hover: none)`, gerak hover `mi-press/mi-lift/mi-pop` dibungkam supaya
   tidak "nyangkut" setelah tap; warna dan `:active` tetap hidup.
   `Button` shadcn lolos karena basis cva-nya sudah memikul `active:scale`.
4. **Riak satu detak Dock** — `onPointerDown` memasang kelas tekan, dilepas di
   `pointerup`/`pointercancel` global: respons terasa sebelum `click` turun.

## 4. Kontrak Tanpa Scroll Horizontal

- `html, body { overflow-x: clip; }` — jaminan keras: elemen gelap satu
  piksel pun tidak boleh menggeser viewport di 320 px.
- `w-[Npx]` / `min-w-[Npx]` dengan N > 360 hanya pada elemen dekoratif
  `absolute`/`fixed` (glow, hiasan) — tidak pernah pada konten.
- Tabel lebar tetap wajib dibungkus `overflow-x-auto` (class `.nice-scroll`
  ditambahkan untuk scrollbar halus).
- `h-screen` pada panggung sticky wajib berpasangan `h-dvh`
  (`supports-[height:100dvh]:h-dvh`) — anti-lompat saat toolbar iOS muncul.

## 5. Zona Jempol

| Zona | Isi |
| --- | --- |
| Seperempat bawah layar (saat memegang dengan satu tangan) | Dock Jempol: Menu · Cari · Konsultasi |
| Kanak-kanak atas (sulit dijangkau jempol) | hanya status & identitas (header) — tidak ada aksi krusial baru |
| Kanak-kanak bawah kanan | BackToTop (48 px), berpindah ke atas dock di layar sempit |

Konflik tetangga dikunci: dock `z-40` di bawah sheet/dialog Radix (`z-50`),
di bawah consent banner (`z-[70]`); banner dan BackToTop mundur ke
`bottom-20` di layar sempit sehingga **tidak ada dua aksi berebut satu titik**.

## 6. Perangkat Uji Wajib (matrix)

| Perangkat | Viewport | Pokok pengujian |
| --- | --- | --- |
| iPhone SE | 375 × 667 (datar 320 px konten) | tanpa scroll horizontal; dock tak menutupi konten; target terjangkau |
| iPhone 15 Pro | 393 × 852 + notch | `safe-area-inset-bottom` hidup; home indicator tak menimpa dock |
| Android mid | 412 × 915 | tap-highlight bermerek; `touch-action` respons seketika |
| iPad mini | 768 × 1024 | dock hilang (≥ lg); navigasi atas aktif |
| Foldable terbuka | 344–673 px dinamis | `dvh` mengikuti tinggi nyata; panggung DNA tak melompat |
| Landscape kecil | 667 × 375 | dock tetap satu baris; banner tak menutup layar |

## 7. Lingkup Audit (dikunci)

- **Termasuk:** `src/app/**` (publik), `src/components/gunara/**`,
  `src/components/cms/**` — 93 berkas.
- **Dikecualikan:** `src/components/ui/**` (pustaka shadcn baku),
  `src/components/internal/**` dan `src/app/internal/**` (panel CMS desktop,
  mouse-first), `scripts/`, `docs/`.
- Alasan: CMS internal dipakai di desktop dengan mouse; menaikkan semua
  target di sana merusak kepadatan editor tanpa manfaat. Jika CMS nanti
  dibuka di tablet, jalankan pass terpisah — jangan menyeret lingkup ini.

## 8. Do / Don't

**Do**
- Tambah kelas `.gn-touch` pada tombol ikon kecil yang visualnya ingin tetap ramping.
- Selalu pasangkan `hover:` dengan `active:` (atau `focus-visible`) pada kontrol native.
- Setiap elemen fixed baru di bawah layar wajib deklarasi konfliknya dengan Dock (z-index & posisi).
- Angka animasi dock hanya melalui keyframes `gn-dock-masuk` (transform+opacity).

**Don't**
- Jangan memakai `hover:` sebagai satu-satunya pintu informasi (tooltip tanpa pengganti tap).
- Jangan menaruh aksi baru di atas `z-40` tanpa alasan terdokumentasi.
- Jangan memakai `100vh` pada elemen bertumpuk `sticky`/`fixed` tinggi layar — pakai `dvh` + supports-guard.
- Jangan menulis durasi baru di TSX — tetap token `--dur-1/2/3` (Fase 4).
- Jangan melebarkan lingkup auditor ke `ui/` atau `internal/` tanpa revisi spesifikasi ini.

## 9. Prosedur Eksekusi Ulang

1. `bun run mobile` — auditor statis; wajib LULUS (0 temuan keras) sebelum commit.
2. `bun run lint && bun run build` — bersih tanpa peringatan baru.
3. Smoke manual (opsional, devtools device mode): iPhone SE + iPhone 15 Pro
   + iPad mini; periksa dock, banner, BackToTop, dan panggung DNA.
4. Bila menambah komponen fixed bawah layar: daftarkan di § 5 (Zona Jempol)
   dan jaga konflik z-index di auditor `audit_thumb_zone()`.
