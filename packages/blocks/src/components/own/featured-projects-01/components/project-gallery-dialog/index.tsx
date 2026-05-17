"use client"

import { MapPinIcon } from "lucide-react"

import { AspectRatio } from "@workspace/ui/components/aspect-ratio"
import { Badge } from "@workspace/ui/components/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { cn } from "@workspace/ui/lib/utils"

import { PROJECT_CAROUSEL_ARROW_SURFACE_CLASS } from "../../constants"
import { getProjectSlides } from "./get-project-slides"
import type { ProjectGalleryDialogProps } from "./types"

export function ProjectGalleryDialog({ project, open, onOpenChange }: ProjectGalleryDialogProps) {
  const slides = project ? getProjectSlides(project) : []
  const hasMultipleSlides = slides.length > 1

  if (!project || slides.length === 0) {
    return null
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "gap-0 overflow-hidden p-0 sm:max-w-3xl",
          hasMultipleSlides && "pb-6"
        )}
        showCloseButton
      >
        <DialogHeader className="space-y-3 border-b px-6 py-5 text-left">
          <div className="space-y-2">
            <DialogTitle className="text-lg">{project.title}</DialogTitle>
            <DialogDescription className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="size-3.5" aria-hidden />
                {project.location}
              </span>
              <span aria-hidden>·</span>
              <span>{project.year}</span>
            </DialogDescription>
            {project.tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5" aria-label="Project tags">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-foreground/15 bg-background/60 font-normal"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
          </div>

        </DialogHeader>

        <section className="relative px-6 py-5" aria-label="Project photos">
          <Carousel
            key={`${project.title}-${project.year}`}
            className="w-full"
            opts={{ loop: hasMultipleSlides }}
          >
            <CarouselContent className="-ml-0">
              {slides.map((slide, index) => (
                <CarouselItem key={`${slide.src}-${index}`} className="pl-0">
                  <AspectRatio ratio={16 / 10} className="overflow-hidden rounded-lg bg-muted">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="size-full object-cover"
                    />
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>

            {hasMultipleSlides ? (
              <>
                <CarouselPrevious
                  variant="secondary"
                  className={cn(
                    PROJECT_CAROUSEL_ARROW_SURFACE_CLASS,
                    "absolute top-1/2 left-3 -translate-y-1/2"
                  )}
                />
                <CarouselNext
                  variant="secondary"
                  className={cn(
                    PROJECT_CAROUSEL_ARROW_SURFACE_CLASS,
                    "absolute top-1/2 right-3 -translate-y-1/2"
                  )}
                />
              </>
            ) : null}
          </Carousel>
        </section>
      </DialogContent>
    </Dialog>
  )
}

export { getProjectSlides } from "./get-project-slides"
export type { ProjectGallerySlide } from "./get-project-slides"
export type { ProjectGalleryDialogProps } from "./types"

