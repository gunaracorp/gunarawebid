import { PanggungMemuat, SkPanelDasbor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton dasbor UX testing — rangka dasbor generik panel internal. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat dasbor UX testing…" className="py-16">
      <SkPanelDasbor />
    </PanggungMemuat>
  );
}
