"use client"

import { useCarousel } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

export function CarouselEdgeFades() {
  const { canScrollPrev, canScrollNext } = useCarousel()

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background via-background/80 to-transparent transition-opacity duration-300 sm:w-14",
          canScrollPrev ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background via-background/80 to-transparent transition-opacity duration-300 sm:w-14",
          canScrollNext ? "opacity-100" : "opacity-0"
        )}
      />
    </>
  )
}
