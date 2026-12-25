import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman, SkBarisDaftar, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /metodologi — tab metodologi + tangga tier UMEA. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat metodologi…">
      <SkJudulHalaman />
      <div className="mt-10 flex gap-2">
        <Skeleton className="h-10 w-28 rounded-full" />
        <Skeleton className="h-10 w-24 rounded-full" />
        <Skeleton className="h-10 w-32 rounded-full" />
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
      <div className="mt-12 grid gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <SkBarisDaftar key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
