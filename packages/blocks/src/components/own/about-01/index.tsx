import { CheckCircle2Icon } from "lucide-react"

import { ElevatedCard } from "../../shared/elevated-card"
import { SectionContainer, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"
import { AboutStat } from "./components/about-stat"
import type { About01Props } from "./types"

export function About01({
  sectionId = "about",
  eyebrow,
  title,
  paragraphs,
  certifications,
  stats,
  quote,
  logo,
}: About01Props) {
  return (
    <SectionRoot id={sectionId} surface="muted">
      <SectionContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <div className="flex flex-col">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            <SectionTitle className="my-3">{title}</SectionTitle>

            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "mt-5 text-lg text-muted-foreground" : "mt-4 text-lg text-muted-foreground"}
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-stretch sm:gap-4 lg:mt-auto lg:pt-12">
              {stats.map(({ value, rating, label }, index) => (
                <AboutStat
                  key={label}
                  value={value}
                  rating={rating}
                  label={label}
                  variant={(index % 3) as 0 | 1 | 2}
                />
              ))}
            </dl>
          </div>

          <div className="relative flex flex-col">
            <ElevatedCard className="flex h-full flex-col gap-0 py-0 p-10 sm:p-14">
              <div className="flex flex-col items-start">
                <img src={logo.src} alt={logo.alt} className="size-14" />
                <blockquote className="mt-8 text-2xl leading-snug font-medium text-foreground sm:text-3xl">
                  {quote.text}
                </blockquote>
                <footer className="mt-8 text-sm">
                  <p className="font-semibold">{quote.author}</p>
                  <p className="text-muted-foreground">{quote.role}</p>
                </footer>

                <ul className="mt-8 w-full space-y-3 border-t pt-8">
                  {certifications.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base">
                      <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ElevatedCard>
          </div>
        </div>
      </SectionContainer>
    </SectionRoot>
  )
}

export type { About01Logo, About01Props, About01Quote, About01Stat } from "./types"
