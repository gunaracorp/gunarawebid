import { NextResponse, type NextRequest } from "next/server";
import {
  expectedSessionToken,
  INTERNAL_COOKIE,
  timingSafeEqual,
} from "@/lib/internal-auth";

/**
 * MIDDLEWARE GUNARA — dua tugas dalam satu gerbang (Day 06):
 *
 * 1. PAGAR KEAMANAN GLOBAL — setiap respons keluar gerbang membawa header
 *    keamanan standar internasional (HSTS, CSP, XFO, Referrer-Policy,
 *    Permissions-Policy) sehingga lapisan pertama pertahanan aktif tanpa
 *    bergantung pada konfigurasi host (Vercel/Cloudflare).
 *
 *    Keputusan CSP: situs ini memuat 100% skrip sendiri (next/font self-hosted,
 *    tanpa tag pihak ketiga). Nonce per-request memaksa seluruh halaman menjadi
 *    dynamic render dan mematikan prerender statis — jadi kebijakan dipilih
 *    `script-src 'self' 'unsafe-inline'` yang tetap memblokir seluruh skrip
 *    eksternal, plus pengeras non-skrip: object-src none, base-uri self,
 *    form-action self, frame-ancestors none. Inline eval hanya diizinkan di dev.
 *
 * 2. PENJAGA GERBANG INTERNAL — semua /internal/* dan /api/internal/* butuh
 *    cookie sesi valid (hash SHA-256 dari env INTERNAL_ACCESS_KEY).
 */

const IS_DEV = process.env.NODE_ENV !== "production";

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${IS_DEV ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self' blob: data:",
  // Sematan konten CMS (tipe blok "sematan") hanya diizinkan ke penyedia tepercaya.
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

/** Header keamanan yang dipasang di seluruh rute — tidak ada pengecualian. */
function pasangHeaderKeamanan(res: NextResponse): NextResponse {
  const h = res.headers;
  // HSTS dua tahun + preload — siap daftar ke hstspreload.org (Day 13).
  h.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  h.set("Content-Security-Policy", CSP);
  h.set("X-Content-Type-Options", "nosniff");
  h.set("X-Frame-Options", "DENY");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set(
    "Permissions-Policy",
    [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
      "gyroscope=()",
      "accelerometer=()",
      "magnetometer=()",
      "interest-cohort=()",
    ].join(", ")
  );
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("X-DNS-Prefetch-Control", "on");
  return res;
}

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // ── 1. Pagar internal dulu (prioritas tertinggi) ──────────────────────────
  const isInternalPage = pathname.startsWith("/internal");
  const isInternalApi = pathname.startsWith("/api/internal");

  if (isInternalPage || isInternalApi) {
    const isLoginPage = pathname === "/internal/login";
    const isAuthEndpoint = pathname === "/api/internal/auth";
    if (isLoginPage || isAuthEndpoint) return pasangHeaderKeamanan(NextResponse.next());

    const expected = await expectedSessionToken();

    // Tanpa kunci terpasang (env belum di-set): hentikan seluruh area internal
    // dengan pesan konfigurasi — jangan pernah membuka area rahasia diam-diam.
    if (!expected) {
      if (isInternalApi) {
        return pasangHeaderKeamanan(
          NextResponse.json(
            {
              ok: false,
              pesan: "Area internal belum dikonfigurasi — set env INTERNAL_ACCESS_KEY.",
            },
            { status: 503 }
          )
        );
      }
      const url = req.nextUrl.clone();
      url.pathname = "/internal/login";
      url.search = "?setup=1";
      return pasangHeaderKeamanan(NextResponse.redirect(url));
    }

    const cookie = req.cookies.get(INTERNAL_COOKIE)?.value ?? "";
    if (!(cookie && timingSafeEqual(cookie, expected))) {
      if (isInternalApi) {
        return pasangHeaderKeamanan(
          NextResponse.json({ ok: false, pesan: "Sesi internal tidak valid." }, { status: 401 })
        );
      }
      const url = req.nextUrl.clone();
      url.pathname = "/internal/login";
      url.search = `?from=${encodeURIComponent(pathname + search)}`;
      return pasangHeaderKeamanan(NextResponse.redirect(url));
    }
  }

  // ── 2. Sisanya lolos — dengan header keamanan terpasang ───────────────────
  return pasangHeaderKeamanan(NextResponse.next());
}

export const config = {
  matcher: [
    // Semua rute kecuali aset statis build (_next/static, _next/image) dan favicon —
    // aset tidak mewakili dokumen HTML dan header tidak relevan untuk mereka.
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)",
  ],
};
