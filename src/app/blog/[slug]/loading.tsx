import { PanggungMemuat, SkRangkaArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /blog/[slug] — rangka halaman artikel (force-dynamic). */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat artikel…" className="py-28">
      <SkRangkaArtikel />
    </PanggungMemuat>
  );
}
