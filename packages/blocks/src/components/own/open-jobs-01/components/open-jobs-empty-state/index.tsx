import { Button } from "@workspace/ui/components/button"

import type { OpenJobsEmptyStateProps } from "./types"

export function OpenJobsEmptyState({ emptyState }: OpenJobsEmptyStateProps) {
  return (
    <div className="mx-auto mt-12 max-w-xl rounded-2xl border bg-card p-8 text-center shadow-sm">
      <h3 className="text-xl font-semibold">{emptyState.title}</h3>
      <p className="mt-2 text-muted-foreground">{emptyState.description}</p>
      <Button asChild variant="outline" className="mt-5">
        <a href={emptyState.ctaHref}>{emptyState.ctaLabel}</a>
      </Button>
    </div>
  )
}

export type { OpenJobsEmptyStateProps } from "./types"
