import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton /alat/umea — kalkulator tier: dua panel angka + tangga tier. */
export default function Loading() {
  return (
    <PanggungMemuat label="Menyiapkan kalkulator UMEA…">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-3">
          <Skeleton className="h-3 w-44 rounded-full" />
          <Skeleton className="h-9 w-2/3" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="space-y-4 rounded-2xl border border-border bg-card p-6">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-3 w-24 rounded-full" />
            </div>
          ))}
        </div>
        <div className="grid gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </PanggungMemuat>
  );
}
