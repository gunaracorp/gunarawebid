import { NextRequest, NextResponse } from "next/server";
import { bolehLewat } from "@/lib/analitik";
import { catatError, SUMBER_VALID } from "@/lib/observabilitas";

export const dynamic = "force-dynamic";

/**
 * POST /api/log-error — labuh laporan error dari klien (Day 08).
 * Tanpa cookie, tanpa data pribadi: pesan, kepala stack, dan path saja.
 * Rate limit 20 laporan/menit/IP — halaman rusak tidak membanjiri database.
 * Respons selalu 204: logging gagal tidak boleh menambah kegaduhan.
 */
export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "0.0.0.0";

  if (!bolehLewat(`log:${ip}`, 20)) return new NextResponse(null, { status: 429 });

  try {
    const body = (await req.json()) as {
      sumber?: unknown;
      pesan?: unknown;
      stack?: unknown;
      url?: unknown;
    };

    const pesan = typeof body.pesan === "string" ? body.pesan.trim() : "";
    if (!pesan) return new NextResponse(null, { status: 204 });

    const sumber =
      typeof body.sumber === "string" && SUMBER_VALID.has(body.sumber) ? body.sumber : "client";
    const stack = typeof body.stack === "string" ? body.stack : null;
    const url = typeof body.url === "string" ? body.url : null;

    await catatError({ sumber, pesan, stack, url });
  } catch {
    /* body tidak valid — abaikan */
  }

  return new NextResponse(null, { status: 204 });
}
