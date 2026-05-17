import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, BriefcaseIcon, MapPinIcon } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"

import { ApplyForm } from "@/components/apply-form"
import { MotionSection } from "@/components/motion-section"
import { SiteHeader } from "@/components/site-header"
import { jobs } from "@/lib/content"

type ApplyPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({
  params,
}: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params
  const job = jobs.find((j) => j.slug === slug)
  if (!job) return { title: "Vacature niet gevonden · Gilles Technics" }
  return {
    title: `Solliciteer voor ${job.title} · Gilles Technics`,
    description: job.summary,
  }
}

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params
  const job = jobs.find((j) => j.slug === slug)
  if (!job) notFound()

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <MotionSection reveal="mount" size="section">
        <section className="relative overflow-hidden border-b bg-muted/40">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklab,var(--color-primary)_18%,transparent),transparent_70%)]"
          />
          <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 lg:px-8">
            <Link
              href="/#careers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeftIcon className="size-4" />
              Terug naar vacatures
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="border-foreground/15 bg-background/60 font-normal"
              >
                <BriefcaseIcon
                  data-icon="inline-start"
                  className="size-3"
                />
                {job.type}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPinIcon className="size-3.5" />
                {job.location}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Solliciteer voor {job.title}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">{job.summary}</p>
          </div>
        </section>
        </MotionSection>

        <MotionSection>
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:gap-12 lg:px-8">
            <aside className="lg:col-span-1">
              <h2 className="text-base font-semibold">Wat je zal doen</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border bg-card p-5 ring-1 ring-foreground/5">
                <p className="text-sm font-medium">Liever via e-mail solliciteren?</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  We lezen elk bericht persoonlijk.
                </p>
                <a
                  href={`mailto:jobs@gillestechnics.example?subject=${encodeURIComponent(
                    `Sollicitatie: ${job.title}`,
                  )}`}
                  className="mt-3 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  jobs@gillestechnics.example
                </a>
              </div>
            </aside>

            <div className="lg:col-span-2">
              <ApplyForm slug={job.slug} title={job.title} />
            </div>
          </div>
        </section>
        </MotionSection>
      </main>
    </div>
  )
}
