"use client"

import { useCallback, useEffect, useState } from "react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import { PROJECT_CAROUSEL_ARROW_OVERLAY_CLASS } from "../../constants"
import {
  findFeaturedProjectById,
  useFeaturedProjectGalleryBridgeOptional,
} from "../../project-gallery-bridge"
import type { FeaturedProjects01Item } from "../../types"
import { CarouselEdgeFades } from "../carousel-edge-fades"
import { CarouselPagination } from "../carousel-pagination"
import { FeaturedProjectCard } from "../featured-project-card"
import { ProjectGalleryDialog } from "../project-gallery-dialog"
import { projectHasGallery } from "../project-gallery-dialog/get-project-slides"

type FeaturedProjectsCarouselProps = {
  projects: FeaturedProjects01Item[]
  tilePalettes: string[]
  fallbackPalette: string
}

export function FeaturedProjectsCarousel({
  projects,
  tilePalettes,
  fallbackPalette,
}: FeaturedProjectsCarouselProps) {
  const galleryBridge = useFeaturedProjectGalleryBridgeOptional()
  const [galleryProject, setGalleryProject] = useState<FeaturedProjects01Item | null>(null)
  const [galleryOpen, setGalleryOpen] = useState(false)

  const openGallery = useCallback((project: FeaturedProjects01Item) => {
    if (!projectHasGallery(project)) return
    setGalleryProject(project)
    setGalleryOpen(true)
  }, [])

  const openGalleryById = useCallback(
    (projectId: string) => {
      const project = findFeaturedProjectById(projects, projectId)
      if (project) openGallery(project)
    },
    [openGallery, projects]
  )

  useEffect(() => {
    if (!galleryBridge) return
    galleryBridge.registerController({ openById: openGalleryById })
    return () => galleryBridge.registerController(null)
  }, [galleryBridge, openGalleryById])

  const handleGalleryOpenChange = (open: boolean) => {
    setGalleryOpen(open)
    if (!open) setGalleryProject(null)
  }

  return (
    <>
      <div className="mt-12">
        <Carousel
          className="w-full"
          opts={{
            align: "start",
            loop: false,
            slidesToScroll: 1,
            containScroll: "trimSnaps",
          }}
        >
          <div className="relative">
            <CarouselEdgeFades />

            <CarouselPrevious
              variant="secondary"
              className={cn(PROJECT_CAROUSEL_ARROW_OVERLAY_CLASS, "left-2 sm:left-3")}
            />
            <CarouselNext
              variant="secondary"
              className={cn(PROJECT_CAROUSEL_ARROW_OVERLAY_CLASS, "right-2 sm:right-3")}
            />

            <CarouselContent className="-ml-4 items-stretch py-6 md:-ml-5 md:py-8">
              {projects.map((project, index) => (
                <CarouselItem
                  key={project.id}
                  className="basis-[86%] pl-4 sm:basis-[70%] md:basis-[52%] md:pl-5 lg:basis-[40%] xl:basis-[34%]"
                >
                  <div className="px-1">
                    <FeaturedProjectCard
                      project={project}
                      palette={tilePalettes[index % tilePalettes.length] ?? fallbackPalette}
                      onOpen={projectHasGallery(project) ? () => openGallery(project) : undefined}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>

          <div className="mt-6 flex justify-center sm:mt-8">
            <CarouselPagination />
          </div>
        </Carousel>
      </div>

      <ProjectGalleryDialog
        project={galleryProject}
        open={galleryOpen}
        onOpenChange={handleGalleryOpenChange}
      />
    </>
  )
}
