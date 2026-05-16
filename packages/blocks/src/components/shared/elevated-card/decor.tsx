import { cn } from "@workspace/ui/lib/utils"

export type ElevatedCardDecorProps = {
  /** When false, orbs and top line stay static on hover. Default: true. */
  hoverAnimation?: boolean
}

/** Top highlight line + gradient orbs used on elevated marketing cards. */
export function ElevatedCardDecor({ hoverAnimation = true }: ElevatedCardDecorProps) {
  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/0 via-primary/80 to-primary/0 opacity-80 transition-opacity duration-500",
          hoverAnimation && "group-hover:opacity-100"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-12 -right-10 size-32 rounded-full bg-primary/15 blur-2xl transition-transform duration-500",
          hoverAnimation && "group-hover:scale-110"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-10 -left-8 size-24 rounded-full bg-chart-2/20 blur-2xl transition-transform duration-500",
          hoverAnimation && "group-hover:scale-110"
        )}
      />
    </>
  )
}
