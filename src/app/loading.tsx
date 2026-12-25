import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton beranda — panel komando + strip statistik. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat beranda…" className="py-32">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <Skeleton className="h-3 w-56 rounded-full" />
          <Skeleton className="h-12 w-3/4 sm:h-14" />
          <Skeleton className="h-12 w-1/2 sm:h-14" />
          <div className="space-y-2.5 pt-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-9/12" />
          </div>
          <div className="flex gap-1.5 pt-4">
            {Array.from({ length: 9 }, (_, i) => (
              <Skeleton key={i} className="h-8 w-8 rounded-md" />
            ))}
          </div>
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-12 w-44 rounded-full" />
            <Skeleton className="h-12 w-40 rounded-full" />
          </div>
        </div>
        <div className="space-y-3 rounded-2xl border border-border bg-card p-6">
          <Skeleton className="h-4 w-48" />
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
