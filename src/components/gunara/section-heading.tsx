import { Reveal } from "@/components/gunara/reveal";
import { cn } from "@/lib/utils";

/** Pola heading seksi yang konsisten: kicker mono + judul Sora + deskripsi.
 *  Day 50: prop `level` — heading PERTAMA halaman wajib h1 (dilarang halaman
 *  tanpa h1 atau dengan h1 di tengah dokumen); seksi lanjutan tetap h2. */
export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  id,
  level = "h2",
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  id?: string;
  level?: "h1" | "h2";
}) {
  const Judul = level;
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      <p className="kicker">{kicker}</p>
      <Judul id={id} className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
        {title}
      </Judul>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
