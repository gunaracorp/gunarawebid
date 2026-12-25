import { PanggungMemuat, SkJudulHalaman, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /blog — grid jurnal 9 kartu (rute force-dynamic). */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat jurnal…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
