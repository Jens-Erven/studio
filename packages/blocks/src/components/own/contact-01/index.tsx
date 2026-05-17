import { AspectRatio } from "@workspace/ui/components/aspect-ratio"
import { cn } from "@workspace/ui/lib/utils"

import { ElevatedCardDecor, elevatedCardClassName, elevatedCardDecorClipClassName } from "../../shared/elevated-card"
import { MediaFallback } from "../../shared/media-fallback"
import { SectionContainer, SectionDescription, SectionEyebrow, SectionRoot, SectionTitle } from "../../shared/section"
import { ContactFormCard } from "./components/contact-form-card"
import { ContactInfoCard } from "./components/contact-info-card"
import type { Contact01Props } from "./types"

export function Contact01({
  sectionId = "contact",
  eyebrow,
  title,
  description,
  infoItems,
  form,
  image,
}: Contact01Props) {
  return (
    <SectionRoot id={sectionId} align="center">
      <SectionContainer>
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <SectionTitle className="my-3">{title}</SectionTitle>
          <SectionDescription>{description}</SectionDescription>
        </div>

        <ul className="mt-12 grid grid-cols-1 items-start gap-4 md:grid-cols-3">
          {infoItems.map((item) => (
            <li key={`${item.title}-${item.value}`}>
              <ContactInfoCard item={item} />
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:items-center">
          <div className={cn(elevatedCardClassName, "p-0 lg:col-span-8")}>
            <div aria-hidden className={elevatedCardDecorClipClassName}>
              <ElevatedCardDecor hoverAnimation={false} />
            </div>
            <AspectRatio ratio={16 / 10} className="relative">
              {image ? (
                <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
              ) : (
                <MediaFallback />
              )}
            </AspectRatio>
          </div>

          <div className="lg:col-span-4 lg:-ml-28 lg:self-center">
            <ContactFormCard form={form} />
          </div>
        </div>
      </SectionContainer>
    </SectionRoot>
  )
}

export { ContactFormCard } from "./components/contact-form-card"
export type { ContactFormCardProps } from "./components/contact-form-card"
export { ContactInfoCard } from "./components/contact-info-card"
export type { ContactInfoCardProps } from "./components/contact-info-card"
export type { Contact01FormContent, Contact01InfoItem, Contact01Props } from "./types"
