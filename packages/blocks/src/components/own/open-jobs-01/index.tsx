import { SectionContainer, SectionDescription, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"

import { OpenJobCard } from "./components/open-job-card"
import { OpenJobsEmptyState } from "./components/open-jobs-empty-state"
import { DEFAULT_APPLY_HREF_PREFIX, DEFAULT_APPLY_LABEL } from "./constants"
import type { OpenJobs01Props } from "./types"

export function OpenJobs01({
  sectionId = "careers",
  eyebrow,
  title,
  description,
  jobs,
  applyHrefPrefix = DEFAULT_APPLY_HREF_PREFIX,
  applyLabel = DEFAULT_APPLY_LABEL,
  emptyState,
}: OpenJobs01Props) {
  const jobsGridClassName =
    jobs.length === 1
      ? "mt-12 mx-auto grid max-w-xl grid-cols-1 gap-5"
      : jobs.length === 2
        ? "mt-12 mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2"
        : "mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"

  return (
    <SectionRoot id={sectionId} align="center" surface="borderedMuted">
      <SectionContainer>
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <SectionTitle className="my-3">{title}</SectionTitle>
          <SectionDescription>{description}</SectionDescription>
        </div>

        {jobs.length === 0 ? (
          <OpenJobsEmptyState emptyState={emptyState} />
        ) : (
          <ul className={jobsGridClassName}>
            {jobs.map((job) => (
              <li key={job.slug}>
                <OpenJobCard job={job} applyHrefPrefix={applyHrefPrefix} applyLabel={applyLabel} />
              </li>
            ))}
          </ul>
        )}
      </SectionContainer>
    </SectionRoot>
  )
}

export { OpenJobCard } from "./components/open-job-card"
export type { OpenJobCardProps } from "./components/open-job-card"
export { OpenJobsEmptyState } from "./components/open-jobs-empty-state"
export type { OpenJobsEmptyStateProps } from "./components/open-jobs-empty-state"
export type { OpenJobs01EmptyState, OpenJobs01Item, OpenJobs01Props } from "./types"
