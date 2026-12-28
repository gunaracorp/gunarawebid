/**
 * UX TESTING ROUND 1 — Day 52 (penutup Fase 5 · UX & Pengujian).
 *
 * Kebenaran tentang kegunaan tidak bisa diimbau teori: prototipe harus
 * diserahkan ke manusia nyata. Berkas ini menyimpan SELURUH kit testing
 * sebagai satu sumber kebenaran: rencana rekrutmen 5 peserta, 5 skenario
 * tugas terkunci, temuan Round 1 berprioritas (walkthrough struktural oleh
 * pakar dalam — sesi manusia nyata menyusul dengan protokol yang sama),
 * kekuatan yang wajib dijaga, dan backlog fase berikutnya.
 *
 * Aturan penting:
 * - Setiap temuan WAJIB punya bukti nyata (berkas + kejadian) — tanpa bukti,
 *   temuan tidak boleh masuk daftar. Menemukan masalah tanpa bukti = opini.
 * - Prioritas TERTUTUP: P0 (menghalangi tugas inti), P1 (friksi nyata),
 *   P2 (peluang & polesan). Tidak ada kategori lain.
 * - Fungsi murni tanpa I/O — data kit adalah statis, dasbor hanya membaca.
 */

/** Tiga persona prospek yang diamanatkan ROADMAP Day 52. */
export const PERSONA_ROADMAP = ["Konsultan", "Pemilik usaha", "Pengelola organisasi"] as const;
export type PersonaRoadmap = (typeof PERSONA_ROADMAP)[number];

export type PrioritasUx = "P0" | "P1" | "P2";
export const PRIORITAS_UX: PrioritasUx[] = ["P0", "P1", "P2"];
export const MAKNA_PRIORITAS: Record<PrioritasUx, string> = {
  P0: "Menghalangi tugas inti — harus dibereskan sebelum rilis apa pun",
  P1: "Friksi nyata, masih ada jalan pintas — dijadwalkan ke fase berikutnya",
  P2: "Peluang & polesan — masuk backlog bila kapasitas menyisa",
};

export type JenisTemuan = "FRIKSI" | "KEBINGUNGAN" | "PELUANG";

/** ─────────────────────────────────────────────────────────────────────────
 *  1. PESERTA — rencana rekrutmen 5 orang sesuai persona prospek.
 *  ───────────────────────────────────────────────────────────────────────── */
export type PesertaUx = {
  id: string;
  nama: string;
  persona: PersonaRoadmap;
  latar: string;
  motivasi: string;
  ukuranSukses: string;
};

export const PESERTA_UX: PesertaUx[] = [
  {
    id: "P1",
    nama: "Rahman Hakim",
    persona: "Konsultan",
    latar: "Konsultan manajemen UMKM, 8 tahun praktik, klien 20+ usaha kecil",
    motivasi: "Mencari metodologi yang bisa dijual ulang ke klien, bukan sekadar template",
    ukuranSukses: "Paham tiga metodologi dalam satu kunjungan tanpa bertanya",
  },
  {
    id: "P2",
    nama: "Sari Wulandari",
    persona: "Pemilik usaha",
    latar: "Pemilik brand F&B dengan 2 cabang dan 14 karyawan, mengelola sendiri sistemnya",
    motivasi: "Ragu sistem apa yang 'wajib' dimiliki usaha sekelasnya — takut salah beli",
    ukuranSukses: "Menemukan posisi usahanya (tier UMEA) dan memahami langkah berikutnya",
  },
  {
    id: "P3",
    nama: "Andi Prasetyo",
    persona: "Pengelola organisasi",
    latar: "Sekretariat asosiasi profesi, 120 anggota, administrasi masih manual",
    motivasi: "Ingin ukuran objektif kematangan digital organisasi sebelum mengusulkan anggaran",
    ukuranSukses: "Menyelesaikan self-assessment dan membaca hasilnya tanpa bantuan",
  },
  {
    id: "P4",
    nama: "Dewi Anggraini",
    persona: "Konsultan",
    latar: "Konsultan transformasi digital, latar belakang QA, teliti pada detail kontrak",
    motivasi: "Menilai kesungguhan metodologi: apakah ada dasar arsitektur yang nyata",
    ukuranSukses: "Menemukan bukti metodologi (dokumen, alat, spesifikasi) tanpa googling",
  },
  {
    id: "P5",
    nama: "Bimo Adiwidjaja",
    persona: "Pemilik usaha",
    latar: "Pemilik workshop jasa produksi, sibuk di lapangan, waktu menjelajah < 5 menit",
    motivasi: "Hanya bertindak bila kebutuhan terlihat dalam hitungan menit",
    ukuranSukses: "Sampai ke kontak/booking dalam satu alur tanpa kembali ke menu",
  },
];

