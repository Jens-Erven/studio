export type Contact01InfoIcon = "phone" | "mail" | "map-pin" | "user-plus"

import type { SocialLink } from "../../shared/social-links"

export type Contact01InfoItem = {
  title: string
  value: string
  href?: string
  icon: Contact01InfoIcon
  socials?: SocialLink[]
}

export type Contact01FormContent = {
  title: string
  description: string
  nameLabel: string
  emailLabel: string
  subjectLabel: string
  messageLabel: string
  namePlaceholder: string
  emailPlaceholder: string
  subjectPlaceholder: string
  messagePlaceholder: string
  submitLabel: string
  privacyText: string
  privacyLinkLabel: string
  privacyLinkHref: string
}

export type Contact01Image = {
  src: string
  alt: string
}

export type Contact01Props = {
  sectionId?: string
  eyebrow: string
  title: string
  description: string
  infoItems: Contact01InfoItem[]
  form: Contact01FormContent
  image?: Contact01Image
}
