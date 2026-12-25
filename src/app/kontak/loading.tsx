import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /kontak — rangka form kontak dua kolom + panel info. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat halaman kontak…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 rounded-2xl border border-border bg-card p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-20" />
          </div>
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-36 w-full rounded-lg" />
          <Skeleton className="h-12 w-44 rounded-full" />
        </div>
        <div className="space-y-4 rounded-2xl border border-border bg-card p-8">
          <Skeleton className="h-5 w-40" />
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-lg" />
          ))}
        </div>
      </div>
    </PanggungMemuat>
  );
}
