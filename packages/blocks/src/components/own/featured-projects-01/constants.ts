export const DEFAULT_TILE_PALETTES = [
  "from-primary/20 via-primary/5 to-secondary/40",
  "from-chart-2/30 via-chart-2/10 to-secondary/40",
  "from-primary/15 via-secondary/60 to-chart-2/30",
  "from-chart-3/30 via-primary/10 to-secondary/40",
  "from-chart-4/30 via-chart-2/15 to-secondary/40",
  "from-primary/25 via-chart-5/15 to-secondary/40",
]

export const FALLBACK_TILE_PALETTE = "from-primary/20 via-primary/5 to-secondary/40"

/** Shared surface for project carousel / gallery arrow buttons */
export const PROJECT_CAROUSEL_ARROW_SURFACE_CLASS =
  "size-9 border border-foreground/10 bg-background/90 shadow-sm backdrop-blur disabled:opacity-40"

/** Arrow buttons overlaid on the featured-projects carousel */
export const PROJECT_CAROUSEL_ARROW_OVERLAY_CLASS = `${PROJECT_CAROUSEL_ARROW_SURFACE_CLASS} absolute top-1/2 z-20 -translate-y-1/2`
