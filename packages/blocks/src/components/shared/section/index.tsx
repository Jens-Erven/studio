"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

type SectionContextValue = {
  align: "left" | "center" | "right"
}

const SectionContext = React.createContext<SectionContextValue | null>(null)

function useSectionContext(componentName: string) {
  const context = React.useContext(SectionContext)
  if (!context) {
    throw new Error(`${componentName} must be used inside Section.Root.`)
  }
  return context
}

const ROOT_SPACING = {
  default: "py-20 sm:py-28",
  compact: "py-8 sm:py-16 lg:py-24",
} as const

const ROOT_SURFACE = {
  default: "",
  muted: "bg-muted/40",
  borderedMuted: "border-t bg-muted/40",
} as const

const ALIGN = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const

const EYEBROW_TONE = {
  primary: "text-primary",
  muted: "text-muted-foreground",
  foreground: "text-foreground",
} as const

const TITLE_TONE = {
  foreground: "text-foreground",
  primary: "text-primary",
  muted: "text-muted-foreground",
} as const

export function SectionRoot({
  className,
  spacing = "default",
  surface = "default",
  align = "left",
  ...props
}: React.ComponentProps<"section"> & {
  spacing?: keyof typeof ROOT_SPACING
  surface?: keyof typeof ROOT_SURFACE
  align?: keyof typeof ALIGN
}) {
  const context = React.useMemo(() => ({ align }), [align])

  return (
    <SectionContext.Provider value={context}>
      <section className={cn("scroll-mt-24", ROOT_SPACING[spacing], ROOT_SURFACE[surface], className)} {...props} />
    </SectionContext.Provider>
  )
}

export function SectionContainer({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />
}

export function SectionEyebrow({
  className,
  tone = "primary",
  align,
  ...props
}: React.ComponentProps<"p"> & { tone?: keyof typeof EYEBROW_TONE; align?: keyof typeof ALIGN }) {
  const context = useSectionContext("Section.Eyebrow")
  return (
    <p
      className={cn(
        "text-sm font-medium tracking-wider uppercase",
        EYEBROW_TONE[tone],
        ALIGN[align ?? context.align],
        className
      )}
      {...props}
    />
  )
}

export function SectionTitle({
  className,
  tone = "foreground",
  align,
  ...props
}: React.ComponentProps<"h2"> & { tone?: keyof typeof TITLE_TONE; align?: keyof typeof ALIGN }) {
  const context = useSectionContext("Section.Title")
  return (
    <h2
      className={cn(
        "text-4xl font-semibold tracking-tight sm:text-4xl",
        TITLE_TONE[tone],
        ALIGN[align ?? context.align],
        className
      )}
      {...props}
    />
  )
}

export function SectionDescription({
  className,
  align,
  ...props
}: React.ComponentProps<"p"> & { align?: keyof typeof ALIGN }) {
  const context = useSectionContext("Section.Description")
  return <p className={cn("text-lg text-muted-foreground", ALIGN[align ?? context.align], className)} {...props} />
}

export const Section = {
  Root: SectionRoot,
  Container: SectionContainer,
  Eyebrow: SectionEyebrow,
  Title: SectionTitle,
  Description: SectionDescription,
}
