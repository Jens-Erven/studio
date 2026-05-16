import type { ComponentType, SVGProps } from "react"

type MediaFallbackProps = {
  palette?: string
  Icon?: ComponentType<SVGProps<SVGSVGElement>>
}

const DEFAULT_PALETTE = "from-primary/30 via-primary/5 to-background"

export function MediaFallback({ palette = DEFAULT_PALETTE, Icon }: MediaFallbackProps) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${palette}`} aria-hidden>
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--color-foreground)_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-foreground)_8%,transparent)_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
      {Icon ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex size-20 items-center justify-center rounded-2xl bg-background/80 text-primary shadow-sm ring-1 ring-foreground/10 backdrop-blur">
            <Icon className="size-9" />
          </span>
        </div>
      ) : null}
    </div>
  )
}
