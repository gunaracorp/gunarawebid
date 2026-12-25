import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman, SkBarisDaftar, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /layanan — kartu layanan + baris alur kerja sama. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat layanan…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
      <div className="mt-12 grid gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <SkBarisDaftar key={i} />
        ))}
      </div>
      <Skeleton className="mt-12 h-56 w-full rounded-2xl" />
    </PanggungMemuat>
  );
}
