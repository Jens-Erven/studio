export type Hero01Highlight = {
  label: string
  icon?: "zap" | "shield" | "none"
  prefix?: string
}

export type Hero01Props = {
  badge: string
  title: string
  titleAccent: string
  description: string
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
  highlights: Hero01Highlight[]
}
