import { cn } from "@/lib/utils"

/**
 * Skeleton bermerek Gunara (Day 47).
 * Gerak tunggal: sapuan cahaya `.sk-shimmer` (translateX — GPU-only) dari
 * globals.css; di `prefers-reduced-motion` sapuan hilang dan balok tetap
 * tampil statis. Warna mengikuti token `bg-accent` — sinkron tema gelap/terang.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("sk-shimmer bg-accent rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
