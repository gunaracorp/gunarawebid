import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /faq — barisan akordeon pertanyaan. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat pertanyaan…" className="max-w-4xl">
      <SkJudulHalaman />
      <div className="mt-12 space-y-3">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card px-6 py-4">
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    </PanggungMemuat>
  );
}
