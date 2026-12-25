import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman kontak (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Kontak — Kanal Resmi Gunara";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "KONTAK",
      judul: "Masuk Lewat Kanal yang Tepat",
      sub: "Satu pintu resmi — tanpa perantara, tanpa ketersebaran.",
    }),
    size
  );
}
