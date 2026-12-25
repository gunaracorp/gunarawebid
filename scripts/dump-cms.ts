/**
 * DUMP CMS — ekspor seluruh konten CMS ke satu JSON (Day 09, bagian backup).
 * Jalankan: bun scripts/dump-cms.ts [output.json]
 * Output berisi: artikel (dengan blok), kategori, tag, relasi, pengaturan,
 * metadata media (biner dikecualikan — disalin terpisah).
 */
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from "fs";

const db = new PrismaClient();
const out = process.argv[2] ?? "cms-dump.json";

const dump = {
  _meta: {
    dibuat: new Date().toISOString(),
    sumber: "gunarawebid — Gunara CMS",
    skema: "v1.3",
  },
  artikel: await db.cmsPost.findMany({
    include: { categories: { include: { category: true } }, tags: { include: { tag: true } } },
  }),
  kategori: await db.cmsCategory.findMany(),
  tag: await db.cmsTag.findMany(),
  pengaturan: await db.cmsSetting.findMany(),
  media: await db.cmsMedia.findMany({
    select: { id: true, filename: true, mimeType: true, size: true, width: true, height: true, alt: true, createdAt: true },
  }),
};

writeFileSync(out, JSON.stringify(dump, null, 2));
console.log(`[OK] Dump CMS → ${out} (${dump.artikel.length} artikel, ${dump.media.length} media meta)`);
await db.$disconnect();
