"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/ui/components/accordion"
import { SectionContainer, SectionEyebrow, SectionRoot } from "../../../shared/section"

export type FAQs = {
  question: string
  answer: string
}[]

export type FAQProps = {
  faqItems: FAQs
  eyebrow?: string
  title?: string
  description?: string
}

export function FAQ({
  faqItems,
  eyebrow = "FAQ",
  title = "Need Help? We've Got Answers",
  description = "Explore our most commonly asked questions and find the information you need.",
}: FAQProps) {
  return (
    <SectionRoot spacing="compact" align="center">
      <SectionContainer>
        <div className="mb-12 space-y-4 text-center sm:mb-16 lg:mb-24">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">{title}</h2>
          <p className="text-muted-foreground text-xl">{description}</p>
        </div>

        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger className="text-lg">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionContainer>
    </SectionRoot>
  )
}

export default FAQ

