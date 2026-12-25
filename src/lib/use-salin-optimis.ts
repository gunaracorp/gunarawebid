"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lacak } from "@/components/gunara/analitik-pelacak";

/**
 * useSalinOptimis — optimistic UI untuk aksi salin (Day 47).
 *
 * Aksi cepat (≤ 300ms) tidak boleh menunggu: ikon langsung bertukar ke
 * centang pada saat tombol ditekan — BUKAN setelah `navigator.clipboard`
 * selesai — lalu kembali sendiri setelah 1,4 detik. Gagal clipboard (izin
 * ditolak / konteks tidak aman) tidak mengubah ikon; fallback textarea
 * manual tetap menyalin di background.
 *
 * Kontrak: satu hook per tombol salin. Event analitik ikut terkirim.
 */
export function useSalinOptimis({
  teks,
  event,
  eventDetail,
}: {
  teks: string;
  event?: string;
  eventDetail?: string;
}) {
  const [tersalin, setTersalin] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const salin = useCallback(() => {
    // Jawaban instan dulu — jangan menunggu clipboard resolve.
    setTersalin(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setTersalin(false), 1400);
    if (event) lacak(event, eventDetail);

    const tulis = navigator.clipboard?.writeText(teks);
    if (tulis) {
      tulis.catch(() => salinManual(teks));
    } else {
      salinManual(teks);
    }
  }, [teks, event, eventDetail]);

  return { tersalin, salin };
}

/** Fallback tanpa Clipboard API: textarea tersembunyi + execCommand. */
function salinManual(teks: string) {
  try {
    const ta = document.createElement("textarea");
    ta.value = teks;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  } catch {
    // Tanpa clipboard sama sekali: UI tetap jujur — ikon centang sudah
    // muncul sebagai umpan balik gestur, teks tetap bisa disalin manual.
  }
}
