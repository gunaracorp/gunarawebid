import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { VERSI } from "@/lib/versi";

export const dynamic = "force-dynamic";

/**
 * Health check gunara.web.id (Day 08 — Observabilitas).
 *
 * Membaca status komponen nyata, bukan klaim: ping database, uptime proses,
 * versi rilis, dan daftar kemampuan. Dipakai monitor uptime eksternal —
 * status HTTP 503 ketika komponen kritis mati, 200 ketika sehat.
 */
export async function GET() {
  const mulai = Date.now();
  let dbSehat = false;
  let dbLatensiMs: number | null = null;

  try {
    const t = Date.now();
    await db.$queryRaw`SELECT 1`;
    dbLatensiMs = Date.now() - t;
    dbSehat = true;
  } catch {
    dbSehat = false;
  }

  const sehat = dbSehat;

  return NextResponse.json(
    {
      service: "gunara.web.id",
      nama: "Gugun Gunara — Personal Command Center",
      status: sehat ? "online" : "degraded",
      versi: VERSI,
      komponen: {
        aplikasi: "online",
        database: dbSehat ? "online" : "offline",
        databaseLatensiMs: dbLatensiMs,
      },
      uptimeDetik: Math.round(process.uptime()),
      latensiCekMs: Date.now() - mulai,
      metodologi: ["UMEA", "G-DOS", "UWA-7"],
      prinsip: "Struktur sebelum karya · Sistem sebelum skala",
      waktu: new Date().toISOString(),
    },
    { status: sehat ? 200 : 503 }
  );
}
