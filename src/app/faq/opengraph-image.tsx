import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman FAQ (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "FAQ — Pertanyaan yang Sering Diajukan";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "FAQ",
      judul: "Pertanyaan yang Sering Diajukan",
      sub: "Jawaban tegas untuk pertanyaan yang berulang.",
    }),
    size
  );
}
