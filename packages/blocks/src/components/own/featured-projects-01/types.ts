export type FeaturedProjects01Icon =
  | "sun"
  | "snowflake"
  | "lightbulb"
  | "factory"
  | "plug"
  | "warehouse"

export type FeaturedProjects01Item = {
  /** Stable id for deep links from testimonials and URL hash (`#projects?project=…`). */
  id: string
  title: string
  location: string
  year: number
  summary: string
  tags: string[]
  icon: FeaturedProjects01Icon
  image?: {
    src: string
    alt: string
  }
  gallery?: {
    src: string
    alt: string
  }[]
}

export type FeaturedProjects01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  description: string
  projects: FeaturedProjects01Item[]
  tilePalettes?: string[]
}
