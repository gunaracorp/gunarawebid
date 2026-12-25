import { PanggungMemuat, SkJudulHalaman, SkKartuArtikel } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /tentang — kartu peran arsitek + panel DNA. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat profil arsitek…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <SkKartuArtikel key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
