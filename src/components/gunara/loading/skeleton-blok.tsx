import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/**
 * Blok skeleton bermerek Gunara (Day 47 · Skeleton & Loading States).
 *
 * Prinsip: skeleton bukan dekorasi acak — ia menebak struktur halaman yang
 * sedang datang, sehingga tata letak tidak melompat saat konten tiba (CLS
 * rendah). Setiap balok memakai primitif ui/skeleton (sapuan cahaya
 * GPU-only, statis di reduced-motion).
 *
 * Kontrak aksesibilitas: semua balok `aria-hidden`; panggung pembungkus
 * (`PanggungMemuat`) yang memikul role="status" + teks sr-only.
 *
 * Spesifikasi: docs/brand/loading.md
 */

/** Panggung pembungkus semua loading.tsx — status aksesibel + wadah rapi. */
export function PanggungMemuat({
  label = "Memuat halaman…",
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn("mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8", className)}
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden className="animate-none">
        {children}
      </div>
    </div>
  );
}

/** Satu balok garis — tinggi & lebar mengikuti konteks pemakai. */
export function SkBaris({ className }: { className?: string }) {
  return <Skeleton className={cn("h-4 w-full", className)} />;
}

/** Kepala halaman publik: kicker + judul dua baris + deskripsi dua baris. */
export function SkJudulHalaman() {
  return (
    <div className="max-w-3xl">
      <Skeleton className="h-3 w-40 rounded-full" />
      <Skeleton className="mt-5 h-9 w-3/4 sm:h-11" />
      <Skeleton className="mt-3 h-9 w-1/2 sm:h-11" />
      <div className="mt-6 space-y-2.5">
        <SkBaris className="max-w-2xl" />
        <SkBaris className="max-w-xl" />
      </div>
    </div>
  );
}

/** Kartu artikel jurnal — sampul + judul + cuplikan + baris meta. */
export function SkKartuArtikel() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <Skeleton className="aspect-[16/9] w-full rounded-none" />
      <div className="flex-1 space-y-3 p-6">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
        <div className="space-y-2 pt-1">
          <SkBaris />
          <SkBaris className="w-4/5" />
        </div>
        <Skeleton className="mt-2 h-3 w-32 rounded-full" />
      </div>
    </div>
  );
}

/** Rangka halaman artikel: breadcrumb + judul + meta + sampul + paragraf. */
export function SkRangkaArtikel() {
  return (
    <div className="mx-auto max-w-3xl">
      <Skeleton className="h-3 w-24 rounded-full" />
      <Skeleton className="mt-6 h-10 w-11/12 sm:h-12" />
      <Skeleton className="mt-3 h-10 w-2/3 sm:h-12" />
      <div className="mt-5 flex gap-3">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="flex-1 space-y-2 py-1">
          <SkBaris className="w-40" />
          <SkBaris className="w-52" />
        </div>
      </div>
      <Skeleton className="mt-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="mt-8 space-y-3">
        {[
          "w-full",
          "w-11/12",
          "w-full",
          "w-10/12",
        ].map((w, i) => (
          <SkBaris key={i} className={w} />
        ))}
        <div className="pt-3" />
        <SkBaris className="w-full" />
        <SkBaris className="w-9/12" />
      </div>
    </div>
  );
}

/** Baris tabel/list — untuk daftar alat, prinsip, entri buletin. */
export function SkBarisDaftar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4",
        className,
      )}
    >
      <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <SkBaris className="w-2/3" />
      </div>
      <Skeleton className="h-3 w-16 rounded-full" />
    </div>
  );
}

/** Panel dasbor internal: kepala + 4 kartu statistik + tabel entri. */
export function SkPanelDasbor() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-36 rounded-full" />
          <Skeleton className="h-8 w-64" />
        </div>
        <Skeleton className="h-11 w-32 rounded-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border bg-card p-6">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="h-8 w-20" />
            <SkBaris className="w-3/4" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <SkBarisDaftar key={i} />
        ))}
      </div>
    </div>
  );
}

/** Rangka editor CMS: kolom samping + bilah judul + area tulis. */
export function SkRangkaEditor() {
  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
        <Skeleton className="h-4 w-28" />
        {[0, 1, 2, 3].map((i) => (
          <SkBarisDaftar key={i} className="py-3" />
        ))}
      </div>
      <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-1/2" />
        <div className="space-y-3 pt-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <SkBaris key={i} className={i % 3 === 2 ? "w-11/12" : "w-full"} />
          ))}
        </div>
      </div>
    </div>
  );
}
