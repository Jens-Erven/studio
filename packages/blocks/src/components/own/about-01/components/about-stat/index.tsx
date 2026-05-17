import { cn } from "@workspace/ui/lib/utils"

import { ReviewScoreBadge } from "../../../../shared/review-score-badge"
import { ElevatedCardDecor } from "../../../../shared/elevated-card"
import { elevatedCardBaseClassName, elevatedCardDecorClipClassName } from "../../../../shared/elevated-card/class-names"

import type { AboutStatProps } from "./types"

const valueGradientClassName: Record<NonNullable<AboutStatProps["variant"]>, string> = {
  0: "from-primary via-primary to-chart-1",
  1: "from-chart-2 via-primary/90 to-chart-1",
  2: "from-chart-3 via-primary to-chart-2",
}

export function AboutStat({ value, rating, label, variant = 0 }: AboutStatProps) {
  return (
    <div
      className={cn(
        elevatedCardBaseClassName,
        "group relative h-full rounded-2xl p-4 shadow-md sm:rounded-3xl sm:p-5"
      )}
    >
      <div aria-hidden className={elevatedCardDecorClipClassName}>
        <ElevatedCardDecor hoverAnimation={false} />
      </div>
      <dt className="sr-only">{label}</dt>
      <dd className="relative z-[1] m-0">
        {rating != null ? (
          <ReviewScoreBadge rating={rating} />
        ) : (
          <span
            className={cn(
              "block bg-gradient-to-br bg-clip-text text-2xl font-bold tabular-nums tracking-tight text-transparent sm:text-3xl",
              valueGradientClassName[variant]
            )}
          >
            {value}
          </span>
        )}
        <span className="mt-2 block text-[0.6875rem] font-semibold uppercase leading-snug tracking-widest text-muted-foreground sm:text-xs">
          {label}
        </span>
      </dd>
    </div>
  )
}

export type { AboutStatProps } from "./types"
