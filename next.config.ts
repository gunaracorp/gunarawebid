import type { NextConfig } from "next";

/**
 * Konfigurasi produksi Gunara (Day 07 — Anggaran Performa):
 * - output standalone untuk deploy serverless yang ramping
 * - gambar modern AVIF/WebP otomatis (lebih kecil 30-50% dari JPEG)
 * - poweredByHeader dimatikan — satu header identitas kurang bagi pemindai
 */
const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
