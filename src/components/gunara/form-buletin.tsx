"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { SpinnerGunara } from "@/components/gunara/loading/spinner-gunara";

type Status = "idle" | "mengirim" | "sukses" | "gagal";

/**
 * FORM BULETIN — komponen klien yang dipakai footer (versi ringkas) dan
 * halaman /buletin (versi lengkap dengan nama). Honeypot + validasi klien.
 */
export function FormBuletin({ lengkap = false, sumber = "buletin" }: { lengkap?: boolean; sumber?: "footer" | "buletin" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [pesan, setPesan] = useState<string>("");
  const [email, setEmail] = useState("");
  const [nama, setNama] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("mengirim");
    try {
      const res = await fetch("/api/buletin/langganan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(fd.get("email") ?? "").trim(),
          nama: String(fd.get("nama") ?? "").trim(),
          situs: String(fd.get("situs") ?? "").trim(), // honeypot
          sumber,
        }),
      });
      const json = (await res.json()) as { ok: boolean; pesan?: string };
      if (!res.ok || !json.ok) throw new Error(json.pesan ?? "Gagal mendaftar.");
      setStatus("sukses");
      setPesan(json.pesan ?? "Terdaftar.");
      setEmail("");
      setNama("");
    } catch (err) {
      setStatus("gagal");
      setPesan(err instanceof Error ? err.message : "Terjadi kesalahan. Coba lagi.");
    }
  }

  const inputKelas =
    "min-h-11 w-full rounded-xl border border-input bg-background px-4 text-sm shadow-sm transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/60 focus-visible:border-[var(--gn-amber-500)] focus-visible:outline-2 focus-visible:outline-[var(--gn-amber-500)] hover:border-[var(--gn-amber-500)]/60";

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      {/* Honeypot — tersembunyi dari manusia, manis untuk bot */}
      <input
        type="text"
        name="situs"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className={lengkap ? "space-y-3" : "flex flex-col gap-2 sm:flex-row"}>
        {lengkap ? (
          <div className="w-full">
            <label htmlFor="buletin-nama" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Nama (opsional)
            </label>
            <input
              id="buletin-nama"
              name="nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama panggilan"
              maxLength={80}
              className={inputKelas}
            />
          </div>
        ) : null}

        <div className={lengkap ? "w-full" : "flex-1"}>
          {!lengkap ? (
            <label htmlFor="buletin-email" className="sr-only">
              Alamat email
            </label>
          ) : (
            <label htmlFor="buletin-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Alamat email
            </label>
          )}
          <input
            id="buletin-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@domain.id"
            maxLength={120}
            className={inputKelas}
          />
        </div>

        <button
          type="submit"
          disabled={status === "mengirim"}
          className={
            lengkap
              ? "mi-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--gn-amber-500)] px-6 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-[var(--gn-amber-400)] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-60"
              : "mi-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--gn-amber-500)] px-5 text-sm font-bold text-[#0A1628] transition-[transform,background-color] duration-150 ease-[var(--ease-spring)] hover:scale-[1.02] hover:bg-[var(--gn-amber-400)] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-60"
          }
        >
          {status === "mengirim" ? <SpinnerGunara ukuran="sm" /> : <Mail className="h-4 w-4" aria-hidden />}
          {status === "mengirim" ? "Mendaftarkan..." : "Daftar"}
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={
          status === "idle"
            ? "hidden"
            : `mt-2.5 text-xs leading-relaxed ${
                status === "sukses"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : status === "gagal"
                    ? "text-red-600 dark:text-red-400"
                    : "text-muted-foreground"
              }`
        }
      >
        {status === "sukses" ? (
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            {pesan}
          </span>
        ) : (
          pesan
        )}
      </p>

      {status !== "sukses" ? (
        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
          Satu surat berisi doktrin & progress roadmap — tanpa spam, keluar satu klik.
        </p>
      ) : null}
    </form>
  );
}
