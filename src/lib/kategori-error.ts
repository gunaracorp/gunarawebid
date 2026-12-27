/**
 * KATEGORI ERROR — otak klasifikasi pengganti Sentry internal (Day 49).
 *
 * Filosofi repo (Day 08): tanpa layanan pihak ketiga, tanpa kunci API,
 * tanpa biaya. Day 49 menambah lapisan yang diminta roadmap: error tidak
 * hanya tercatat, tetapi TERKATEGORI — sehingga tim tahu ruang perbaikan
 * mana yang dibayar duluan.
 *
 * Kategori tertutup: enam pintu, tidak ada kategori liar. Pemetaan dilakukan
 * dari pola pesan/stack (fungsi kategoriDariPesan) — dipakai di tiga tempat:
 *  1. error.tsx / global-error.tsx saat melaporkan ke event "gn:error"
 *     (format pesan: "[error-boundary] [KATEGORI] pesan asli").
 *  2. Dasbor observabilitas: chip kategori per sidang + distribusi 30 hari.
 *  3. Dokumentasi docs/brand/error-states.md (daftar di sini = sumber utama).
 */

/** Kategori tertutup — enam pintu keluar kegagalan. */
export const KATEGORI_ERROR = [
  "RENDER",      // komponen melempar saat render (TypeError, undefined is not a function)
  "JARINGAN",    // fetch gagal, koneksi putus, timeout
  "HIDRASI",     // HTML server ≠ pohon klien (hydration mismatch)
  "SUMBERDAYA",  // chunk/aset gagal dimuat (ChunkLoadError, 404 aset, dynamic import)
  "AUTENTIKASI", // sesi kedaluwarsa, 401/403, akses ditolak
  "LAINNYA",     // tak cocok pola mana pun — diperiksa manual
] as const;

export type KategoriError = (typeof KATEGORI_ERROR)[number];

/** Label manusiawi per kategori — dipakai UI dasbor & pesan error. */
export const LABEL_KATEGORI: Record<KategoriError, string> = {
  RENDER: "Kesalahan Render",
  JARINGAN: "Koneksi Terputus",
  HIDRASI: "Hidrasi Gagal",
  SUMBERDAYA: "Aset Tidak Termuat",
  AUTENTIKASI: "Akses Ditolak",
  LAINNYA: "Lainnya",
};

/**
 * Pesan manusiawi per kategori — doktrin "kegagalan punya tata bahasa":
 * pengguna bukan insinyur; katakan apa yang terjadi dan apa yang bisa ia lakukan.
 */
export const PESAN_MANUSIAWI: Record<KategoriError, string> = {
  RENDER:
    "Bagian halaman gagal disusun. Tim sistem sudah menerima laporannya otomatis — coba muat ulang; bila berulang, jalur dukungan di bawah siap membantu.",
  JARINGAN:
    "Koneksi ke sistem terputus di tengah jalan. Periksa jaringan Anda lalu muat ulang — biasanya cukup satu kali, dan data yang sudah tersimpan tetap aman.",
  HIDRASI:
    "Halaman sempat tampil lalu perlu disusun ulang oleh peramban. Sistem sudah mendeteksinya — muat ulang biasanya menuntaskan.",
  SUMBERDAYA:
    "Sebagian berkas halaman tidak sempat diunduh — sering karena jaringan lambat atau versi situs berganti. Muat ulang untuk mengunduh versi terbaru.",
  AUTENTIKASI:
    "Sesi masuk Anda kemungkinan berakhir. Silakan masuk kembali; bila Anda merasa ini keliru, jalur dukungan siap memeriksa.",
  LAINNYA:
    "Terjadi kesalahan yang belum dikenal polanya. Laporan otomatis sudah diterima tim sistem — muat ulang dulu, atau hubungi dukungan bila berulang.",
};

/** Pola kategori — diuji berurutan, pertama yang menang. Pesan & stack
 *  diperiksa huruf kecil. Pola diurutkan dari yang paling spesifik. */
const POLA_KATEGORI: [KategoriError, RegExp][] = [
  ["HIDRASI", /\bhydrat|hydration|did not match|server rendered mismatch/],
  ["SUMBERDAYA", /chunk|dynamic import|import\(\)|asset|manifest|preload|font.*(load|fetch)|Loading initial props/],
  ["AUTENTIKASI", /\b401\b|\b403\b|unauthorized|forbidden|unauthenticated|sesi (berakhir|kedaluwarsa)|auth.*gagal/i],
  ["JARINGAN", /network|fetch failed|failed to fetch|net::|econnrefused|etimedout|timeout|socket|offline|dns/],
  ["RENDER", /typeerror|referenceerror|is not a function|is not defined|cannot read propert|undefined is not|cannot convert|null is not an object|minimum reproducible|render.*(error|gagal)/],
];

/** Klasifikasi pesan (opsional stack) → kategori tertutup. Selalu beri
 *  jawaban: LAINNYA sebagai jaring pengaman. Fungsi murni, aman server & klien. */
export function kategoriDariPesan(pesan: string, stack?: string | null): KategoriError {
  const gabungan = `${pesan ?? ""}\n${stack ?? ""}`.toLowerCase();
  for (const [kategori, pola] of POLA_KATEGORI) {
    if (pola.test(gabungan)) return kategori;
  }
  return "LAINNYA";
}

/** Format pesan laporan dari boundary — pola tetap yang dikenali dasbor:
 *  "[error-boundary] [KATEGORI] pesan asli". */
export function formatPesanBoundary(pesan: string, kategori: KategoriError): string {
  return `[error-boundary] [${kategori}] ${pesan || "Render gagal"}`;
}
