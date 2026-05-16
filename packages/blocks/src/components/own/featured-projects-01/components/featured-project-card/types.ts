import type { FeaturedProjects01Item } from "../../types"

export type FeaturedProjectCardProps = {
  project: FeaturedProjects01Item
  palette: string
  onOpen?: () => void
}
