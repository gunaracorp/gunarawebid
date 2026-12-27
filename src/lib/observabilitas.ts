/**
 * OBSERVABILITAS GUNARA — mata situs (Day 08 · Roadmap 99 Hari).
 *
 * Prinsip:
 * 1. Setiap error terlihat: klien, API, dan server semuanya berlabuh di tabel
 *    LogError — tanpa layanan pihak ketiga, tanpa kunci API, tanpa biaya.
 * 2. Error berulang tidak menduplikasi baris: fingerprint SHA-256 dari
 *    pesan + kepala stack menjadi "sidang" unik — hitung naik, daftar rapi.
 * 3. Error budget terukur: SLO 99,9% → anggaran 50 error/30 hari (dokumen
 *    kebijakan: docs/ops/error-budget.md). Melewati anggaran = war room.
 */

import { hariIni, rentangHari, sha256Hex } from "@/lib/analitik";
import { VERSI } from "@/lib/versi";
import {
  kategoriDariPesan,
  KATEGORI_ERROR,
  type KategoriError,
} from "@/lib/kategori-error";

/** Sumber error yang dikenal — gerbang validasi endpoint log. */
export const SUMBER_VALID = new Set(["client", "api", "server"]);

/** Anggaran error per jendela 30 hari (kebijakan di docs/ops/error-budget.md). */
export const ANGGARAN_ERROR_30HARI = 50;

export interface InputError {
  sumber: string;
  pesan: string;
  stack?: string | null;
  url?: string | null;
}

/** Fingerprint error — error sama di hari berbeda TETAP satu sidang. */
export async function sidangError(pesan: string, stack?: string | null): Promise<string> {
  const kepala = (stack ?? "").split("\n").slice(0, 4).join("\n").slice(0, 300);
  return sha256Hex(`${pesan}::${kepala}`);
}

async function db() {
  const mod = await import("@/lib/db");
  return mod.db;
}

/** Catat (atau tambah hitungan) satu error. Selalu aman dipanggil — tak pernah melempar. */
export async function catatError(input: InputError): Promise<void> {
  try {
    const prisma = await db();
    const pesan = input.pesan.slice(0, 500);
    const stack = input.stack ? input.stack.slice(0, 2000) : null;
    const url = input.url ? input.url.slice(0, 200) : null;
    const sidang = await sidangError(pesan, stack);
    const day = hariIni();

    const ada = await prisma.logError.findUnique({ where: { sidang }, select: { id: true } });
    if (ada) {
      await prisma.logError.update({ where: { id: ada.id }, data: { hitung: { increment: 1 } } });
    } else {
      await prisma.logError.create({
        data: { sidang, sumber: input.sumber, pesan, stack, url, rilis: VERSI, day },
      });
    }
  } catch {
    // Pencatatan error tidak boleh membuat error baru — diabaikan total.
  }
}

/** Ringkasan error 30 hari untuk dasbor & error budget — kini terkategorikan
 *  (Day 49): setiap sidang membawa kategori dan distribusi per kategori
 *  dihitung dari SELURUH baris 30 hari, bukan hanya 25 daftar teratas. */
export async function ringkasanError() {
  const prisma = await db();
  const hariAwal = rentangHari(30)[0];
  const hari14 = rentangHari(14);

  const [daftar, total30, perHari, perSumber, baris30] = await Promise.all([
    prisma.logError.findMany({
      orderBy: { terakhir: "desc" },
      take: 25,
      select: { pesan: true, sumber: true, url: true, hitung: true, rilis: true, terakhir: true, stack: true },
    }),
    prisma.logError.aggregate({ _sum: { hitung: true }, where: { day: { gte: hariAwal } } }),
    prisma.logError.groupBy({
      by: ["day"],
      _sum: { hitung: true },
      where: { day: { gte: hari14[0] } },
      orderBy: { day: "asc" },
    }),
    prisma.logError.groupBy({ by: ["sumber"], _sum: { hitung: true }, where: { day: { gte: hariAwal } } }),
    // Seluruh sidang 30 hari — kecil (sidang unik), cukup untuk agregasi kategori.
    prisma.logError.findMany({
      where: { day: { gte: hariAwal } },
      select: { pesan: true, stack: true, hitung: true },
    }),
  ]);

  // Distribusi kategori — klasifikasi berbasis pola pesan/stack (kategori-error.ts).
  const petaKategori = new Map<KategoriError, number>(KATEGORI_ERROR.map((k) => [k, 0]));
  for (const baris of baris30) {
    const k = kategoriDariPesan(baris.pesan, baris.stack);
    petaKategori.set(k, (petaKategori.get(k) ?? 0) + baris.hitung);
  }
  const perKategori = KATEGORI_ERROR.map((k) => ({
    kategori: k,
    hitung: petaKategori.get(k) ?? 0,
  }));

  const total = total30._sum.hitung ?? 0;
  const petaHari = new Map(perHari.map((r) => [r.day, r._sum.hitung ?? 0]));
  const seri14 = hari14.map((d) => ({ hari: d, error: petaHari.get(d) ?? 0 }));

  const daftarKategori = daftar.map((e) => ({
    ...e,
    kategori: kategoriDariPesan(e.pesan, e.stack),
  }));

  return {
    daftar: daftarKategori,
    total30: total,
    seri14,
    perSumber,
    perKategori,
    budgetTerpakaiPersen: Math.min(100, Math.round((total / ANGGARAN_ERROR_30HARI) * 100)),
    anggaran: ANGGARAN_ERROR_30HARI,
  };
}
