import {
  Footer,
  FooterProps,
  Testimonials,
  type TestimonialItem,
} from "@workspace/blocks"
import { AtSign } from "lucide-react"

const demoTestimonials: TestimonialItem[] = [
  {
    name: "Craig Bator",
    role: "CEO & Co Founder",
    company: "Zendesk",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png?width=80&height=80&format=auto",
    rating: 5,
    content:
      "We've been shipping client sites faster with one shared `@workspace/ui` and `@workspace/blocks` layer.",
  },
  {
    name: "Martin Dorwart",
    role: "Product manager",
    company: "Orbit",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png?width=80&height=80&format=auto",
    rating: 4,
    content:
      "Carousel testimonials live in packages/blocks once—every app imports the same implementation.",
  },
  {
    name: "Sarah Johnson",
    role: "Lead Designer",
    company: "Figma",
    avatar:
      "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png?width=80&height=80&format=auto",
    rating: 5,
    content:
      "Primitives stay under packages/ui; composed sections stay under packages/blocks. Easy handoff with turbo prune.",
  },
]


export default function Page() {
  return (
    <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-6">
      <Testimonials testimonials={demoTestimonials} header={{
        title: "Customers Feedback",
        description: "From career changes to dream jobs, here's how Shadcn Studio helped.",
        tag: "Real customers",
      }} />

    </div>
  )
}
