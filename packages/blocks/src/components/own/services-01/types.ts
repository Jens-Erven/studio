import type { ComponentType, SVGProps } from "react"

export type Services01Item = {
  title: string
  description: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

export type Services01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  description: string
  items: Services01Item[]
}
