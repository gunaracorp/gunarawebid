# SCROLL STORYTELLING GUNARA — KAIDAH NARASI BERBASIS GULIR

**Dokumen**: Spesifikasi Scroll Storytelling Hero
**Versi**: 1.7.0.46 · Tanggal ratifikasi: 25 Desember 2026
**Status**: DIKUNCI sebagai bagian dari Pengalaman Interaktif (Fase 5, Day 41 → Day 52)
**Sumber kebenaran**: `src/components/gunara/dna-scroll-story.tsx` (panggung) · `scripts/audit_scroll_story.py` (penegak kaidah)
**Pakar ratifikasi**: `D29` Interaction Design Systems (150 th) · `C19` Creative Director (150 th)

---

## 1. Doktrin tunggal: "Narasi Bergerak, Pikiran Tetap Tenang"

Formula DNA `V→K→A→D→P→S→M→L→E` dulu hanya chip statis dengan panah. Hari ini ia
menjadi panggung narasi: sembilan huruf berurutan, satu panggung per huruf, garis
koneksi yang tergambar mengikuti gulir pengguna. Tiga kaidah menguncinya:

1. **Gulir adalah sudut pandang, bukan tombol play.** Kecepatan narasi sepenuhnya
   di tangan pengguna — tidak ada timer, tidak ada auto-play, tidak ada gerak yang
   berlanjut setelah gulir berhenti. Progress 0→1 adalah satu-satunya sumber kebenaran.
2. **Setiap piksel yang bergerak adalah gerak murah.** Hanya `transform` dan
   `opacity` yang boleh terikat progres gulir — keduanya dicomposit GPU tanpa
   re-layout dan tanpa re-paint teks. Properti layout (`width`, `height`, `top`,
   `margin`, ...) dilarang keras; auditor statis menolak rilis yang melanggar.
3. **Cerita tidak boleh hilang saat mesin lemah.** Tanpa JavaScript, dengan
   `prefers-reduced-motion`, atau saat JS gagal hidup — narasi jatuh anggun ke
   linimasa statis yang menyajikan isi yang sama persis, tanpa satu huruf pun hilang.

---

## 2. Anatomi Panggung — angka-angka koreografi

| Parameter | Nilai | Alasan |
|---|---|---|
| Tinggi trek | **420vh** | 9 panggung × ~35,5vh gulir per panggung + 100vh layar sticky; cukup lambat untuk membaca, cukup cepat untuk tidak membosankan. Anggaran auditor: 300–450vh. |
| Sticky | `top-0 h-screen` | Panggung terkunci selama trek digulir — konten bertukar di tempat, pengguna tidak pernah kehilangan orientasi. |
| Lebar jendela panggung | `1/9 ≈ 0,1111` progres | Setiap huruf mendapat panggung setara — tidak ada huruf yang "lewat" lebih cepat. |
| Ramp crossfade | **±6%** progres (≈ 19vh gulir) | Keluar satu panggung tumpang-tindih masuk panggung berikutnya — transisi sinematik tanpa layar kosong. |
| Pergeseran vertikal | 28px → 0 → −28px | Masuk dari bawah, keluar ke atas — arah gerak konsisten dengan arah gulir (D29: konsistensi spasial). |
| Huruf hantu latar | scale 0,985 → 1,07 | Bernapas pelan sepanjang panggungnya — kedalaman tanpa kedipan; opacity terkunci di kelas warna (bukan animasi). |
| Garis koneksi | `scaleX` 0→1 sepanjang progres 2%→96% | Sumbu amber tumbuh dari kiri; menyala melewati tiap simpul tepat saat panggungnya aktif. Simpul: opacity 0,3→1, scale 0,85→1. |

Struktur panggung (atas → bawah): kicker + judul → rantai 9 simpul huruf dengan
garis tergambar (desktop) / 9 titik progres (ponsel) → area teks panggung aktif →
penghitung `01/09 · LABEL` → rel progres vertikal (xl saja).

---

## 3. Kontrak Kinerja — GPU-only, tanpa re-render

1. **Daftar putih properti GPU (ketat, berkas scroll-driven)**: `opacity`,
   `scale/scaleX/scaleY`, `translateX/Y/Z`, `x/y/z`, `rotate*`, `skew*`,
   `transform`, `transformOrigin`. Semua nilai bergerak terikat via MotionValue
   di atribut `style` — framer-motion menulis satu matriks transform per frame,
   langsung di thread compositing.
2. **Tanpa re-render per frame.** `useMotionValueEvent` hanya memanggil
   `setAktif` saat panggung berpindah — selama 420vh gulir ada **maksimal 8 kali**
   render ulang (0→8), bukan ratusan. Selebihnya transform diperbarui di luar React.
