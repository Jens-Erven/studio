import { Mail, MapPin, Phone, UserPlus } from "lucide-react"

import { CardContent } from "@workspace/ui/components/card"

import { ElevatedCard, elevatedCardIconClassName } from "../../../../shared/elevated-card"
import { SocialLinks } from "../../../../shared/social-links"

import type { ContactInfoCardProps } from "./types"

function ContactInfoIcon({
  icon,
  className,
}: {
  icon: ContactInfoCardProps["item"]["icon"]
  className?: string
}) {
  switch (icon) {
    case "phone":
      return <Phone className={className} />
    case "mail":
      return <Mail className={className} />
    case "user-plus":
      return <UserPlus className={className} />
    default:
      return <MapPin className={className} />
  }
}

export function ContactInfoCard({ item }: ContactInfoCardProps) {
  const valueNode = item.href ? (
    <a href={item.href} className="text-sm text-foreground hover:text-primary">
      {item.value}
    </a>
  ) : (
    <p className="text-sm text-foreground">{item.value}</p>
  )

  return (
    <ElevatedCard hoverAnimation={false} className="gap-0 py-0">
      <CardContent className="relative flex items-start gap-4 px-4 py-4 sm:px-5">
        <span aria-hidden className={elevatedCardIconClassName}>
          <ContactInfoIcon icon={item.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-foreground">{item.title}</p>
          {valueNode}
          {item.socials?.length ? (
            <SocialLinks socials={item.socials} className="mt-2.5" iconSize={16} />
          ) : null}
        </div>
      </CardContent>
    </ElevatedCard>
  )
}

export type { ContactInfoCardProps } from "./types"
