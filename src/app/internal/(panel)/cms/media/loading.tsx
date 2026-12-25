import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton /internal/cms/media — pustaka aset berupa grid kartu gambar. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat pustaka media…" className="py-16">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-36 rounded-full" />
          <Skeleton className="h-8 w-56" />
        </div>
        <Skeleton className="h-10 w-32 rounded-full" />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