3. **Anggaran trek terukur**: 420vh diinspeksi auditor (`TINGGI_TREK_VH`);
   keluar dari 300–450vh = gagal audit.
4. **Kelas Tailwind transform dilarang pada elemen `motion.*` yang mengikat
   transform** — inline transform framer-motion menimpa kelas; penempatan
   ditulis di binding (contoh: huruf hantu memakai `y: "-50%"`, bukan
   `-translate-y-1/2`).

---

## 4. Kontrak Aksesibilitas — tiga lantai jatuh anggun

| Kondisi pengguna | Yang dilihat/didengar |
|---|---|
| JS hidup, motion normal | Panggung sinematik penuh + garis tergambar. |
| Tanpa JavaScript / JS gagal hidrasi | `StaticStory`: linimasa 9 kartu lengkap (kicker, huruf, meta, makna) — HTML yang sama dikirim server, perayap SEO membaca narasi utuh. |
| `prefers-reduced-motion: reduce` | `StaticStory` juga — gerak hilang, konten tetap. Konsisten dengan doktrin Day 45. |

- Seluruh 9 panggung tetap berada di DOM pada versi animasi — pembaca layar
  menyusuri narasi linier tanpa bergantung pada gulir.
- Huruf dekoratif raksasa, garis, rel, dan penghitung bertanda `aria-hidden`.
- Rantai huruf disembunyikan di bawah `sm` dan ditukar 9 titik progres —
  tidak ada overflow horizontal di layar 360px.

---

## 5. Koreografi Narasi — isi sembilan panggung

| # | Huruf | Label | Meta panggung | Inti makna |
|---|---|---|---|---|
| 1 | V | Verifikasi | GERBANG BUKTI | Tidak ada klaim langsung dipercaya — sumber dicek silang. |
| 2 | K | Kuasai | MILIK DIRI | Diulang, dipraktikkan, diajarkan ulang sampai melekat. |
| 3 | A | Amanah | TUNAIKAN TITIPAN | Kapasitas adalah titipan: dikerjakan utuh, dilaporkan jujur. |
| 4 | D | Dikuasai | TITIK BALIK | Ilmu yang kini memegangmu — standar memimpin keputusan harian. |
| 5 | P | Perduli | KOMPETENSI BERTUJUAN | Keahlian bertanya: siapa yang terbantu hari ini? |
| 6 | S | Sabar | DISIPLIN WAKTU | Menanam hari ini, percaya panen punya waktunya. |
| 7 | M | Mandekati | MENUJU PUSAT | Tiap lingkar keterampilan membawa mendekati tujuan besar. |
| 8 | L | Lepas | KUASA MENURUNKAN | Hasil diturunkan, kredit dibagikan, ilmu ditulangkan. |
| 9 | E | Eksistensi | WARNA DI DUNIA | Sistem tetap hidup dan bermanfaat meski kamu tak di ruangan. |

---

## 6. Kaidah Tata Kelola (Do & Don't)

**Do**
- Semua animasi berbasis gulir baru WAJIB memakai `useScroll` + `useTransform`
  dengan binding `style` MotionValue — jangan `animate={{}}` dengan timer.
- Jalankan `python3 scripts/audit_scroll_story.py` sebelum commit; riwayat
  `scripts/scroll-results.json` dibandingkan antar hari.
- Elemen dekoratif selalu `aria-hidden`; teks narasi selalu teks asli.

**Don't**
- Jangan menganimasikan properti layout di jalur gulir mana pun — bahkan
  "hanya sebentar".
- Jangan menaruh kelas Tailwind transform (`-translate-y-*`, `rotate-*`) pada
  elemen `motion.*` yang mengikat transform via style.
- Jangan menambah panggung ke-10 tanpa menaikkan anggaran trek di auditor;
  jangan menulis kopi narasi >200 karakter per panggung — panggung bukan paragraf.

---

## 7. Prosedur Eksekusi Ulang (hari-hari berikutnya)

1. Ubah koreografi hanya di `dna-scroll-story.tsx` — jendela, ramp, dan angka
   fizik terdokumentasi di bagian 2; perubahan anggaran trek wajib disinkronkan
   dengan batas auditor.
2. Jalankan `python3 scripts/audit_scroll_story.py` — wajib LULUS (nol temuan keras).
3. Jalankan `python3 scripts/audit_mikrointeraksi.py` — durasi/easing token tetap
   berlaku untuk seluruh transisi diskrit di komponen baru.
4. Perbarui tabel di dokumen ini bila parameter panggung berubah — dokumen dan
   kode adalah satu sumber kebenaran.
