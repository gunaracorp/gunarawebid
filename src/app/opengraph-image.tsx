import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis beranda — digambar sekali saat build (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Gugun Gunara — Arsitek Sistem Peradaban Digital";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "PERSONAL COMMAND CENTER",
      judul: "Gugun Gunara — Arsitek Sistem Peradaban Digital",
      sub: "Gunara OS · UMEA · G-DOS · UWA-7 — satu otak, banyak organ.",
    }),
    size
  );
}
