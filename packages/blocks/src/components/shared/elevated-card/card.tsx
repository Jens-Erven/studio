import type { ComponentProps } from "react"

import { Card } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { elevatedCardDecorClipClassName, getElevatedCardClassName } from "./class-names"
import { ElevatedCardDecor } from "./decor"

export type ElevatedCardProps = ComponentProps<typeof Card> & {
  /** When false, disables lift, shadow, border, and decor hover effects. Default: true. */
  hoverAnimation?: boolean
  /** When false, keeps hover shadow/border but skips vertical lift. Default: true. */
  hoverLift?: boolean
}

/** Card with shared elevated shell; overrides default Card ring/background/radius. */
export function ElevatedCard({
  className,
  children,
  hoverAnimation = true,
  hoverLift = true,
  ...props
}: ElevatedCardProps) {
  return (
    <Card
      className={cn(
        getElevatedCardClassName({ hoverAnimation, hoverLift }),
        "overflow-visible rounded-3xl bg-gradient-to-b from-secondary via-card to-accent/40 shadow-xl ring-primary/10 dark:ring-border/60",
        className
      )}
      {...props}
    >
      <div aria-hidden className={elevatedCardDecorClipClassName}>
        <ElevatedCardDecor hoverAnimation={hoverAnimation} />
      </div>
      <div className="relative flex h-full min-h-0 flex-col">{children}</div>
    </Card>
  )
}
