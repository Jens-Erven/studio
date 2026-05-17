"use client"

import { useState } from "react"

import type { FeaturedProjects01Item } from "../../types"
import { FeaturedProjectCard } from "../featured-project-card"
import { ProjectGalleryDialog } from "../project-gallery-dialog"
import { projectHasGallery } from "../project-gallery-dialog/get-project-slides"

type FeaturedProjectsGridProps = {
  projects: FeaturedProjects01Item[]
  tilePalettes: string[]
  fallbackPalette: string
}

export function FeaturedProjectsGrid({ projects, tilePalettes, fallbackPalette }: FeaturedProjectsGridProps) {
  const [galleryProject, setGalleryProject] = useState<FeaturedProjects01Item | null>(null)
  const [galleryOpen, setGalleryOpen] = useState(false)

  const openGallery = (project: FeaturedProjects01Item) => {
    if (!projectHasGallery(project)) return
    setGalleryProject(project)
    setGalleryOpen(true)
  }

  const handleGalleryOpenChange = (open: boolean) => {
    setGalleryOpen(open)
    if (!open) setGalleryProject(null)
  }

  return (
    <>
      <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={`${project.title}-${project.year}`}>
            <FeaturedProjectCard
              project={project}
              palette={tilePalettes[index % tilePalettes.length] ?? fallbackPalette}
              onOpen={projectHasGallery(project) ? () => openGallery(project) : undefined}
            />
          </li>
        ))}
      </ul>

      <ProjectGalleryDialog
        project={galleryProject}
        open={galleryOpen}
        onOpenChange={handleGalleryOpenChange}
      />
    </>
  )
}
