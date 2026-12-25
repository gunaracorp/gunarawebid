/**
 * ANALITIK GUNARA — saraf pengukuran situs (Day 05 · Roadmap 99 Hari).
 *
 * Hukum privasi yang mengikat modul ini:
 * 1. Tanpa cookie — tidak ada identitas yang disimpan di peramban pengunjung.
 * 2. Tanpa pelacakan lintas hari — hash pengunjung memakai garam harian,
 *    sehingga kunjungan Selasa dan Rabu tidak bisa dihubungkan.
 * 3. Tanpa data pribadi — referrer dipangkas sampai host saja, path tanpa
 *    query string, User-Agent hanya dipakai untuk klasifikasi perangkat.
 * 4. Persetujuan dulu, ukur kemudian — tracker klien hanya aktif setelah
 *    pengunjung menerima mode "analitik" di banner persetujuan.
 */

export const ZONA_WAKTU = "Asia/Jakarta";
export const RUTE_TERKECUALI = ["/internal", "/api"] as const;

/** Tanggal hari ini (YYYY-MM-DD) dalam zona Asia/Jakarta. */
export function hariIni(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_WAKTU,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Daftar `n` hari terakhir berurutan (tertua → terbaru), YYYY-MM-DD. */
export function rentangHari(n: number, now: Date = new Date()): string[] {
  const hasil: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86_400_000);
    hasil.push(hariIni(d));
  }
  return hasil;
}

/** SHA-256 hex via WebCrypto — konsisten di runtime Node maupun Edge. */
export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Hash pengunjung anonim: SHA-256(garam :: hari :: ip :: ua).
 * Garam harian membuat hash berubah setiap hari — privasi lintas hari terjaga.
 */
export async function hashPengunjung(ip: string, ua: string, day: string): Promise<string> {
  const garam = process.env.ANALITIK_SALT ?? "gunara-analitik-v1";
  return sha256Hex(`${garam}::${day}::${ip}::${ua}`);
}

/** Referrer dipangkas sampai host — parameter iklan/UTM tidak pernah disimpan. */
export function bersihkanReferrer(raw: string | null | undefined): string {
  if (!raw) return "(langsung)";
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "");
    return host || "(langsung)";
  } catch {
    // Bukan URL absolut (mis. "android-app://...") — simpan apa adanya, dipangkas.
    return raw.slice(0, 80) || "(langsung)";
  }
}

/** Klasifikasi perangkat dari User-Agent — cukup tiga kelas, tanpa versi. */
export function deteksiPerangkat(ua: string | null | undefined): "desktop" | "mobile" | "tablet" {
  const s = (ua ?? "").toLowerCase();
  if (s.includes("ipad") || (s.includes("tablet") && !s.includes("mobile"))) return "tablet";
  if (s.includes("mobile") || s.includes("android") || s.includes("iphone")) return "mobile";
  return "desktop";
}

/** Path aman: tanpa query, tanpa fragmen, rute internal dibuang. */
export function bersihkanPath(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let path = raw.split("?")[0].split("#")[0];
  try {
    // Terima URL absolut maupun path — ekstrak pathname saja.
    if (raw.startsWith("http")) path = new URL(raw).pathname;
  } catch {
    /* biarkan path hasil split */
  }
  if (path.length > 200) path = path.slice(0, 200);
  if (RUTE_TERKECUALI.some((r) => path === r || path.startsWith(`${r}/`))) return null;
  return path || "/";
}

// ─────────────────────────────────────────────────────────────────────────────
// KATALOG EVENT — definisi konversi terukur (Day 05 + 25 + 44, roadmap)
// ─────────────────────────────────────────────────────────────────────────────

export interface DefinisiEvent {
  label: string;
  deskripsi: string;
}

