import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman metodologi (Day 14). */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Metodologi — UMEA, G-DOS, UWA-7";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "METODOLOGI",
      judul: "Tiga Doktrin, Satu Fondasi",
      sub: "UMEA — tangga organisasi · G-DOS — paket peluncuran · UWA-7 — tujuh lapisan web.",
    }),
    size
  );
}
