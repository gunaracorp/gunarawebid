import { PanggungMemuat, SkRangkaEditor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton editor tulis-baru CMS — sama dengan rangka editor ubah. */
export default function Loading() {
  return (
    <PanggungMemuat label="Menyiapkan editor…" className="py-16">
      <SkRangkaEditor />
    </PanggungMemuat>
  );
}
