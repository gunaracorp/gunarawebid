import { Skeleton } from "@/components/ui/skeleton";
import { PanggungMemuat, SkPanelDasbor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton dasbor /internal/analitik — panel statistik + rangka grafik. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat analitik…" className="py-16">
      <SkPanelDasbor />
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="space-y-4 rounded-2xl border border-border bg-card p-6">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        ))}
      </div>
    </PanggungMemuat>
  );
}