/** ─────────────────────────────────────────────────────────────────────────
 *  2. SKENARIO — 5 tugas terkunci, moderated think-aloud (30–45 menit/sesi).
 *  ───────────────────────────────────────────────────────────────────────── */
export type SkenarioUx = {
  id: string;
  nama: string;
  personaId: string;
  /** Kalimat tugas yang dibacakan PERSIS kepada peserta. */
  cerita: string;
  mulai: string;
  langkahKunci: string[];
  kriteriaSukses: string[];
  waktuTargetDetik: number;
  isyaratBahaya: string[];
};

export const SKENARIO_UX: SkenarioUx[] = [
  {
    id: "U-01",
    nama: "Pahami Gunara dalam 60 detik",
    personaId: "P5",
    cerita:
      "Anda baru mendengar nama Gunara dari kolega. Buka halaman ini dan cari tahu: ini apa, untuk siapa, dan apa untungnya bagi usaha Anda.",
    mulai: "/",
    langkahKunci: ["Membaca hero", "Menggulir ke penjelasan metodologi", "Menyimpulkan lisan"],
    kriteriaSukses: [
      "Menyebut minimal satu dari UMEA / G-DOS / UWA-7 dengan kalimat sendiri",
      "Menyebut untuk siapa situs ini (organisasi/usaha)",
      "Kesimpulan dalam ≤ 60 detik",
    ],
    waktuTargetDetik: 60,
    isyaratBahaya: [
      "Menyebut situs 'kantor/korporat besar' (salah paham audiens)",
      "Menanyakan 'Gunara itu perusahaan apa?' setelah 60 detik",
    ],
  },
  {
    id: "U-02",
    nama: "Temukan & jelaskan ulang metodologi",
    personaId: "P1",
    cerita:
      "Klien Anda bertanya metode apa yang Gunara pakai. Jelaskan metodologi yang Anda temukan seolah ke klien — langsung dari situs ini.",
    mulai: "/",
    langkahKunci: ["Menemukan rute metodologi", "Membaca tiga metodologi", "Menjelaskan ulang"],
    kriteriaSukses: [
      "Tiba di halaman metodologi tanpa membuka menu lebih dari dua kali",
      "Menyebut ketiga nama metodologi (UMEA, G-DOS, UWA-7)",
      "Menyebut UMEA = Hukum Minimum Usaha untuk kematangan organisasi",
    ],
    waktuTargetDetik: 180,
    isyaratBahaya: [
      "Mengira metodologi hanya marketing copy (tidak menemukan dokumen/alat)",
      "Berhenti di tengah tanpa menjelaskan ulang",
    ],
  },
  {
    id: "U-03",
    nama: "Selesaikan self-assessment sampai hasil",
    personaId: "P3",
    cerita:
      "Ukur kematangan digital organisasi Anda memakai alat di situs ini. Kerjakan sampai selesai dan bacakan hasilnya.",
    mulai: "/alat/asesmen",
    langkahKunci: ["Membaca instruksi", "Menjawab 12 pertanyaan × 4 dimensi", "Membaca hasil tier"],
    kriteriaSukses: [
      "Semua jawaban terisi sampai hasil muncul",
      "Menyebut tier rekomendasi dan pack G-DOS yang muncul",
      "Menyebut langkah berikutnya yang ditawarkan hasil (kalkulator / kontak)",
    ],
    waktuTargetDetik: 420,
    isyaratBahaya: [
      "Menjawab asal cepat tanpa membaca pertanyaan (pertonjakan friksi soal)",
      "Bingung 'hasilnya disimpan di mana?'",
    ],
  },
  {
    id: "U-04",
    nama: "Hitung tier UMEA & bawa hasilnya keluar",
    personaId: "P2",
    cerita:
      "Hitung posisi usaha Anda memakai kalkulator di situs ini, lalu bawa hasilnya ke meja rapat — buat catatan atau kirim ke rekan Anda.",
    mulai: "/alat/umea",
    langkahKunci: ["Mengisi angka tim & pendapatan", "Membaca tier & pack", "Membawa hasil keluar"],
    kriteriaSukses: [
      "Tier UMEA dan pack muncul sesuai angka yang diketik",
      "Mampu menyalin/membawa ringkasan hasil keluar dari halaman",
    ],
    waktuTargetDetik: 180,
    isyaratBahaya: [
      "Mencari tombol salin/unduh dan tidak menemukannya (temuan T1)",
      "Memfoto layar sebagai satu-satunya cara membawa hasil",
    ],
  },
  {
    id: "U-05",
    nama: "Hubungi tanpa lewat menu",
    personaId: "P4",
    cerita:
      "Anda memutuskan ingin berbicara dengan Gunara. Mulai dari artikel blog ini — jangan pakai menu — dan temukan cara menghubungi mereka.",
    mulai: "/blog",
    langkahKunci: ["Mencari pintu kontak", "Membuka form kontak", "Membaca kanal & ekspektasi"],
    kriteriaSukses: [
      "Tiba di halaman kontak dari blog tanpa membuka menu utama",
      "Menyebut minimal dua kanal resmi",
      "Menyebut kapan pesannya diharapkan dijawab",
    ],
    waktuTargetDetik: 120,
    isyaratBahaya: [
      "Berhenti di footer dan bertanya 'mana yang resmi?' (temuan T2)",
      "Menyatakan tidak tahu berapa lama balasan datang",
    ],
  },
];

