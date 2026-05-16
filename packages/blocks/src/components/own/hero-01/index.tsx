import { ArrowRightIcon, PhoneIcon, ShieldCheckIcon, ZapIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

import type { Hero01Highlight, Hero01Props } from "./types"

const renderHighlightIcon = (icon?: Hero01Highlight["icon"]) => {
  if (icon === "zap") {
    return <ZapIcon className="size-4 text-primary" />
  }

  if (icon === "shield") {
    return <ShieldCheckIcon className="size-4 text-primary" />
  }

  return null
}

export function Hero01({
  badge,
  title,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  highlights,
}: Hero01Props) {
  return (
    <section className="relative overflow-hidden border-b">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_0%,color-mix(in_oklab,var(--color-primary)_22%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--color-foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-foreground)_6%,transparent)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(50%_50%_at_50%_0%,black,transparent_85%)]"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-24 lg:px-8 lg:pt-36 lg:pb-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur">
          <span className="size-1.5 rounded-full bg-primary" />
          {badge}
        </span>

        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {title} <span className="text-primary">{titleAccent}</span>
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          {description}
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-11 px-5">
            <a href={primaryCta.href}>
              <PhoneIcon data-icon="inline-start" />
              {primaryCta.label}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 px-5">
            <a href={secondaryCta.href}>
              {secondaryCta.label}
              <ArrowRightIcon data-icon="inline-end" />
            </a>
          </Button>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {highlights.map((highlight) => (
            <li key={highlight.label} className="inline-flex items-center gap-2">
              {renderHighlightIcon(highlight.icon)}
              {highlight.prefix ? (
                <span className="font-mono text-primary">{highlight.prefix}</span>
              ) : null}
              {highlight.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export type { Hero01Highlight, Hero01Props } from "./types"
