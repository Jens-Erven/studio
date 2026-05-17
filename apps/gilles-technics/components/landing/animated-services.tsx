"use client"

import { motion, useReducedMotion } from "motion/react"

import {
  SectionContainer,
  SectionRoot,
  ServiceCard,
} from "@workspace/blocks"

import { MotionItem, MotionSectionHeader, MotionStagger } from "@/components/motion/primitives"
import { servicesContent } from "@/lib/content"
import { motionEase } from "@/lib/motion-presets"

/** Icons live in content.ts (client bundle) — not passed from the RSC page. */
export function AnimatedServices() {
  const { sectionId = "services", eyebrow, title, description, items } = servicesContent
  const reduceMotion = useReducedMotion()

  return (
    <SectionRoot id={sectionId} align="center">
      <SectionContainer>
        <MotionSectionHeader eyebrow={eyebrow} title={title} description={description} />

        <MotionStagger className="mt-14 flex flex-wrap justify-center gap-5" reveal="inView">
          {items.map((item) => (
            <MotionItem
              key={item.title}
              variant="scale"
              className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <motion.div
                className="h-full"
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.35, ease: motionEase }}
              >
                <ServiceCard item={item} />
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>
      </SectionContainer>
    </SectionRoot>
  )
}