/** ─────────────────────────────────────────────────────────────────────────
 *  3. TEMUAN ROUND 1 — walkthrough struktural oleh pakar dalam (E37/E38),
 *     setiap temuan membawa BUKTI nyata di kode. Sesi manusia nyata
 *     menyusul dengan protokol docs/brand/ux-testing.md §5–§7.
 *  ───────────────────────────────────────────────────────────────────────── */
export type TemuanUx = {
  id: string;
  skenarioId: string;
  jenis: JenisTemuan;
  prioritas: PrioritasUx;
  judul: string;
  bukti: string;
  dampak: string;
  rekomendasi: string;
  sasaran: string;
};

export const TEMUAN_UX: TemuanUx[] = [
  {
    id: "T1",
    skenarioId: "U-04",
    jenis: "FRIKSI",
    prioritas: "P1",
    judul: "Kalkulator UMEA tidak punya cara membawa hasil keluar",
    bukti:
      "umea-kalkulator.tsx: hasil (tier, pack, HMU, sisa kapasitas) hanya dirender ke layar — pencarian 'salin/unduh/cetak' bernilai nol; satu-satunya cara peserta membawa hasil adalah memfoto layar.",
    dampak:
      "Hasil alat mati di peramban: tidak bisa dibawa ke meja rapat, tidak bisa dikirim ke rekan — momen konversi terpanas hilang begitu tab ditutup.",
    rekomendasi:
      "Tombol Salin Ringkasan hasil (pola use-salin-optimis Day 47 + pengumuman role=status sr-only pola Day 50) dan ringkasan siap-tempel format teks.",
    sasaran: "Fase 6 · Mesin Konversi (Day 53–62)",
  },
  {
    id: "T2",
    skenarioId: "U-05",
    jenis: "FRIKSI",
    prioritas: "P1",
    judul: "Form kontak tidak memberi ekspektasi waktu jawaban",
    bukti:
      "contact-form.tsx baris sukses: 'Pesan Anda masuk ke pusat kendali dan akan dijawab dari jalur yang tepat' — tanpa garis waktu; tidak ada SLA di seluruh halaman kontak.",
    dampak:
      "Pengirim tidak tahu kapan balasan datang; yang butuh cepat memilih diam atau kabur — kebingungan tepat di titik konversi tertinggi.",
    rekomendasi:
      "Janji waktu jawaban eksplisit (mis. 'dijawab ≤ 1 hari kerja') di bawah form dan di pesan sukses, plus penanda kanal untuk kebutuhan mendesak.",
    sasaran: "Fase 6 · Mesin Konversi (Day 53–62)",
  },
  {
    id: "T3",
    skenarioId: "U-02",
    jenis: "PELUANG",
    prioritas: "P2",
    judul: "Halaman metodologi tidak menautkan alat interaktif",
    bukti:
      "metodologi/page.tsx dan methodology.tsx: tidak ada satu pun href ke /alat/* — pembaca yang baru paham teori tidak diarahkan mencoba kalkulator UMEA atau asesmen.",
    dampak:
      "Funnel teori → praktik putus: pengunjung paling hangat (baru memahami metodologi) dilepas tanpa ajakan mengukur organisasinya.",
    rekomendasi:
      "CTA 'Ukur organisasi Anda sekarang' di akhir seksi UMEA (rute /alat/asesmen dan /alat/umea) dengan kontrak sentuh 44px.",
    sasaran: "Fase 6 · Mesin Konversi (Day 53–62)",
  },
  {
    id: "T4",
    skenarioId: "U-01",
    jenis: "KEBINGUNGAN",
    prioritas: "P2",
    judul: "Hero belum menyebut untuk siapa situs ini",
    bukti:
      "hero.tsx: h1 'Arsitek Sistem Peradaban Digital' + sub menjelaskan produk (UMEA, G-DOS, UWA-7, Gunara OS) — tidak ada satu kalimat yang menyebut audiens (pemilik usaha / konsultan / pengelola organisasi) atau manfaat langsung.",
    dampak:
      "Pengunjung baru harus menyimpulkan sendiri relevansinya; peserta persona pemilik usaha berisiko menyebut situs 'kantor besar' dan pergi.",
    rekomendasi:
      "Satu kalimat audiens pada sub-copy hero ('untuk pemilik usaha, konsultan, dan pengelola organisasi yang …') tanpa mengubah identitas headline.",
    sasaran: "Fase 6 · Mesin Konversi (Day 53–62)",
  },
];

