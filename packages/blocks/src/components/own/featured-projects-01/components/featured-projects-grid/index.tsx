import type { FeaturedProjects01Item } from "../../types"
import { FeaturedProjectCard } from "../featured-project-card"

type FeaturedProjectsGridProps = {
  projects: FeaturedProjects01Item[]
  tilePalettes: string[]
  fallbackPalette: string
}

export function FeaturedProjectsGrid({ projects, tilePalettes, fallbackPalette }: FeaturedProjectsGridProps) {
  return (
    <>
      <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={`${project.title}-${project.year}`}>
            <FeaturedProjectCard
              project={project}
              palette={tilePalettes[index % tilePalettes.length] ?? fallbackPalette}
            />
          </li>
        ))}
      </ul>
    </>
  )
}
