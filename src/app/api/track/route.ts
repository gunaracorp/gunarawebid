import { NextRequest, NextResponse } from "next/server";
import {
  bersihkanPath,
  bersihkanReferrer,
  bolehLewat,
  catatEvent,
  catatKunjungan,
  catatPageView,
  deteksiPerangkat,
  hariIni,
  hashPengunjung,
  NAMA_EVENT_VALID,
} from "@/lib/analitik";

export const dynamic = "force-dynamic";

/**
 * POST /api/track — endpoint pelacakan privasi-first.
 *
 * Body: { batch: Array<{ t: "pv" | "ev", path?, name?, detail?, ref? }> }
 * - Semua identitas dihapus sebelum menyimpan (lihat src/lib/analitik.ts).
 * - Rute /internal/* dan /api/* tidak pernah dicatat.
 * - Rate limit 40 permintaan/menit per IP — beacon jahat tidak merusak data.
 * - Respons selalu 204 agar tidak ada insentif mem-probe endpoint ini.
 */
export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "0.0.0.0";
  const ua = req.headers.get("user-agent") ?? "";

  if (!bolehLewat(`track:${ip}`)) return new NextResponse(null, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const batch = (body as { batch?: unknown })?.batch;
  if (!Array.isArray(batch) || batch.length === 0 || batch.length > 25) {
    return new NextResponse(null, { status: 204 });
  }

  const day = hariIni();
  const device = deteksiPerangkat(ua);
  const hash = await hashPengunjung(ip, ua, day);

  // Satu kunjungan unik per hash per hari — sisa batch hanya menambah hitungan.
  await catatKunjungan(day, hash).catch(() => {});

  for (const item of batch.slice(0, 25)) {
    if (!item || typeof item !== "object") continue;
    const ev = item as { t?: unknown; path?: unknown; name?: unknown; detail?: unknown; ref?: unknown };

    const path = bersihkanPath(typeof ev.path === "string" ? ev.path : null);
    if (!path) continue; // rute internal / api — tidak dicatat

    if (ev.t === "pv") {
      const referrer = bersihkanReferrer(typeof ev.ref === "string" ? ev.ref : null);
      await catatPageView({ path, referrer, device, day }).catch(() => {});
    } else if (ev.t === "ev" && typeof ev.name === "string" && NAMA_EVENT_VALID.has(ev.name)) {
      const detail = typeof ev.detail === "string" ? ev.detail.slice(0, 120) : null;
      await catatEvent({ name: ev.name, day, path, detail }).catch(() => {});
    }
  }

  return new NextResponse(null, { status: 204 });
}
