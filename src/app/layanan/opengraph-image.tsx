import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman layanan (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Layanan Konsultansi & Pendampingan";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "LAYANAN",
      judul: "Konsultansi & Pendampingan Strategi",
      sub: "Asesmen kematangan, implementasi G-DOS, arsitektur web UWA-7.",
    }),
    size
  );
}
