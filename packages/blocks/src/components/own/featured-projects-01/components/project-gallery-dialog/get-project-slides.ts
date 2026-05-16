import type { FeaturedProjects01Item } from "../../types"

export type ProjectGallerySlide = {
  src: string
  alt: string
}

export function getProjectSlides(project: FeaturedProjects01Item): ProjectGallerySlide[] {
  if (project.gallery?.length) return project.gallery
  if (project.image) return [project.image]
  return []
}
