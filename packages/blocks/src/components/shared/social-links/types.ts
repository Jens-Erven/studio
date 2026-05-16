import type { ReactNode } from "react"

export type SocialLink = {
  url: string
  label?: string
  icon?: ReactNode
}

export type SocialLinksProps = {
  socials: SocialLink[]
  className?: string
  iconSize?: number
}