/** ─────────────────────────────────────────────────────────────────────────
 *  4. KEKUATAN — sudah benar, WAJIB dijaga setiap iterasi berikutnya.
 *  ───────────────────────────────────────────────────────────────────────── */
export const KEKUATAN_UX: { judul: string; bukti: string }[] = [
  {
    judul: "Hasil asesmen langsung menawarkan langkah berikutnya",
    bukti: "asesmen.tsx: hasil memuat tautan ke /alat/umea (kalkulator) dan /kontak — alur tidak buntu.",
  },
  {
    judul: "Pintu kontak hadir di jalur utama",
    bukti: "ContactCta dipasang di beranda, ekosistem, metodologi, dan kontak — kontak selalu berjarak satu gulir.",
  },
  {
    judul: "Kontrak sentuh 44px hidup di semua CTA",
    bukti: "Kontrak Day 48–50 (min-h-11/12/14, gn-tap, gn-touch) terjaga di kartu pintu cepat, form, dan tautan footer.",
  },
  {
    judul: "Form kontak lengkap label + umpan balik sukses",
    bukti: "contact-form.tsx: label eksplisit per kolom, state sukses optimis Day 47, validasi required.",
  },
];

/** ─────────────────────────────────────────────────────────────────────────
 *  5. BACKLOG FASE 6 — temuan berprioritas dipetakan ke fase berikutnya.
 *  ───────────────────────────────────────────────────────────────────────── */
