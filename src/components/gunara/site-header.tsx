"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, Compass, Search } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { lacak } from "@/components/gunara/analitik-pelacak";
import { NAV_LINKS } from "@/components/gunara/nav-links";
import { cn } from "@/lib/utils";

export function GunaraMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="Monogram Gunara"
    >
      <rect x="1.5" y="1.5" width="45" height="45" rx="11" className="fill-card" />
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="11"
        fill="none"
        className="stroke-border"
        strokeWidth="1"
      />
      <path
        d="M 33 12.6 A 14 14 0 1 0 37.9 26.6 L 24.6 26.6"
        fill="none"
        className="stroke-[var(--gn-amber-500)]"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <circle cx="34.5" cy="34.5" r="2.6" className="fill-[var(--gn-amber-400)]" />
    </svg>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Ganti mode terang / gelap"
      title="Ganti mode terang / gelap"
      className="group mi-ring gn-touch h-11 w-11 rounded-full text-muted-foreground hover:text-foreground active:scale-[0.94]"
      onClick={() => {
        const tujuan = resolvedTheme === "dark" ? "light" : "dark";
        setTheme(tujuan);
        lacak("tema_ganti", tujuan); // analitik: tema ditukar
      }}
    >
      {/* Mikro-interaksi Day 45: ikon matahari/bulan berputar pelan saat hover */}
      <Sun
        className="hidden h-5 w-5 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:rotate-90 dark:block"
        aria-hidden
      />
      <Moon
        className="h-5 w-5 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:-rotate-12 dark:hidden"
        aria-hidden
      />
    </Button>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Day 48 — Dock Jempol (mobile) membuka sheet menu lewat event bus
  // `gn:menu`; header tetap satu-satunya pemilik state sheet.
  useEffect(() => {
    const bukaMenu = () => setOpen(true);
    window.addEventListener("gn:menu", bukaMenu);
    return () => window.removeEventListener("gn:menu", bukaMenu);
  }, []);

  /** Halaman panjang (beranda) dianggap aktif saat berada di root. */
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur-xl transition-all duration-300 supports-[backdrop-filter]:bg-background/70",
        scrolled ? "border-border/70 shadow-lg shadow-black/5" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group mi-ring flex items-center gap-3 rounded-lg"
          aria-label="Gugun Gunara — kembali ke beranda"
        >
          <GunaraMonogram className="transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-105 group-active:scale-95" />
          <span className="leading-none">
            <span className="block font-display text-base font-bold tracking-[0.18em]">
              GUNARA
            </span>
            <span className="block font-mono text-[10px] tracking-[0.22em] text-muted-foreground">
              .WEB.ID
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                // Day 45: garis amber tumbuh saat hover/fokus (mi-underline)
                "mi-underline mi-ring rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.97]",
                isActive(link.href)
                  ? "bg-[color-mix(in_srgb,var(--gn-amber-500)_14%,transparent)] text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Pemicu palet perintah ⌘K (Day 41) — juga bisa lewat keyboard langsung */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Buka palet perintah (Ctrl/Cmd+K)"
            title="Palet perintah — Ctrl/Cmd+K"
            className="mi-ring gn-touch h-11 w-11 rounded-full text-muted-foreground hover:text-foreground active:scale-[0.94]"
            onClick={() => window.dispatchEvent(new Event("gn:palette"))}
          >
            <Search className="h-5 w-5" aria-hidden />
          </Button>
          <ThemeToggle />
          <Link
            href="/kontak"
            className="mi-ring hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-amber-500/10 transition-[transform,box-shadow] duration-150 ease-[var(--ease-spring)] hover:scale-[1.03] hover:shadow-xl hover:shadow-amber-500/20 active:scale-[0.96] sm:inline-flex"
          >
            <Compass className="h-4 w-4" aria-hidden />
            Konsultasi
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="gn-touch h-11 w-11 rounded-full lg:hidden"
                aria-label="Buka menu navigasi"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-background">
              <SheetTitle className="font-display tracking-[0.18em]">GUNARA</SheetTitle>
              <nav aria-label="Navigasi seluler" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "mi-ring gn-tap rounded-lg px-3 py-3 text-base font-medium transition-colors duration-150 active:scale-[0.98]",
                      isActive(link.href)
                        ? "bg-[color-mix(in_srgb,var(--gn-amber-500)_14%,transparent)] text-[var(--gn-amber-700)] dark:text-[var(--gn-amber-400)]"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
