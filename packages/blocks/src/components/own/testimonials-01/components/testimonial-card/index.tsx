"use client"

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react"

import { CardContent } from "@workspace/ui/components/card"
import { Rating } from "@workspace/ui/components/rating"
import { cn } from "@workspace/ui/lib/utils"
import { ArrowUpRightIcon, BriefcaseBusinessIcon, MapPinIcon, QuoteIcon } from "lucide-react"

import { useFeaturedProjectGalleryBridgeOptional } from "../../../featured-projects-01/project-gallery-bridge"
import { ElevatedCard } from "../../../../shared/elevated-card"

import type { TestimonialCardProps } from "./types"

function parseRole(role: string) {
  const [location, works] = role.split(" - ", 2)
  return {
    location: (location ?? "").trim(),
    works: (works ?? "").trim(),
  }
}

function formatRating(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

export function TestimonialCard({ item, onHoverChange }: TestimonialCardProps) {
  const galleryBridge = useFeaturedProjectGalleryBridgeOptional()
  const [isHovered, setIsHovered] = useState(false)
  const [overflowDistance, setOverflowDistance] = useState(0)
  const quoteViewportRef = useRef<HTMLDivElement | null>(null)
  const quoteContentRef = useRef<HTMLParagraphElement | null>(null)

  useEffect(() => {
    const updateOverflow = () => {
      const viewport = quoteViewportRef.current
      const content = quoteContentRef.current
      if (!viewport || !content) return

      const nextOverflow = Math.max(0, content.scrollHeight - viewport.clientHeight)
      setOverflowDistance(nextOverflow)
    }

    updateOverflow()

    const resizeObserver = new ResizeObserver(() => updateOverflow())
    if (quoteViewportRef.current) resizeObserver.observe(quoteViewportRef.current)
    if (quoteContentRef.current) resizeObserver.observe(quoteContentRef.current)

    return () => resizeObserver.disconnect()
  }, [item.quote])

  const scrollDownDurationMs = useMemo(() => {
    const speedPxPerSecond = 12
    const durationMs = (overflowDistance / speedPxPerSecond) * 1000
    return Math.min(24000, Math.max(6000, Math.round(durationMs)))
  }, [overflowDistance])

  const quoteTransformStyle = useMemo(
    () => ({
      transform: `translateY(${isHovered ? -overflowDistance : 0}px)`,
      transitionProperty: "transform",
      transitionDuration: `${scrollDownDurationMs}ms`,
      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    }),
    [isHovered, overflowDistance, scrollDownDurationMs]
  )

  const roleMeta = useMemo(() => parseRole(item.role), [item.role])

  const handleMouseEnter = () => {
    setIsHovered(true)
    onHoverChange(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    onHoverChange(false)
  }

  const handleProjectRefClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const projectId = item.projectRef?.projectId
    if (!projectId || !galleryBridge) return

    event.preventDefault()
    galleryBridge.openProject(projectId)
  }

  return (
    <ElevatedCard
      className={cn("testimonial-card h-[300px] min-h-0 w-[360px] shrink-0 gap-0 overflow-hidden px-6 py-6")}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardContent className="relative flex h-full flex-col p-0">
        <div ref={quoteViewportRef} className="relative min-h-0 flex-1 overflow-hidden">
          {overflowDistance > 0 ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-7 bg-gradient-to-t from-card via-card/70 to-transparent"
            />
          ) : null}
          <QuoteIcon className="pointer-events-none absolute top-0 left-0 z-20 size-5 text-primary/70" />
          <div className="relative pr-5 pl-7">
            <p
              ref={quoteContentRef}
              style={quoteTransformStyle}
              className="text-[1.06rem] leading-relaxed font-medium text-foreground/95"
            >
              {item.quote}
            </p>
          </div>
        </div>
        <div className="relative mt-4 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-amber-50/70 px-2.5 py-1 dark:border-amber-300/20 dark:bg-amber-950/20">
            <Rating readOnly value={item.rating} max={5} precision={0.5} variant="yellow" size={15} />
            <span className="text-[0.7rem] font-semibold tracking-wide text-amber-700 dark:text-amber-300">
              {formatRating(item.rating)}/5
            </span>
          </div>
          {item.projectRef ? (
            item.projectRef.href ? (
              <a
                href={item.projectRef.href}
                data-project-ref={item.projectRef.projectId}
                onClick={handleProjectRefClick}
                className="inline-flex h-7 w-fit shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/8 px-2.5 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-primary uppercase transition-colors hover:bg-primary/15"
              >
                {item.projectRef.label}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            ) : (
              <span
                data-project-ref={item.projectRef.projectId}
                className="inline-flex h-7 w-fit shrink-0 items-center rounded-full border border-border/80 bg-muted/70 px-2.5 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-foreground uppercase"
              >
                {item.projectRef.label}
              </span>
            )
          ) : null}
        </div>
        <div className="mt-5 border-t border-border/70 pt-4">
          <p className="text-sm font-semibold tracking-tight text-foreground">{item.author}</p>
          <div className="mt-1.5 space-y-1.5">
            {roleMeta.location ? (
              <p className="flex items-start gap-1.5 text-xs font-medium tracking-wide text-muted-foreground">
                <MapPinIcon className="mt-0.5 size-3.5 shrink-0 text-primary/80" />
                <span>{roleMeta.location}</span>
              </p>
            ) : null}
            {roleMeta.works ? (
              <p className="flex items-start gap-1.5 text-xs font-medium tracking-wide text-muted-foreground">
                <BriefcaseBusinessIcon className="mt-0.5 size-3.5 shrink-0 text-primary/80" />
                <span>{roleMeta.works}</span>
              </p>
            ) : null}
          </div>
        </div>
      </CardContent>
    </ElevatedCard>
  )
}
