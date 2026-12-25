import { PanggungMemuat, SkPanelDasbor } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton dasbor /internal/cms — tabel daftar artikel konten. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat CMS…" className="py-16">
      <SkPanelDasbor />
    </PanggungMemuat>
  );
}
