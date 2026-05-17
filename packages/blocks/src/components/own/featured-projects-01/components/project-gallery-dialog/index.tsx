"use client"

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
import { AspectRatio } from "@workspace/ui/components/aspect-ratio"
import { cn } from "@workspace/ui/lib/utils"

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
        <DialogHeader className="space-y-1 border-b px-6 py-5 text-left">
          <DialogTitle className="text-lg">{project.title}</DialogTitle>
          <DialogDescription>
            {project.location} · {project.year}
          </DialogDescription>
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
                  className="top-1/2 left-3 size-9 -translate-y-1/2 border border-foreground/10 bg-background/90 shadow-sm backdrop-blur"
                />
                <CarouselNext
                  variant="secondary"
                  className="top-1/2 right-3 size-9 -translate-y-1/2 border border-foreground/10 bg-background/90 shadow-sm backdrop-blur"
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