export const KATALOG_EVENT: Record<string, DefinisiEvent> = {
  scroll_25: { label: "Scroll 25%", deskripsi: "Pembaca mencapai seperempat halaman." },
  scroll_50: { label: "Scroll 50%", deskripsi: "Pembaca mencapai setengah halaman." },
  scroll_75: { label: "Scroll 75%", deskripsi: "Pembaca mencapai tiga perempat halaman." },
  scroll_100: { label: "Scroll 100%", deskripsi: "Pembaca mencapai dasar halaman." },
  cta_klik: { label: "Klik CTA", deskripsi: "Tombol ajakan aksi utama diklik." },
  outbound_klik: { label: "Klik Keluar", deskripsi: "Tautan ke domain ekosistem diklik." },
  salin_warna: { label: "Salin Warna", deskripsi: "Swatch palet disalin ke clipboard." },
  tema_ganti: { label: "Ganti Tema", deskripsi: "Mode gelap/terang ditukar." },
  palet_buka: { label: "Palet ⌘K", deskripsi: "Command palette dibuka." },
  brand_kit_unduh: { label: "Unduh Brand Kit", deskripsi: "Aset brand dari /brand/ diunduh." },
  kontak_kirim: { label: "Form Kontak", deskripsi: "Form kontak terkirim sukses." },
  faq_buka: { label: "FAQ Dibuka", deskripsi: "Item pertanyaan FAQ dibentangkan." },
  buletin_langganan: { label: "Langganan Buletin", deskripsi: "Email masuk daftar buletin." },
  asesmen_selesai: { label: "Asesmen Selesai", deskripsi: "Self-assessment maturity diselesaikan." },
};

/** Nama-nama event valid — gerbang API menolak di luar daftar ini. */
export const NAMA_EVENT_VALID = new Set(Object.keys(KATALOG_EVENT));

// ─────────────────────────────────────────────────────────────────────────────
// PENCATAT SERVER — upsert agregat, aman dipanggil berulang
// ─────────────────────────────────────────────────────────────────────────────

/** Impor berat sengaja dinamis agar lib ini juga bisa dipakai di edge bila perlu. */
async function db() {
  const mod = await import("@/lib/db");
  return mod.db;
}

/** Catat satu pageview (agregat naik +1). */
export async function catatPageView(opts: {
  path: string;
  referrer: string;
  device: string;
  day: string;
}): Promise<void> {
  const prisma = await db();
  await prisma.analitikPageView.upsert({
    where: {
      path_day_referrer_device: {
        path: opts.path,
        day: opts.day,
        referrer: opts.referrer,
        device: opts.device,
      },
    },
    create: { ...opts, count: 1 },
    update: { count: { increment: 1 } },
  });
}

/** Catat kunjungan unik hari ini (idempoten per hash). */
export async function catatKunjungan(day: string, hash: string): Promise<void> {
  const prisma = await db();
  const ada = await prisma.analitikKunjungan.findUnique({
    where: { day_hash: { day, hash } },
    select: { id: true },
  });
  if (!ada) await prisma.analitikKunjungan.create({ data: { day, hash } });
}

/** Catat satu event (agregat naik +1). Nama diverifikasi terhadap katalog. */
export async function catatEvent(opts: {
  name: string;
  day: string;
  path?: string | null;
  detail?: string | null;
}): Promise<boolean> {
  if (!NAMA_EVENT_VALID.has(opts.name)) return false;
  const prisma = await db();
  const path = opts.path ?? null;
  const detail = opts.detail ? opts.detail.slice(0, 120) : null;
  await prisma.analitikEvent.upsert({
    where: { name_day_path_detail: { name: opts.name, day: opts.day, path, detail } },
    create: { name: opts.name, day: opts.day, path, detail, count: 1 },
    update: { count: { increment: 1 } },
  });
  return true;
}

// ─────────────────────────────────────────────────────────────────────────────
// RATE LIMIT MEMORI — pengaman murah untuk endpoint publik
// ─────────────────────────────────────────────────────────────────────────────

const KUNCI_TERAKHIR = new Map<string, { hitung: number; reset: number }>();

/** Sliding window sederhana: maks `maks` permintaan per `jendelaMs` per kunci. */
export function bolehLewat(kunci: string, maks = 40, jendelaMs = 60_000): boolean {
  const now = Date.now();
  const entri = KUNCI_TERAKHIR.get(kunci);
  if (!entri || now > entri.reset) {
    KUNCI_TERAKHIR.set(kunci, { hitung: 1, reset: now + jendelaMs });
    return true;
  }
  entri.hitung += 1;
  if (KUNCI_TERAKHIR.size > 5_000) KUNCI_TERAKHIR.clear(); // anti-bocor memori
  return entri.hitung <= maks;
}
