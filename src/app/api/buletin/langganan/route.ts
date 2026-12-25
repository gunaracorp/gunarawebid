import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { bolehLewat } from "@/lib/analitik";
import { catatEvent } from "@/lib/analitik";
import { hariIni } from "@/lib/analitik";

export const dynamic = "force-dynamic";

/**
 * POST /api/buletin/langganan — mesin pendaftaran buletin (Day 25).
 *
 * Pertahanan bertingkat:
 * 1. Honeypot field "situs" — bot yang mengisinya dianggap tidak ada (204).
 * 2. Validasi zod — email ketat, nama opsional maksimal 80 karakter.
 * 3. Rate limit 6/menit per IP — form spammer tidak merusak daftar.
 * 4. Email yang sudah ada → reaktivasi bila berhenti, atau "sudah terdaftar".
 * 5. Token unsubscribe acak (32 hex) disimpan bersama langganan.
 */
const SKEMA = z.object({
  email: z.string().trim().toLowerCase().email("Alamat email tidak valid.").max(120),
  nama: z.string().trim().max(80).optional().or(z.literal("")),
  situs: z.string().max(0).optional().or(z.literal("")), // honeypot — harus kosong
  sumber: z.enum(["footer", "buletin"]).default("buletin"),
});

function tokenAcak(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "0.0.0.0";

  if (!bolehLewat(`buletin:${ip}`, 6)) {
    return NextResponse.json(
      { ok: false, pesan: "Terlalu sering. Tunggu sebentar lalu coba lagi." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, pesan: "Pengiriman tidak valid." }, { status: 400 });
  }

  const parsed = SKEMA.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, pesan: parsed.error.issues[0]?.message ?? "Data tidak valid." },
      { status: 400 }
    );
  }
  const { email, nama, situs, sumber } = parsed.data;

  // Honeypot terisi → bot — balas sukses palsu tanpa menyimpan apa pun.
  if (situs) return NextResponse.json({ ok: true, pesan: "Terima kasih." });

  try {
    const token = tokenAcak();
    const ada = await db.langgananBuletin.findUnique({ where: { email }, select: { status: true } });

    if (!ada) {
      await db.langgananBuletin.create({ data: { email, nama: nama || null, sumber, token } });
    } else if (ada.status === "berhenti") {
      await db.langgananBuletin.update({
        where: { email },
        data: { status: "aktif", berhentiAt: null, token, nama: nama || undefined },
      });
    } else {
      return NextResponse.json({
        ok: true,
        pesan: "Anda sudah terdaftar. Terima kasih sudah setia mengikuti.",
      });
    }

    // Event konversi ke-13: buletin_langganan (lewat katalog analitik).
    await catatEvent({ name: "buletin_langganan", day: hariIni(), path: "/buletin", detail: sumber }).catch(
      () => {}
    );

    return NextResponse.json({
      ok: true,
      pesan:
        "Terdaftar. Satu surat berisi doktrin & progress roadmap — tanpa spam, keluar kapan saja satu klik.",
    });
  } catch {
    await catatErrorSafely("buletin-langganan gagal", ip);
    return NextResponse.json(
      { ok: false, pesan: "Penyimpanan sementara tidak tersedia. Coba lagi atau hubungi lewat /kontak." },
      { status: 503 }
    );
  }
}

/** Impor dinamis supaya kegagalan logging tidak menutup jalur utama. */
async function catatErrorSafely(pesan: string, konteks: string) {
  try {
    const { catatError } = await import("@/lib/observabilitas");
    await catatError({ sumber: "api", pesan: `[buletin] ${pesan}`, url: konteks });
  } catch {
    /* diam — logging tidak boleh meledak */
  }
}
