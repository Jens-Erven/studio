export type About01Stat = {
  label: string
  value?: string
  /** When set, shows the amber review badge (stars + score) instead of a text value. */
  rating?: number
}

export type About01Quote = {
  text: string
  author: string
  role: string
}

export type About01Logo = {
  src: string
  alt: string
}

export type About01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  paragraphs: string[]
  certifications: string[]
  stats: About01Stat[]
  quote: About01Quote
  logo: About01Logo
}
