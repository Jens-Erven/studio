"use client"

import { useEffect } from "react"

import { SectionContainer, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"
import { FeaturedProjectsCarousel } from "./components/featured-projects-carousel"

import { DEFAULT_TILE_PALETTES, FALLBACK_TILE_PALETTE } from "./constants"
import { useFeaturedProjectGalleryBridgeOptional } from "./project-gallery-bridge"
import type { FeaturedProjects01Props } from "./types"

export function FeaturedProjects01({
  sectionId = "projects",
  eyebrow,
  title,
  description,
  projects,
  tilePalettes = DEFAULT_TILE_PALETTES,
}: FeaturedProjects01Props) {
  const galleryBridge = useFeaturedProjectGalleryBridgeOptional()

  useEffect(() => {
    galleryBridge?.setSectionId(sectionId)
  }, [galleryBridge, sectionId])

  return (
    <SectionRoot id={sectionId}>
      <SectionContainer>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            <SectionTitle className="my-3">{title}</SectionTitle>
          </div>
          <p className="max-w-md text-base text-muted-foreground">{description}</p>
        </div>

        <FeaturedProjectsCarousel
          projects={projects}
          tilePalettes={tilePalettes}
          fallbackPalette={FALLBACK_TILE_PALETTE}
        />
      </SectionContainer>
    </SectionRoot>
  )
}

export { FeaturedProjectCard } from "./components/featured-project-card"
export type { FeaturedProjectCardProps } from "./components/featured-project-card"
export {
  ProjectGalleryDialog,
  getProjectSlides,
  type ProjectGalleryDialogProps,
  type ProjectGallerySlide,
} from "./components/project-gallery-dialog"
export { projectHasGallery } from "./components/project-gallery-dialog/get-project-slides"
export {
  FeaturedProjectGalleryBridgeProvider,
  findFeaturedProjectById,
  useFeaturedProjectGalleryBridge,
  useFeaturedProjectGalleryBridgeOptional,
  type FeaturedProjectGalleryBridgeProviderProps,
} from "./project-gallery-bridge"
export type { FeaturedProjects01Icon, FeaturedProjects01Item, FeaturedProjects01Props } from "./types"
