"use client"

import { Rating } from "@workspace/ui/components/rating"
import { cn } from "@workspace/ui/lib/utils"

import { formatReviewScore } from "./utils"

export type ReviewScoreBadgeProps = {
  rating: number
  starSize?: number
  className?: string
}

export function ReviewScoreBadge({ rating, starSize = 16, className }: ReviewScoreBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-amber-50/70 px-2.5 py-1 dark:border-amber-300/20 dark:bg-amber-950/20",
        className
      )}
    >
      <Rating readOnly value={rating} max={5} precision={0.5} variant="yellow" size={starSize} />
      <span className="text-[0.7rem] font-semibold tracking-wide text-amber-700 dark:text-amber-300">
        {formatReviewScore(rating)}/5
      </span>
    </div>
  )
}

export { formatReviewScore } from "./utils"
