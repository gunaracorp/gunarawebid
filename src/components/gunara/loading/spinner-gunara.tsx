/**
 * SpinnerGunara — cincin proses bermerek (Day 47 · Skeleton & Loading States).
 *
 * Doktrin: proses ≤ 300ms tidak boleh menampilkan spinner (teks tombol yang
 * berubah cukup); spinner hanya untuk proses yang tahu dirinya lebih lama —
 * kirim form, unggah media, simpan draft. Rotasi = transform (GPU-only) via
 * keyframe `gn-putar`; di `prefers-reduced-motion` rotasi berhenti dan cincin
 * tetap tampil sebagai tanda statis + label teks tetap terbaca.
 *
 * Spesifikasi: docs/brand/loading.md
 */

const UKURAN = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-9 w-9",
} as const;

export function SpinnerGunara({
  ukuran = "sm",
  label,
  className = "",
}: {
  ukuran?: keyof typeof UKURAN;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role={label ? "status" : undefined}
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className={`spinner-gunara ${UKURAN[ukuran]}`}
      >
        {/* Cincin dasar redup — memberi kontur permanen saat rotasi berhenti */}
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        {/* Busur amber — bagian yang berputar */}
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="var(--gn-amber-500)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="17 39.6"
        />
      </svg>
      {label ? (
        <span className="sr-only">{label}</span>
      ) : null}
    </span>
  );
}
