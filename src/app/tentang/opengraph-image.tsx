import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman tentang (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tentang Gugun Gunara";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "TENTANG",
      judul: "Gugun Gunara",
      sub: "Arsitek di balik Gunara OS · Sekretaris Jenderal MUHDIN Indonesia.",
    }),
    size
  );
}
