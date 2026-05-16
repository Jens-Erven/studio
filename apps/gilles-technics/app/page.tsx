import { SiteHeader } from "@/components/site-header"
import {
  aboutContent,
  contactContent,
  faqContent,
  siteSocials,
  featuredProjectsContent,
  heroContent,
  openJobsContent,
  servicesContent,
  testimonialsContent,
} from "@/lib/content"
import {
  About01,
  Contact01,
  FAQ,
  FeaturedProjects01,
  Footer,
  Hero01,
  OpenJobs01,
  Services01,
  Testimonials01,
} from "@workspace/blocks"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero01 {...heroContent} />
        <Services01 {...servicesContent} />
        <About01 {...aboutContent} />
        <FeaturedProjects01 {...featuredProjectsContent} />
        <Testimonials01 {...testimonialsContent} />
        <div id="faq" className="scroll-mt-24">
          <FAQ {...faqContent} />
        </div>
        <OpenJobs01 {...openJobsContent} />
        <Contact01 {...contactContent} />
      </main>
      <Footer
        socials={[...siteSocials]}
        companyName="Gilles Technics"
        description="Techniek en comfort"
        pageLinks={[
          { label: "Diensten", url: "/#services" },
          { label: "Projecten", url: "/#projects" },
          { label: "Over ons", url: "/#about" },
          { label: "Vacatures", url: "/#careers" },
        ]}
        logo={{ src: "/logo-mark.png", alt: "Gilles Technics" }}
      />
    </div>
  )
}
