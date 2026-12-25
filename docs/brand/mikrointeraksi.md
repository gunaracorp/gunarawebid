# MIKRO-INTERAKSI GUNARA — KAIDAH GERAK & JAWABAN SENTUHAN

**Dokumen**: Spesifikasi Micro-Interaction Pass
**Versi**: 1.7.0.45 · Tanggal ratifikasi: 25 Desember 2026
**Status**: DIKUNCI sebagai bagian dari Identitas Visual 2.0 (Fase 4, Day 33 → Day 45)
**Sumber kebenaran**: `src/app/globals.css` (token & utility) · `scripts/audit_mikrointeraksi.py` (penegak kaidah)
**Pakar ratifikasi**: `D29` Interaction Design Systems (150 th) · `B16` Privacy & Data Protection (150 th)

---

## 1. Doktrin tunggal: "Setiap Sentuhan Punya Jawaban"

Sistem yang mati diam saat disentuh terasa rusak, meskipun fungsinya benar. Sistem yang
menari berlebihan terasa tidak stabil. Kaidah Gunara berada di titik tengah yang terukur:

1. **Setiap elemen interaktif menjawab tiga keadaan wajib**: *hover* (kursor melayang),
   *active* (ditekan), *focus-visible* (navigasi keyboard). Elemen yang bisa mati
   (`disabled`) harus tampak mati dengan jujur — bukan sekadar pucat samar.
2. **Semua gerak lahir dari token, bukan angka liar.** Durasi dan kurva easing tidak
   boleh ditulis ad-hoc di komponen — semuanya merujuk motion token Fase 4 di
   `globals.css`. Auditor statis menolak rilis yang memuat `duration-*` di luar
   {150, 300, 600}.
3. **Gerak menghormati tubuh pengguna.** Seluruh utility mikro-interaksi dimatikan
   penuh saat `prefers-reduced-motion: reduce` — umpan balik warna tetap hidup,
   transformasi dihapus. Inilah alasan pakar B16 ikut meratifikasi: privasi dari
   gangguan gerak adalah bagian dari rahmah UWA-7 Lapisan 05.

---

## 2. Motion Token — tiga durasi, tiga kurva

Didefinisikan sekali di `:root` (`src/app/globals.css`), dipakai di mana saja:

| Token | Nilai | Domain pakai | Contoh di situs ini |
| --- | --- | --- | --- |
| `--dur-1` | `150ms` | Umpan balik seketika: press, hover warna, chip, tab | Tombol `ui/button` (spring 150ms), skala jawab asesmen |
| `--dur-2` | `300ms` | Transisi state: kartu terangkat, menu, dropdown | `.mi-lift` di kartu ekosistem, `mi-underline` navigasi |
| `--dur-3` | `600ms` | Gerak sinematik: reveal, sheet, caret | Reveal hero (framer-motion), sheet masuk, caret OTP |

| Token kurva | Nilai | Karakter | Dipakai untuk |
| --- | --- | --- | --- |
| `--ease-out-soft` | `cubic-bezier(0.21, 0.47, 0.32, 0.98)` | Deselerasi halus | Gerak masuk viewport (Reveal, mi-lift, mi-underline) |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Overshoot ±12% — memantul | Tekanan (press), pop chip/tab, ikon berputar |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Simetris | Pergantian warna, bayangan, border |

**Aturan pemetaan**: masuk/naik → `out-soft`; tekan/pantul → `spring`; warna →
`standard`. Tidak ada kurva keempat.

---

## 3. Lima Utility Baku (kelas `mi-*`)

Satu pola = satu kelas = satu makna. Komponen memilih kelas, bukan menulis CSS.

| Kelas | Fisika | Nilai baku | Pemakai resmi |
| --- | --- | --- | --- |
| `.mi-press` | hover `scale(1.02)` → active `scale(0.96)`, spring 150ms | tombol penuh | Tombol banner persetujuan, tombol offline, back-to-top |
| `.mi-lift` | hover `translateY(-2px)` + bayangan navy-amber; turun 150ms saat tekan | kartu interaktif | 11 kartu ekosistem, 4 kartu prinsip, kartu alat, kartu blog, tangga UMEA |
| `.mi-pop` | hover `scale(1.05)` → active `scale(0.94)`, spring 150ms | chip & ikon kecil | 9 chip Formula DNA, 7 chip fungsi kritis, badge nilai slider UMEA |
| `.mi-underline` | garis amber 2px tumbuh dari kiri (scaleX 0→1) saat hover **atau** fokus | tautan navigasi desktop | 8 tautan nav utama `site-header` |
| `.mi-ring` | `outline: 2px solid amber-500; offset 2px` saat `:focus-visible` | semua kontrol non-Radix | 40+ kontrol: tombol ikon header, CTA hero, kartu, slider, radiogroup asesmen |

Prinsip komposisi: satu elemen memakai **satu pola gerak** + **satu ring fokus**
(`mi-press mi-ring` adalah kombinasi sah; dua pola gerak sekaligus tidak).

---

## 4. Matriks Audit State × Komponen

Hasil audit statis Day 45 (`scripts/audit_mikrointeraksi.py` → `scripts/mi-results.json`):
137 berkas TSX, 105 elemen interaktif, **302 jawaban hover**, **63 jawaban tekan**,
**252 jawaban fokus**, **59 state disabled** — nol temuan.

