import { cn } from "@workspace/ui/lib/utils"

/** Icon badge used inside elevated cards (services, contact info, etc.). */
export const elevatedCardIconClassName =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/20"

/** Shared shell without hover lift / glow (gradient surface, ring, shadow, dark mode). */
export const elevatedCardBaseClassName =
  "group relative rounded-3xl border border-primary/20 bg-gradient-to-b from-secondary via-card to-accent/40 text-left shadow-lg shadow-[0_20px_50px_-18px_hsl(var(--foreground)/0.28),0_10px_24px_-12px_hsl(var(--foreground)/0.18)] ring-1 ring-primary/10 backdrop-blur-sm transition-all duration-500 dark:border-border dark:bg-gradient-to-b dark:from-background dark:via-card dark:to-card/95 dark:shadow-lg dark:shadow-[0_20px_50px_-18px_hsl(var(--background)/0.9),0_10px_24px_-12px_hsl(var(--background)/0.65)] dark:ring-border/60"

/** Clips gradient decor to rounded corners without clipping the outer box-shadow. */
export const elevatedCardDecorClipClassName =
  "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"

const elevatedCardHoverShadowClassName =
  "hover:border-primary/35 hover:shadow-xl hover:shadow-[0_32px_80px_-24px_hsl(var(--primary)/0.45),0_16px_32px_-14px_hsl(var(--foreground)/0.28)] dark:hover:border-muted-foreground/30 dark:hover:shadow-xl dark:hover:shadow-[0_32px_80px_-24px_hsl(var(--primary)/0.6),0_16px_32px_-14px_hsl(var(--background)/0.75)]"

/** Hover lift, border, shadow, and decor reactions (enabled by default). */
export const elevatedCardHoverClassName = cn("hover:-translate-y-1", elevatedCardHoverShadowClassName)

/** Hover border and shadow only — for dense rows/carousels where lift would misalign siblings. */
export const elevatedCardHoverShadowOnlyClassName = elevatedCardHoverShadowClassName

/** Base + hover — default elevated shell. */
export const elevatedCardClassName = cn(elevatedCardBaseClassName, elevatedCardHoverClassName)

export type ElevatedCardClassNameOptions = {
  /** When false, disables lift, shadow, border, and decor hover effects. Default: true. */
  hoverAnimation?: boolean
  /** When false, keeps hover shadow/border but skips vertical lift. Default: true. */
  hoverLift?: boolean
}

export function getElevatedCardClassName({
  hoverAnimation = true,
  hoverLift = true,
}: ElevatedCardClassNameOptions = {}) {
  return cn(
    elevatedCardBaseClassName,
    hoverAnimation && (hoverLift ? elevatedCardHoverClassName : elevatedCardHoverShadowOnlyClassName)
  )
}
