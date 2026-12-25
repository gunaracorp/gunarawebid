import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkJudulHalaman, SkBarisDaftar } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /buletin — landing langganan + arsip edisi (force-dynamic). */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat buletin…">
      <SkJudulHalaman />
      <div className="mt-12 flex max-w-xl gap-2">
        <Skeleton className="h-12 flex-1 rounded-lg" />
        <Skeleton className="h-12 w-32 rounded-lg" />
      </div>
      <div className="mt-14 space-y-4">
        <Skeleton className="h-5 w-48" />
        {Array.from({ length: 5 }, (_, i) => (
          <SkBarisDaftar key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
