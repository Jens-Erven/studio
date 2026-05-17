"use client"

import { useMemo, useState, type CSSProperties } from "react"

import { cn } from "@workspace/ui/lib/utils"

import { ReviewScoreBadge } from "../../shared/review-score-badge"
import { SectionContainer, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"
import { TestimonialCard } from "./components/testimonial-card"
import { DEFAULT_BOTTOM_ROW_DURATION_SECONDS, DEFAULT_TOP_ROW_DURATION_SECONDS, ROW_FADE_MASK } from "./constants"
import type { Testimonials01Item, Testimonials01Props } from "./types"

function splitRows(items: Testimonials01Item[]) {
  const midpoint = Math.max(1, Math.ceil(items.length / 2))
  const top = items.slice(0, midpoint)
  const bottom = items.slice(midpoint)

  return {
    top,
    bottom: bottom.length > 0 ? bottom : top,
  }
}

type TestimonialsMarqueeRowProps = {
  items: Testimonials01Item[]
  direction: "left" | "right"
  durationSeconds: number
  paused: boolean
  onHoverChange: (hovered: boolean) => void
  /** Top row stacks above the bottom row so card shadows are not covered. */
  stackAbove?: boolean
}

function TestimonialsMarqueeRow({
  items,
  direction,
  durationSeconds,
  paused,
  onHoverChange,
  stackAbove = false,
}: TestimonialsMarqueeRowProps) {
  const duplicatedItems = useMemo(() => [...items, ...items], [items])

  return (
    <div
      className={cn("relative overflow-hidden", stackAbove && "z-10")}
      style={
        {
          WebkitMaskImage: ROW_FADE_MASK,
          maskImage: ROW_FADE_MASK,
        } satisfies CSSProperties
      }
    >
      <div
        className="flex w-max gap-5 px-1 py-3 pb-8 will-change-transform"
        style={
          {
            animationName: direction === "left" ? "testimonials01-marquee-left" : "testimonials01-marquee-right",
            animationDuration: `${durationSeconds}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState: paused ? "paused" : "running",
          } satisfies CSSProperties
        }
      >
        {duplicatedItems.map((item, index) => (
          <TestimonialCard key={`${item.author}-${index}`} item={item} onHoverChange={onHoverChange} />
        ))}
      </div>
    </div>
  )
}

export function Testimonials01({
  sectionId = "testimonials",
  eyebrow,
  title,
  items,
  itemsCountLabel = "reviews",
  topRowDurationSeconds = DEFAULT_TOP_ROW_DURATION_SECONDS,
  bottomRowDurationSeconds = DEFAULT_BOTTOM_ROW_DURATION_SECONDS,
}: Testimonials01Props) {
  const rows = useMemo(() => splitRows(items), [items])
  const averageRating = useMemo(() => {
    if (!items.length) return 0
    const total = items.reduce((sum, item) => sum + item.rating, 0)
    return Math.round((total / items.length) * 10) / 10
  }, [items])
  const [topPaused, setTopPaused] = useState(false)
  const [bottomPaused, setBottomPaused] = useState(false)

  return (
    <SectionRoot id={sectionId} surface="muted" align="center" className="overflow-hidden">
      <SectionContainer>
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <SectionTitle className="mt-3">{title}</SectionTitle>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <ReviewScoreBadge rating={averageRating} />
            <p className="text-muted-foreground/90">
              ({items.length} {itemsCountLabel})
            </p>
          </div>
        </div>

        <div className="relative mt-10 space-y-1">
          <TestimonialsMarqueeRow
            items={rows.top}
            direction="left"
            durationSeconds={topRowDurationSeconds}
            paused={topPaused}
            onHoverChange={setTopPaused}
            stackAbove
          />
          <TestimonialsMarqueeRow
            items={rows.bottom}
            direction="right"
            durationSeconds={bottomRowDurationSeconds}
            paused={bottomPaused}
            onHoverChange={setBottomPaused}
          />
        </div>
      </SectionContainer>

      <style>{`
        @keyframes testimonials01-marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }

        @keyframes testimonials01-marquee-right {
          from {
            transform: translateX(calc(-50% - 0.5rem));
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </SectionRoot>
  )
}

export type { Testimonials01Item, Testimonials01Props } from "./types"
