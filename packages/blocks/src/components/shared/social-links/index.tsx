import { FacebookIcon } from "@workspace/ui/components/icons/lucide-facebook"
import { InstagramIcon } from "@workspace/ui/components/icons/lucide-instagram"
import { TwitterIcon } from "@workspace/ui/components/icons/lucide-twitter"
import { YoutubeIcon } from "@workspace/ui/components/icons/lucide-youtube"
import { cn } from "@workspace/ui/lib/utils"

import type { SocialLink, SocialLinksProps } from "./types"

const iconProps = {
  strokeWidth: 2,
  className: "shrink-0",
} as const

const normalizeHostname = (url: string): string | null => {
  try {
    return new URL(url).hostname.toLowerCase()
  } catch {
    return null
  }
}

const getSocialPlatform = (url: string) => {
  const host = normalizeHostname(url)

  if (!host) return null
  if (host.includes("instagram.com")) return "instagram"
  if (host.includes("twitter.com") || host.includes("x.com")) return "twitter"
  if (host.includes("facebook.com") || host.includes("fb.com")) return "facebook"
  if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube"
  if (host.includes("tiktok.com")) return "tiktok"

  return null
}

const getSocialLabel = (url: string, providedLabel?: string) => {
  if (providedLabel) return providedLabel
  const platform = getSocialPlatform(url)

  switch (platform) {
    case "instagram":
      return "Instagram"
    case "twitter":
      return "Twitter"
    case "facebook":
      return "Facebook"
    case "youtube":
      return "YouTube"
    case "tiktok":
      return "TikTok"
    default:
      return "Social link"
  }
}

function TikTokIcon({
  size = 20,
  className,
  ...props
}: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.38 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V8.5a8.16 8.16 0 0 0 4.77 1.52V6.67a4.85 4.85 0 0 1-1.86-.02z" />
    </svg>
  )
}

function getSocialIcon(social: SocialLink, size: number) {
  if (social.icon) return social.icon

  switch (getSocialPlatform(social.url)) {
    case "instagram":
      return <InstagramIcon aria-hidden="true" size={size} {...iconProps} />
    case "twitter":
      return <TwitterIcon aria-hidden="true" size={size} {...iconProps} />
    case "facebook":
      return <FacebookIcon aria-hidden="true" size={size} {...iconProps} />
    case "youtube":
      return <YoutubeIcon aria-hidden="true" size={size} {...iconProps} />
    case "tiktok":
      return <TikTokIcon size={size} className={iconProps.className} />
    default:
      return (
        <span aria-hidden="true" className="inline-flex size-5 items-center justify-center text-sm font-semibold">
          @
        </span>
      )
  }
}

export function SocialLinks({ socials, className, iconSize = 20 }: SocialLinksProps) {
  if (socials.length === 0) return null

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {socials.map((social) => (
        <a
          href={social.url}
          key={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={getSocialLabel(social.url, social.label)}
          title={getSocialLabel(social.url, social.label)}
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          {getSocialIcon(social, iconSize)}
        </a>
      ))}
    </div>
  )
}

export type { SocialLink, SocialLinksProps } from "./types"
