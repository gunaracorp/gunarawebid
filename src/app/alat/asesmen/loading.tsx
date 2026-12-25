import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton /alat/asesmen — kartu pertanyaan + bar progres + skala jawaban. */
export default function Loading() {
  return (
    <PanggungMemuat label="Menyiapkan asesmen…">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3">
          <Skeleton className="h-3 w-48 rounded-full" />
          <Skeleton className="h-9 w-2/3" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
        <div className="space-y-5 rounded-2xl border border-border bg-card p-8">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-6 w-3/4" />
          <div className="grid gap-2.5 sm:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className="h-12 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    </PanggungMemuat>
  );
}
