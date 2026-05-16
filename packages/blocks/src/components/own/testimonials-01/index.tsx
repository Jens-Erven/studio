"use client"

import { useMemo, useState, type CSSProperties } from "react"

import { Rating } from "@workspace/ui/components/rating"
import { SectionContainer, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"
import { TestimonialCard } from "./components/testimonial-card"
import { DEFAULT_BOTTOM_ROW_DURATION_SECONDS, DEFAULT_TOP_ROW_DURATION_SECONDS, ROW_FADE_MASK } from "./constants"
import type { Testimonials01Item, Testimonials01Props } from "./types"

function formatRating(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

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
}

function TestimonialsMarqueeRow({
  items,
  direction,
  durationSeconds,
  paused,
  onHoverChange,
}: TestimonialsMarqueeRowProps) {
  const duplicatedItems = useMemo(() => [...items, ...items], [items])

  return (
    <div
      className="overflow-hidden"
      style={
        {
          WebkitMaskImage: ROW_FADE_MASK,
          maskImage: ROW_FADE_MASK,
        } satisfies CSSProperties
      }
    >
      <div
        className="flex w-max gap-5 py-2 will-change-transform"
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
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-amber-50/70 px-2.5 py-1 dark:border-amber-300/20 dark:bg-amber-950/20">
              <Rating readOnly value={averageRating} max={5} precision={0.5} variant="yellow" size={16} />
              <span className="text-[0.7rem] font-semibold tracking-wide text-amber-700 dark:text-amber-300">
                {formatRating(averageRating)}/5
              </span>
            </div>
            <p className="text-muted-foreground/90">({items.length} reviews)</p>
          </div>
        </div>

        <div className="mt-10 space-y-3">
          <TestimonialsMarqueeRow
            items={rows.top}
            direction="left"
            durationSeconds={topRowDurationSeconds}
            paused={topPaused}
            onHoverChange={setTopPaused}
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
