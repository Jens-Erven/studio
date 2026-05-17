"use client"

import { useCallback, useEffect, useState } from "react"

import { useCarousel } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import type { CarouselPaginationProps } from "./types"

export function CarouselPagination({ className }: CarouselPaginationProps) {
  const { api } = useCarousel()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [snapCount, setSnapCount] = useState(0)

  const onSelect = useCallback(() => {
    if (!api) return
    setSelectedIndex(api.selectedScrollSnap())
    setSnapCount(api.scrollSnapList().length)
  }, [api])

  useEffect(() => {
    if (!api) return
    onSelect()
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
      api.off("reInit", onSelect)
    }
  }, [api, onSelect])

  if (snapCount <= 1) {
    return null
  }

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div
        className="flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Project carousel pages"
      >
        {Array.from({ length: snapCount }).map((_, index) => {
          const isActive = selectedIndex === index
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to page ${index + 1}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 ease-out",
                isActive
                  ? "w-10 bg-primary shadow-[0_0_12px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
                  : "w-1.5 bg-foreground/20 hover:w-2.5 hover:bg-foreground/35"
              )}
            />
          )
        })}
      </div>
      <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
        <span className="text-foreground">{String(selectedIndex + 1).padStart(2, "0")}</span>
        <span aria-hidden> / </span>
        <span>{String(snapCount).padStart(2, "0")}</span>
      </p>
    </div>
  )
}

export type { CarouselPaginationProps } from "./types"
