"use client"

import {
  About01,
  Contact01,
  FAQ,
  FeaturedProjectGalleryBridgeProvider,
  FeaturedProjects01,
  Footer,
  OpenJobs01,
  Testimonials01,
  type About01Props,
  type Contact01Props,
  type FeaturedProjects01Props,
  type OpenJobs01Props,
  type Testimonials01Props,
} from "@workspace/blocks"

import { AnimatedHero } from "@/components/landing/animated-hero"
import { AnimatedServices } from "@/components/landing/animated-services"
import { MotionReveal } from "@/components/motion/primitives"
import { SiteHeader } from "@/components/site-header"
import type { FaqContent, HeroContent } from "@/lib/content"

type AnimatedLandingPageProps = {
  hero: HeroContent
  about: About01Props
  projects: FeaturedProjects01Props
  testimonials: Testimonials01Props
  faq: FaqContent
  jobs: OpenJobs01Props
  contact: Contact01Props
  footer: {
    socials: { url: string }[]
    companyName: string
    description: string
    pageLinks: { label: string; url: string }[]
    logo: { src: string; alt: string }
  }
}

function SectionReveal({
  children,
  variant = "blur",
}: {
  children: React.ReactNode
  variant?: "blur" | "scale" | "fade"
}) {
  return (
    <MotionReveal reveal="inView" variant={variant} size="section">
      {children}
    </MotionReveal>
  )
}

export function AnimatedLandingPage({
  hero,
  about,
  projects,
  testimonials,
  faq,
  jobs,
  contact,
  footer,
}: AnimatedLandingPageProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <AnimatedHero {...hero} />
        <AnimatedServices />
        <SectionReveal variant="blur">
          <About01 {...about} />
        </SectionReveal>
        <FeaturedProjectGalleryBridgeProvider defaultSectionId={projects.sectionId ?? "projects"}>
          <SectionReveal variant="scale">
            <FeaturedProjects01 {...projects} />
          </SectionReveal>
          <SectionReveal>
            <Testimonials01 {...testimonials} />
          </SectionReveal>
        </FeaturedProjectGalleryBridgeProvider>
        <SectionReveal>
          <div id="faq" className="scroll-mt-24">
            <FAQ {...faq} />
          </div>
        </SectionReveal>
        <SectionReveal variant="blur">
          <OpenJobs01 {...jobs} />
        </SectionReveal>
        <SectionReveal variant="scale">
          <Contact01 {...contact} />
        </SectionReveal>
      </main>
      <MotionReveal reveal="inView" variant="fade" size="subtle">
        <Footer {...footer} />
      </MotionReveal>
    </div>
  )
}
