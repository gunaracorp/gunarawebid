import { PanggungMemuat, SkJudulHalaman, SkBarisDaftar } from "@/components/gunara/loading/skeleton-blok";

/** Skeleton rute /alat — daftar alat interaktif berupa baris daftar. */
export default function Loading() {
  return (
    <PanggungMemuat label="Memuat alat…">
      <SkJudulHalaman />
      <div className="mt-14 grid gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <SkBarisDaftar key={i} />
        ))}
      </div>
    </PanggungMemuat>
  );
}