export type ButirBacklog = {
  id: string;
  sumberTemuan: string;
  prioritas: PrioritasUx;
  judul: string;
  sasaran: string;
  status: "BACKLOG" | "TERJADWAL";
};

export const BACKLOG_FASE_6: ButirBacklog[] = [
  {
    id: "B-01",
    sumberTemuan: "T1",
    prioritas: "P1",
    judul: "Salin ringkasan kalkulator UMEA (teks siap-tempel + pengumuman sr-only)",
    sasaran: "Fase 6 · Mesin Konversi",
    status: "BACKLOG",
  },
  {
    id: "B-02",
    sumberTemuan: "T2",
    prioritas: "P1",
    judul: "SLA waktu jawaban form kontak + penanda kanal mendesak",
    sasaran: "Fase 6 · Mesin Konversi",
    status: "BACKLOG",
  },
  {
    id: "B-03",
    sumberTemuan: "T3",
    prioritas: "P2",
    judul: "CTA alat interaktif di akhir seksi metodologi (funnel teori → praktik)",
    sasaran: "Fase 6 · Mesin Konversi",
    status: "BACKLOG",
  },
  {
    id: "B-04",
    sumberTemuan: "T4",
    prioritas: "P2",
    judul: "Kalimat audiens pada sub-copy hero (untuk siapa & untung apa)",
    sasaran: "Fase 6 · Mesin Konversi",
    status: "BACKLOG",
  },
  {
    id: "B-05",
    sumberTemuan: "PROTOKOL",
    prioritas: "P1",
    judul: "Eksekusi sesi manusia nyata 5 peserta (protokol §5–§7) → laporan Round 1 penuh",
    sasaran: "Fase 6 · bersamaan Day 53+",
    status: "TERJADWAL",
  },
];

/** ─────────────────────────────────────────────────────────────────────────
 *  6. RINGKASAN — hitungan murni untuk dasbor panel.
 *  ───────────────────────────────────────────────────────────────────────── */
export type RingkasanUx = {
  jumlahPeserta: number;
  jumlahSkenario: number;
  waktuTotalTargetDetik: number;
  perPrioritas: { prioritas: PrioritasUx; hitung: number }[];
  totalTemuan: number;
  totalBacklog: number;
};

export function ringkasanUx(): RingkasanUx {
  const perPrioritas = PRIORITAS_UX.map((p) => ({
    prioritas: p,
    hitung: TEMUAN_UX.filter((t) => t.prioritas === p).length,
  }));

  return {
    jumlahPeserta: PESERTA_UX.length,
    jumlahSkenario: SKENARIO_UX.length,
    waktuTotalTargetDetik: SKENARIO_UX.reduce((a, s) => a + s.waktuTargetDetik, 0),
    perPrioritas,
    totalTemuan: TEMUAN_UX.length,
    totalBacklog: BACKLOG_FASE_6.length,
  };
}

/** Nama peserta pemilik sebuah skenario — untuk pelabelan dasbor. */
export function pesertaDariSkenario(skenario: SkenarioUx): PesertaUx | undefined {
  return PESERTA_UX.find((p) => p.id === skenario.personaId);
}

/** Temuan milik satu skenario — untuk pelabelan per kartu skenario. */
export function temuanDariSkenario(skenarioId: string): TemuanUx[] {
  return TEMUAN_UX.filter((t) => t.skenarioId === skenarioId);
}
