import { PanggungMemuat, SkRangkaEditor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton editor CMS (tulis baru & ubah artikel) — kolom sisi + kanvas. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat editor…" className="py-16">
      <SkRangkaEditor />
    </PanggungMemuat>
  );
}
