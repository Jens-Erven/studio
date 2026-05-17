import { AnimatedLandingPage } from "@/components/landing/animated-landing-page"
import {
  aboutContent,
  contactContent,
  faqContent,
  siteSocials,
  featuredProjectsContent,
  heroContent,
  openJobsContent,
  testimonialsContent,
} from "@/lib/content"

export default function Page() {
  return (
    <AnimatedLandingPage
      hero={heroContent}
      about={aboutContent}
      projects={featuredProjectsContent}
      testimonials={testimonialsContent}
      faq={faqContent}
      jobs={openJobsContent}
      contact={contactContent}
      footer={{
        socials: [...siteSocials],
        companyName: "Gilles Technics",
        description: "Techniek en comfort",
        pageLinks: [
          { label: "Diensten", url: "/#services" },
          { label: "Projecten", url: "/#projects" },
          { label: "Over ons", url: "/#about" },
          { label: "Vacatures", url: "/#careers" },
        ],
        logo: { src: "/logo-mark.png", alt: "Logo van Gilles Technics" },
      }}
    />
  )
}
