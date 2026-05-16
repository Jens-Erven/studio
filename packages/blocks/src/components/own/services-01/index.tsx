import { SectionContainer, SectionDescription, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"

import { ServiceCard } from "./components/service-card"
import type { Services01Props } from "./types"

export function Services01({ sectionId = "services", eyebrow, title, description, items }: Services01Props) {
  return (
    <SectionRoot id={sectionId} align="center">
      <SectionContainer>
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <SectionTitle className="my-3">{title}</SectionTitle>
          <SectionDescription>{description}</SectionDescription>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-5">
          {items.map((item) => (
            <li
              key={item.title}
              className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <ServiceCard item={item} />
            </li>
          ))}
        </ul>
      </SectionContainer>
    </SectionRoot>
  )
}

export { ServiceCard } from "./components/service-card"
export type { ServiceCardProps } from "./components/service-card"
export type { Services01Item, Services01Props } from "./types"
