import { PanggungMemuat, SkPanelDasbor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton panel internal — rangka dasbor generik. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat dasbor…" className="py-16">
      <SkPanelDasbor />
    </PanggungMemuat>
  );
}
