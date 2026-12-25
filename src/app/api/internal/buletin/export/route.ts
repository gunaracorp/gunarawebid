import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * GET /api/internal/buletin/export — CSV seluruh langganan aktif
 * (email, nama, sumber, tanggal) untuk diimpor ke alamat kirim.
 * Dijaga middleware internal.
 */
export async function GET() {
  const rows = await db.langgananBuletin.findMany({ orderBy: { createdAt: "asc" } });

  const csv =
    "email,nama,sumber,status,terdaftar\n" +
    rows
      .map((r) =>
        [
          r.email,
          (r.nama ?? "").replaceAll(",", ";"),
          r.sumber,
          r.status,
          r.createdAt.toISOString().slice(0, 10),
        ].join(",")
      )
      .join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="buletin-langganan.csv"',
      "Cache-Control": "no-store",
    },
  });
}
