import { Factory, Lightbulb, MapPinIcon, Plug, Snowflake, Sun, Warehouse } from "lucide-react"
import type { KeyboardEvent } from "react"

import type { FeaturedProjects01Icon } from "../../types"

import { AspectRatio } from "@workspace/ui/components/aspect-ratio"
import { Badge } from "@workspace/ui/components/badge"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { ElevatedCard } from "../../../../shared/elevated-card"
import { MediaFallback } from "../../../../shared/media-fallback"
import type { FeaturedProjectCardProps } from "./types"

function getProjectIcon(icon: FeaturedProjects01Icon) {
  if (icon === "sun") return Sun
  if (icon === "snowflake") return Snowflake
  if (icon === "lightbulb") return Lightbulb
  if (icon === "factory") return Factory
  if (icon === "plug") return Plug
  return Warehouse
}

export function FeaturedProjectCard({ project, palette, onOpen }: FeaturedProjectCardProps) {
  const Icon = getProjectIcon(project.icon)
  const isInteractive = Boolean((project.image || project.gallery?.length) && onOpen)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!onOpen) return
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onOpen()
    }
  }

  return (
    <ElevatedCard
      hoverLift={false}
      className={cn("h-full p-0", isInteractive && "cursor-pointer")}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={isInteractive ? onOpen : undefined}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
    >
      <AspectRatio ratio={4 / 3} className="overflow-hidden rounded-t-3xl">
        <div className="relative size-full">
          {project.image ? (
            <img
              src={project.image.src}
              alt={project.image.alt}
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
            />
          ) : (
            <MediaFallback palette={palette} Icon={Icon} />
          )}
          <Badge
            variant="secondary"
            className="absolute top-5 right-5 z-10 border border-foreground/10 bg-background/85 font-mono text-xs font-medium text-foreground/80 backdrop-blur"
          >
            {project.year}
          </Badge>
        </div>
      </AspectRatio>

      <CardHeader className="relative px-5 pt-5">
        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPinIcon className="size-3.5" />
          {project.location}
        </p>
        <CardTitle className="mt-1 text-lg">{project.title}</CardTitle>
      </CardHeader>
      <CardContent className="relative px-5 pb-5">
        <CardDescription className="text-pretty">{project.summary}</CardDescription>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="border-foreground/15 bg-background/60 font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </ElevatedCard>
  )
}

export type { FeaturedProjectCardProps } from "./types"

