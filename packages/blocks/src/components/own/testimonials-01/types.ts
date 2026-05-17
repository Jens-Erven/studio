export type Testimonials01ProjectRef = {
  label: string
  href?: string
  projectId?: string
}

export type Testimonials01Item = {
  quote: string
  author: string
  role: string
  rating: number
  projectRef?: Testimonials01ProjectRef
}

export type Testimonials01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  items: Testimonials01Item[]
  /** Suffix after the count, e.g. `"beoordelingen"` → `(9 beoordelingen)`. Defaults to `"reviews"`. */
  itemsCountLabel?: string
  topRowDurationSeconds?: number
  bottomRowDurationSeconds?: number
}
