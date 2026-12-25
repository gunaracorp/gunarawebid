import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { rentangHari } from "@/lib/analitik";

export const dynamic = "force-dynamic";

/**
 * GET /api/internal/analitik/export?jenis=pageview|event|kunjungan
 * Ekspor CSV mentah untuk analisis lanjutan (Excel / spreadsheet apa pun).
 * Dijaga middleware internal — hanya sesi valid yang lolos.
 */
export async function GET(req: NextRequest) {
  const jenis = req.nextUrl.searchParams.get("jenis") ?? "pageview";
  const hariAwal = rentangHari(90)[0]; // jendela ekspor: 90 hari terakhir

  let csv: string;
  let nama: string;

  if (jenis === "event") {
    const rows = await db.analitikEvent.groupBy({
      by: ["day", "name", "path", "detail"],
      _sum: { count: true },
      where: { day: { gte: hariAwal } },
      orderBy: { day: "desc" },
    });
    csv =
      "hari,event,halaman,detail,jumlah\n" +
      rows
        .map((r) => [r.day, r.name, r.path ?? "", (r.detail ?? "").replaceAll('"', "'"), r._sum.count ?? 0].join(","))
        .join("\n");
    nama = "analitik-event.csv";
  } else if (jenis === "kunjungan") {
    const rows = await db.analitikKunjungan.groupBy({
      by: ["day"],
      _count: { _all: true },
      where: { day: { gte: hariAwal } },
      orderBy: { day: "desc" },
    });
    csv =
      "hari,kunjungan_unik\n" + rows.map((r) => `${r.day},${r._count._all}`).join("\n");
    nama = "analitik-kunjungan.csv";
  } else {
    const rows = await db.analitikPageView.groupBy({
      by: ["day", "path", "referrer", "device"],
      _sum: { count: true },
      where: { day: { gte: hariAwal } },
      orderBy: { day: "desc" },
    });
    csv =
      "hari,halaman,referrer,perangkat,pageview\n" +
      rows
        .map((r) => [r.day, r.path, r.referrer.replaceAll(",", ";"), r.device, r._sum.count ?? 0].join(","))
        .join("\n");
    nama = "analitik-pageview.csv";
  }

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${nama}"`,
      "Cache-Control": "no-store",
    },
  });
}
