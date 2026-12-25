"use client";

/**
 * PALET PERINTAH PUBLIK ⌘K — Day 41 (Roadmap 99 Hari, Fase 5).
 * Navigasi seluruh situs dari keyboard: halaman publik, alat interaktif,
 * artikel jurnal (fetch malas dari API headless publik), dan aksi cepat
 * (ganti tema, langganan buletin). Gaya terminal G-DOS sama dengan palet
 * internal — satu bahasa, dua wilayah.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BookOpen,
  Calculator,
  Compass,
  CornerDownLeft,
  FileText,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Users,
  Workflow,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import { NAV_LINKS } from "@/components/gunara/nav-links";
import { lacak } from "@/components/gunara/analitik-pelacak";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  label: string;
  hint?: string;
  icon: LucideIcon;
  href?: string;
  aksi?: () => void;
  kata: string;
};

type PostRingkas = { slug: string; title: string; excerpt?: string };

export function CommandPalettePublik() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [terbuka, setTerbuka] = useState(false);
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const [posts, setPosts] = useState<PostRingkas[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const daftarRef = useRef<HTMLDivElement>(null);

  const muatPosts = useCallback(async () => {
    try {
      const res = await fetch("/api/cms/posts?take=30");
      const data = (await res.json()) as { ok: boolean; posts?: PostRingkas[] };
      if (data.ok && data.posts) setPosts(data.posts);
    } catch {
      // Offline — palet tetap hidup dengan navigasi statis.
    }
  }, []);

  const buka = useCallback(() => {
    setQuery("");
    setIdx(0);
    setTerbuka(true);
    lacak("palet_buka", "publik"); // analitik: palet ⌘K dibuka
    void muatPosts();
  }, [muatPosts]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (terbuka) setTerbuka(false);
        else buka();
      } else if (e.key === "Escape") {
        setTerbuka(false);
      }
    };
    const onEvent = () => buka();
    window.addEventListener("keydown", onKey);
    window.addEventListener("gn:palette", onEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("gn:palette", onEvent);
    };
  }, [terbuka, buka]);

  useEffect(() => {
    if (!terbuka) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [terbuka]);

  const items = useMemo<Item[]>(() => {
    const nav: Item[] = NAV_LINKS.filter((l) => l.href !== "/").map((l) => ({
      id: `nav-${l.href}`,
      label: l.label,
      hint: "HALAMAN",
      icon:
        l.href === "/metodologi"
          ? Layers
          : l.href === "/layanan"
            ? Workflow
            : l.href === "/ekosistem"
              ? Compass
              : l.href === "/blog"
                ? BookOpen
                : l.href === "/tentang"
                  ? Users
                  : l.href === "/faq"
                    ? HelpCircle
                    : Mail,
      href: l.href,
      kata: `${l.label} ${l.href} halaman`,
    }));
    nav.unshift({ id: "nav-home", label: "Beranda", hint: "HALAMAN", icon: Home, href: "/", kata: "beranda home utama" });

    const alat: Item[] = [
      { id: "alat-umea", label: "Kalkulator Tier UMEA", hint: "ALAT", icon: Calculator, href: "/alat/umea", kata: "kalkulator umea tier organisasi hitung" },
      { id: "alat-uwa7", label: "UWA-7 Explorer", hint: "ALAT", icon: Layers, href: "/alat/uwa7", kata: "uwa-7 explorer lapisan arsitektur web" },
      { id: "alat-asesmen", label: "Self-Assessment Maturity Digital", hint: "ALAT", icon: Compass, href: "/alat/asesmen", kata: "asesmen maturity kematangan digital skor" },
      { id: "aksi-buletin", label: "Langganan Buletin Doktrin", hint: "AKSI", icon: Mail, href: "/buletin", kata: "buletin newsletter langganan email" },
    ];

    const aksi: Item[] = [
      {
        id: "aksi-tema",
        label: resolvedTheme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap",
        hint: "AKSI",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        kata: "tema gelap terang dark light mode",
        aksi: () => {
          const tujuan = resolvedTheme === "dark" ? "light" : "dark";
          setTheme(tujuan);
          lacak("tema_ganti", tujuan);
        },
      },
    ];

    const postItems: Item[] = posts.map((p) => ({
      id: `post-${p.slug}`,
      label: p.title,
      hint: "JURNAL",
      icon: FileText,
      href: `/blog/${p.slug}`,
      kata: `${p.title} ${p.excerpt ?? ""} artikel jurnal`,
    }));

    return [...nav, ...alat, ...aksi, ...postItems];
  }, [posts, resolvedTheme, setTheme]);

  const hasil = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.kata}`.toLowerCase().includes(q));
  }, [items, query]);

  const idxAman = Math.min(idx, Math.max(0, hasil.length - 1));

  useEffect(() => {
    const el = daftarRef.current?.querySelector<HTMLElement>(`[data-idx="${idxAman}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [idxAman]);

  function pilih(item: Item) {
    setTerbuka(false);
    if (item.aksi) item.aksi();
    else if (item.href) router.push(item.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx(Math.min(idxAman + 1, hasil.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx(Math.max(idxAman - 1, 0));
    } else if (e.key === "Enter" && hasil[idxAman]) {
      e.preventDefault();
      pilih(hasil[idxAman]);
    }
  }

  if (!terbuka) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={() => setTerbuka(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Palet perintah Gunara"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#1b3455] bg-[#060d1f] shadow-2xl shadow-black/70"
      >
        <div className="flex items-center gap-3 border-b border-[#12243d] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#5c87b8]" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIdx(0);
            }}
            placeholder="Lompat ke halaman, alat, atau artikel…"
            className="flex-1 bg-transparent text-sm text-[#e6eef8] outline-none placeholder:text-[#3d5f8a]"
          />
          <kbd className="rounded border border-[#254872] px-1.5 py-0.5 font-mono text-[10px] text-[#5c87b8]">
            ESC
          </kbd>
        </div>

        <div ref={daftarRef} className="nice-scroll max-h-[46vh] overflow-y-auto p-2">
          {hasil.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-[#5c87b8]">
              Tidak ada hasil untuk “{query}”.
            </p>
          ) : (
            hasil.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-idx={i}
                  onMouseEnter={() => setIdx(i)}
                  onClick={() => pilih(item)}
                  className={cn(
                    // Day 45 mikro-interaksi: tekan item memantul, fokus terlihat
                    "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-[background-color,transform] duration-150 ease-[var(--ease-spring)] active:scale-[0.98] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--gn-amber-500)]",
                    i === idxAman ? "bg-[color-mix(in_srgb,var(--gn-amber-500)_14%,transparent)]" : "hover:bg-[#0a1628]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                      i === idxAman
                        ? "border-[var(--gn-amber-500)]/60 text-[var(--gn-amber-400)]"
                        : "border-[#254872] text-[#8fa8c6]"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate text-sm font-semibold",
                        i === idxAman ? "text-[var(--gn-amber-400)]" : "text-[#e6eef8]"
                      )}
                    >
                      {item.label}
                    </span>
                    {item.hint ? (
                      <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
                        {item.hint}
                      </span>
                    ) : null}
                  </span>
                  {i === idxAman ? (
                    <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[#5c87b8]" aria-hidden />
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-[#12243d] px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#5c87b8]">
          <span>↑↓ NAVIGASI</span>
          <span>ENTER BUKA</span>
          <span className="ml-auto">⌘K GUNARA</span>
        </div>
      </div>
    </div>
  );
}