| Komponen | Hover | Active (spring) | Focus-visible | Disabled | Pola |
| --- | --- | --- | --- | --- | --- |
| `ui/button` (semua varian) | warna | `scale 0.96` | ring amber 3px | opacity 50 + no-pointer | spring bawaan |
| `ui/tabs` trigger | warna | `scale 0.95` | ring amber | opacity 50 | spring |
| Nav header desktop | bg + garis tumbuh | `scale 0.97` | ring + garis | — | mi-underline + mi-ring |
| CTA hero & kontak | `scale 1.04` + bayangan | `scale 0.95` | ring | — | mi-ring + spring |
| Kartu ekosistem (11) | lift -2px + bayangan | turun 150ms | ring | — | mi-lift + mi-ring |
| Kartu prinsip (4) | lift + ikon membesar 110% | — | — | — | mi-lift |
| Tab metodologi (3) | warna | `scale 0.95` | ring (ui/tabs) | — | delegasi ui/tabs |
| Skala asesmen 0–4 (60 tombol) | `scale 1.06` | `scale 0.92` | ring | — | mi-ring + spring |
| Checklist UWA-7 (21) | border amber | `scale 0.97` | ring | — | spring |
| Slider UMEA (2) | grab cursor | grabbing + ring | ring | — | mi-ring |
| Palet ⌘K (publik & internal) | bg amber 14% | `scale 0.98` | outline amber | — | spring |
| Form buletin & kontak | border amber | `scale 0.96–0.95` | ring + border | opacity + no-pointer | mi-ring |
| Banner persetujuan (4 tombol) | `scale 1.02` | `scale 0.96` | ring | — | mi-ring + spring |
| Back-to-top | naik 2px + amber | `scale 0.92` | ring | tak terlihat | spring |
| Footer (semua kolom tautan) | geser kanan 1 + warna | — | outline amber | — | transform hover |

Berkas dengan fokus yang **didelegasikan secara sah** (tetap ada, hanya ditangani di
tempat lain): `layout.tsx` (skip-link via `.skip-link:focus`), `methodology.tsx`
(via `ui/tabs`), `ui/pagination.tsx` (via `buttonVariants`), dan komponen Radix `ui/*`
(ring bawaan masing-masing primitive).

---

## 5. Fisika Angka — mengapa nilai-nilai ini

- **scale 0.96 / 0.92 saat tekan** — pengecilan 4–8% cukup untuk terasa "ditindih jari"
  tanpa menggeser tata letak (transform tidak memicu reflow).
- **overshoot 12% (`--ease-spring`)** — di bawah ambang rasa "memantul liar" (±20%),
  di atas nol yang terasa mati. 150ms membuat pantulan terjadi sebelum jari terangkat.
- **lift -2px** — kartu naik seperempat bayangannya sendiri; lebih dalam dari itu
  membuat grid kartu terasa goyah saat kursor menyapu cepat.
- **garis nav dari kiri** — arah baca Indonesia kiri-ke-kanan; garis tumbuh mengikuti
  arah pandang, bukan muncul dari tengah yang terasa "kilat".
- **durasi tekan < durasi state** — tekan (150ms) selalu lebih cepat dari angkat kartu
  (300ms): dunia fisik, hal yang ditekan menjawab lebih dulu daripada yang melayang.

---

## 6. Kaidah Tata Kelola (Do & Don't)

**LAKUKAN**
1. Pakai token: `duration-150/300/600` + `ease-[var(--ease-*)]`, atau kelas `mi-*`.
2. Satu pola gerak per elemen; kombinasikan dengan `mi-ring` bila butuh fokus.
3. Uji dengan keyboard: Tab harus selalu terlihat — bila tidak, tambahkan `mi-ring`.
4. Jalankan `python3 scripts/audit_mikrointeraksi.py` sebelum commit; hasil JSON
   disimpan sebagai bukti hari (`scripts/mi-results.json`).

**LARANG**
1. Angka durasi di luar {150, 300, 600} di TSX — auditor menolak.
2. Animasi pada properti selain `transform`, `opacity`, `box-shadow`, `border-color`,
   `background-color`, `color` — sisanya memicu reflow (melanggar anggaran performa
   Day 07).
3. Dua pola gerak pada satu elemen (mis. `mi-lift` + `mi-pop`).
4. Menghapus gerak untuk elemen baru agar "aman" — jawaban wajib, bukan opsional;
   bila ragu, pilih `mi-ring` + `duration-150`.
5. Gerak pada `disabled` — elemen mati tidak berdenyut; ia hanya pucat (`opacity-50`).

---

## 7. Reduced-Motion — kontrak rahmah

```css
@media (prefers-reduced-motion: reduce) {
  .mi-press, .mi-lift, .mi-pop, .mi-underline::after { transition: none; transform: none; }
}
```

Kontraknya presisi: **transformasi dan transisi hilang, warna tetap**. Pengguna
sensitif gerak tetap melihat hover berubah warna, fokus ring amber, dan state
disabled — mereka kehilangan *hiasan*, bukan *informasi*. Framer-motion (`Reveal`,
`CountUp`, hero) sudah mematuhi `useReducedMotion` sejak Day 25 — utility CSS kini
setara dalam disiplin.

---

## 8. Prosedur Eksekusi Ulang (untuk hari-hari berikutnya)

1. Tambah/ubah komponen interaktif → pilih token & utility dari dokumen ini.
2. `python3 scripts/audit_mikrointeraksi.py` → wajib lulus (exit 0).
3. Bila temuan muncul: perbaiki komponen, bukan auditor (kecuali delegasi fokus baru
   yang sah — daftarkan dengan alasan di `DELEGASI_FOKUS`).
4. Bandingkan `scripts/mi-results.json` dengan hari sebelumnya: jumlah jawaban
   tidak boleh turun di berkas yang disentuh.
5. Catat di `WORKLOG.md` dengan pola "audit: X temuan → 0 temuan".

---

*Dokumen ini bagian dari Gunara OS — generasi 1 (navy-amber), Day 45 dari roadmap 99 hari.
Setiap angka di sini terukur, setiap keputusan punya alasan, setiap pelanggaran punya auditor.*
