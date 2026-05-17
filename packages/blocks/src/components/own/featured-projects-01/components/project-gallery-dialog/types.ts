import type { FeaturedProjects01Item } from "../../types"

export type ProjectGalleryDialogProps = {
  project: FeaturedProjects01Item | null
  open: boolean
  onOpenChange: (open: boolean) => void
}
