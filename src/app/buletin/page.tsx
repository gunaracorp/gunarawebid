import type { Metadata } from "next";
import { MailOpen, ShieldCheck, CalendarClock, Inbox } from "lucide-react";
import { PublicShell } from "@/components/gunara/site-footer";
import { Reveal } from "@/components/gunara/reveal";
import { FormBuletin } from "@/components/gunara/form-buletin";

export const metadata: Metadata = {
  title: "Buletin Doktrin — Satu Surat, Doktrin yang Dipraktikkan",
  description:
    "Langganan Buletin Doktrin Gunara: catatan arsitektur, doktrin UMEA/G-DOS/UWA-7, dan progress roadmap — tanpa spam, keluar satu klik.",
};

export const dynamic = "force-dynamic";

/**
 * HALAMAN BULETIN — mesin newsletter sisi publik (Day 25).
 * Landing ramah konversi: proposisi nilai, jadwal, janji privasi, form.
 * Query ?status=... memberikan konfirmasi (unsubscribe / token salah).
 */

const STATUS_PESAN: Record<string, { judul: string; isi: string; warna: string }> = {
  berhenti: {
    judul: "Langganan dihentikan",
    isi: "Anda sudah keluar dari daftar buletin. Pintu tetap terbuka — daftar lagi kapan pun.",
    warna: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
  "token-tidak-valid": {
    judul: "Tautan tidak dikenal",
    isi: "Token unsubscribe tidak valid atau sudah dipakai. Salin tautan terbaru dari surat terakhir.",
    warna: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
};

export default async function BuletinPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const konfirmasi = status ? STATUS_PESAN[status] : undefined;

  return (
    <PublicShell>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Legal · Buletin Doktrin
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Satu Surat,{" "}
            <span className="text-gradient-amber">Doktrin yang Dipraktikkan</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Bukan newsletter promosi. Buletin Doktrin membawa catatan arsitektur dari lapangan:
            doktrin UMEA / G-DOS / UWA-7, progress roadmap 99 hari, dan satu pelajaran yang bisa
            dipraktikkan minggu itu.
          </p>
        </Reveal>

        {konfirmasi ? (
          <Reveal>
            <div
              role="status"
              aria-live="polite"
              className={`mt-6 rounded-2xl border p-5 text-sm ${konfirmasi.warna}`}
            >
              <p className="font-display font-bold">{konfirmasi.judul}</p>
              <p className="mt-1.5 leading-relaxed opacity-90">{konfirmasi.isi}</p>
            </div>
          </Reveal>
        ) : null}

        <Reveal>
          <div className="mt-8 rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5 sm:p-9">
            <h2 className="font-display text-lg font-bold">Daftar sekarang</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Email dipakai hanya untuk buletin ini — dijual ke siapa pun? Tidak.
            </p>
            <div className="mt-5">
              <FormBuletin lengkap sumber="buletin" />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                ikon: CalendarClock,
                judul: "Ritme tetap",
                isi: "Satu surat setiap Jumat pagi — tanpa banjir, tanpa jeda tanpa kabar.",
              },
              {
                ikon: ShieldCheck,
                judul: "Privasi serius",
                isi: "Tanpa pelacak buka-surat agresif; keluar satu klik kapan pun via tautan bawah surat.",
              },
              {
                ikon: Inbox,
                judul: "Isi padat",
                isi: "Doktrin, satu studi kasus, dan progress sistem — dibaca < 4 menit.",
              },
            ].map((k) => (
              <div key={k.judul} className="rounded-2xl border border-border bg-card p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-secondary text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]">
                  <k.ikon className="h-4 w-4" aria-hidden />
                </span>
                <p className="mt-3 font-display text-sm font-bold">{k.judul}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{k.isi}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-secondary/40 p-5">
            <div className="flex items-center gap-2.5">
              <MailOpen className="h-4 w-4 text-[var(--gn-amber-600)] dark:text-[var(--gn-amber-400)]" aria-hidden />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Arsip edisi terdahulu
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Arsip publik dibuka setelah 5 edisi pertama terkirim. Sementara itu, catatan mingguan
              yang setara tersedia di <a href="/blog" className="underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]">Jurnal</a>.
            </p>
          </div>
        </Reveal>
      </section>
    </PublicShell>
  );
}
