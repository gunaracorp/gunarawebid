import { NextResponse } from "next/server";

/**
 * GET /.well-known/security.txt — kanal pelaporan kerentanan resmi
 * (RFC 9116). Peneliti keamanan membaca file ini sebelum melaporkan;
 * keberadaannya adalah tanda kedewasaan operasional standar internasional.
 */
export function GET() {
  const body = [
    "Contact: mailto:gunara@digiman.id",
    "Contact: https://gunara.web.id/kontak",
    "Expires: 2027-12-31T23:59:59.000Z",
    "Preferred-Languages: id, en",
    "Canonical: https://gunara.web.id/.well-known/security.txt",
    "Policy: https://gunara.web.id/terms",
  ].join("\n");

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
