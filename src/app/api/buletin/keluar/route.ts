import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * GET /api/buletin/keluar?token=... — unsubscribe satu klik (Day 25).
 * Tautan opt-out disertakan di setiap surat. Valid token → status "berhenti"
 * → redirect ke /buletin?status=berhenti untuk konfirmasi visual.
 */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  const url = new URL("/buletin", req.url);

  if (!/^[0-9a-f]{32}$/.test(token)) {
    url.searchParams.set("status", "token-tidak-valid");
    return NextResponse.redirect(url);
  }

  const langganan = await db.langgananBuletin.findUnique({ where: { token }, select: { id: true } });
  if (!langganan) {
    url.searchParams.set("status", "token-tidak-valid");
    return NextResponse.redirect(url);
  }

  await db.langgananBuletin.update({
    where: { token },
    data: { status: "berhenti", berhentiAt: new Date() },
  });

  url.searchParams.set("status", "berhenti");
  return NextResponse.redirect(url);
}
