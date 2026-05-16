import { CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"

import { ElevatedCard, elevatedCardIconClassName } from "../../../../shared/elevated-card"

import type { ServiceCardProps } from "./types"

export function ServiceCard({ item }: ServiceCardProps) {
  const Icon = item.icon

  return (
    <ElevatedCard className="h-full">
      <CardHeader className="relative">
        <span aria-hidden className={elevatedCardIconClassName}>
          <Icon className="size-5" />
        </span>
        <CardTitle className="mt-3 text-lg">{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <CardDescription className="text-pretty">{item.description}</CardDescription>
      </CardContent>
    </ElevatedCard>
  )
}

export type { ServiceCardProps } from "./types"
