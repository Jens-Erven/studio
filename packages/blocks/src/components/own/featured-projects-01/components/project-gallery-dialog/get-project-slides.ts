import type { FeaturedProjects01Item } from "../../types"

export type ProjectGallerySlide = {
  src: string
  alt: string
}

export function getProjectSlides(project: FeaturedProjects01Item): ProjectGallerySlide[] {
  const slides: ProjectGallerySlide[] = []

  if (project.image) {
    slides.push(project.image)
  }

  if (project.gallery?.length) {
    for (const slide of project.gallery) {
      if (!slides.some((existing) => existing.src === slide.src)) {
        slides.push(slide)
      }
    }
  }

  return slides
}

export function projectHasGallery(project: FeaturedProjects01Item): boolean {
  return getProjectSlides(project).length > 0
}
