import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton /alat/uwa7 — explorer: sidebar 7 lapisan + panel detail. */
export default function Loading() {
  return (
    <PanggungMemuat label="Menyiapkan UWA-7 Explorer…">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="space-y-3">
          <Skeleton className="h-3 w-40 rounded-full" />
          <Skeleton className="h-9 w-1/2" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="space-y-2.5">
            {Array.from({ length: 7 }, (_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
          <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <div className="space-y-2.5 pt-3">
              {Array.from({ length: 3 }, (_, i) => (
                <Skeleton key={i} className="h-4 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </PanggungMemuat>
  );
}
