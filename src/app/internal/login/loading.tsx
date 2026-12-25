import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /internal/login — terminal autentikasi G-DOS. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat gerbang autentikasi…" className="max-w-md py-32">
      <div className="space-y-5 rounded-2xl border border-border bg-card p-8">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-24 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-full" />
      </div>
    </PanggungMemuat>
  );
}
