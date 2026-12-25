import type { MetadataRoute } from "next";

/**
 * MANIFEST PWA — situs bisa dipasang ke homescreen (Day 16).
 * Warna navy + ikon maskable dari paket Day 15; identity satu domain.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gugun Gunara — gunara.web.id",
    short_name: "Gunara",
    description:
      "Pusat kendali ekosistem digital Gugun Gunara: Gunara OS, UMEA, G-DOS, UWA-7. Satu otak, banyak organ.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    lang: "id",
    dir: "ltr",
    theme_color: "#060d1f",
    background_color: "#060d1f",
    categories: ["business", "productivity", "education"],
    icons: [
      { src: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Metodologi",
        short_name: "Metodologi",
        url: "/metodologi",
        description: "UMEA, G-DOS, dan UWA-7 dalam satu halaman.",
      },
      {
        name: "Jurnal",
        short_name: "Jurnal",
        url: "/blog",
        description: "Catatan arsitektur & kepemimpinan.",
      },
      {
        name: "Kalkulator UMEA",
        short_name: "Kalkulator",
        url: "/alat/umea",
        description: "Hitung tier UMEA untuk organisasi Anda.",
      },
    ],
  };
}
