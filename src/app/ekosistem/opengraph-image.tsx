import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman ekosistem (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ekosistem Digital Gunara";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "EKOSISTEM",
      judul: "Satu Otak, Banyak Organ",
      sub: "11 aset domain — setiap domain satu fungsi, tanpa duplikasi.",
    }),
    size
  );
}
