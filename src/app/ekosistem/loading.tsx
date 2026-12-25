import { PanggungMemuat, SkJudulHalaman, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /ekosistem — grid kartu aset domain. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat ekosistem…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
