export type OpenJobs01Item = {
  slug: string
  title: string
  location: string
  type: string
  summary: string
  responsibilities: string[]
}

export type OpenJobs01EmptyState = {
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export type OpenJobs01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  description: string
  jobs: OpenJobs01Item[]
  applyHrefPrefix?: string
  applyLabel?: string
  emptyState: OpenJobs01EmptyState
}
