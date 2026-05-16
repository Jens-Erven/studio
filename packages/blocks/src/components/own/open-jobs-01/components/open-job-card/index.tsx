import { ArrowRightIcon, BriefcaseIcon, MapPinIcon } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { ElevatedCard } from "../../../../shared/elevated-card"

import type { OpenJobCardProps } from "./types"

export function OpenJobCard({ job, applyHrefPrefix, applyLabel }: OpenJobCardProps) {
  return (
    <ElevatedCard className={cn("flex h-full flex-col")}>
      <CardHeader className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-foreground/15 bg-background/60 font-normal">
            <BriefcaseIcon data-icon="inline-start" className="size-3" />
            {job.type}
          </Badge>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPinIcon className="size-3.5" />
            {job.location}
          </span>
        </div>
        <CardTitle className="mt-3 text-xl">{job.title}</CardTitle>
        <CardDescription className="mt-1 text-pretty">{job.summary}</CardDescription>
      </CardHeader>
      <CardContent className="relative flex flex-1 flex-col">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {job.responsibilities.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex-1" />
        <Button asChild className="mt-2 w-full">
          <a href={`${applyHrefPrefix}/${job.slug}/apply`}>
            {applyLabel}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </CardContent>
    </ElevatedCard>
  )
}

export type { OpenJobCardProps } from "./types"
