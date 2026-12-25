import { ImageResponse } from "next/og";
import { TemplatOg } from "@/lib/og-template";

/** OG statis halaman jurnal/blog (Day 14) — artikel CMS punya generator dinamis sendiri. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jurnal — Catatan Arsitektur & Kepemimpinan";

export default function Og() {
  return new ImageResponse(
    TemplatOg({
      kicker: "JURNAL",
      judul: "Catatan Arsitektur & Kepemimpinan",
      sub: "Doktrin yang dipraktikkan, ditulis ulang setiap hari kerja.",
    }),
    size
  );
}
