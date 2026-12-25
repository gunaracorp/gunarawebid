import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute dokumen legal — dokumen baku satu kolom. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat dokumen…" className="max-w-3xl">
      <SkJudulHalaman />
      <div className="mt-12 space-y-3">
        {Array.from({ length: 10 }, (_, i) => (
          <Skeleton key={i} className={`h-4 ${i % 4 === 3 ? "w-8/12" : "w-full"}`} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
