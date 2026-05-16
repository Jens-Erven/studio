import type {
  About01Props,
  Contact01Props,
  FAQProps,
  FeaturedProjects01Item,
  FeaturedProjects01Props,
  Hero01Props,
  OpenJobs01Props,
  Services01Props,
  Testimonials01Props,
} from "@workspace/blocks"
import type { LucideIcon } from "lucide-react"
import { Activity, Cog, Gauge, Wrench, Zap } from "lucide-react"

export type Service = {
  title: string
  description: string
  icon: LucideIcon
}

export type Project = FeaturedProjects01Item

export type Job = {
  slug: string
  title: string
  location: string
  type: "Full-time" | "Part-time" | "Apprenticeship" | "Contract"
  summary: string
  responsibilities: string[]
}

export type Faq = {
  question: string
  answer: string
}

export type FaqContent = Pick<FAQProps, "eyebrow" | "title" | "description" | "faqItems">

export type ContactContent = Contact01Props

export type HeroContent = Hero01Props

export const siteSocials = [
  { url: "https://www.facebook.com/gillestechnics" },
  { url: "https://www.instagram.com/gillestechnics" },
  { url: "https://www.youtube.com/@gillestechnics" },
] as const

export const heroContent: HeroContent = {
  badge: "Actief in heel België",
  title: "Techniek en comfort,",
  titleAccent: "tot in de details afgewerkt",
  description:
    "Bij Gilles Technics realiseren we totaaloplossingen voor moderne woningen. Van elektriciteit en smart home tot warmtepompen, laadpalen en sanitair: alles doordacht, betrouwbaar en toekomstgericht uitgevoerd.",
  primaryCta: {
    label: "Vraag een offerte aan",
    href: "/#contact",
  },
  secondaryCta: {
    label: "Bekijk onze realisaties",
    href: "/#projects",
  },
  highlights: [
    {
      label: "Kwaliteit tot in de afwerking",
      icon: "zap",
    },
    {
      label: "Ervaren en betrouwbare vakmensen",
      icon: "shield",
    },
    {
      label: "Klaar voor de toekomst",
      prefix: "",
    },
  ],
}

export const services: Service[] = [
  {
    title: "Elektriciteit",
    description:
      "Van volledige installaties tot renovaties. Wij zorgen voor veilige, efficiënte en strak afgewerkte elektrische systemen.",
    icon: Wrench,
  },
  {
    title: "Smart Home (Loxone)",
    description:
      "Intelligente systemen die comfort, veiligheid en gebruiksgemak samenbrengen. Volledige controle over verlichting, klimaat en technieken — eenvoudig en discreet.",
    icon: Zap,
  },
  {
    title: "Warmtepompen en airco (Daikin)",
    description:
      "Hoogwaardige en energie-efficiënte oplossingen voor verwarming en koeling. Stil, performant en perfect afgestemd op de woning.",
    icon: Activity,
  },
  {
    title: "Laadpalen (Veton)",
    description:
      "Geïntegreerde laadoplossingen voor elektrische voertuigen. Krachtig, betrouwbaar en esthetisch geplaatst. Meer info: https://veton.be/nl/",
    icon: Cog,
  },
  {
    title: "Sanitair",
    description:
      "Technische installaties met focus op duurzaamheid, betrouwbaarheid en afwerking. Perfect afgestemd op het totaalconcept van de woning.",
    icon: Gauge,
  },
]

export type ServicesContent = Services01Props

export const servicesContent: ServicesContent = {
  sectionId: "services",
  eyebrow: "Diensten",
  title: "Onze specialisaties",
  description:
    "Van elektriciteit en smart home tot warmtepompen, laadoplossingen en sanitair. Altijd met focus op kwaliteit, precisie en betrouwbaarheid.",
  items: services,
}

export type AboutContent = About01Props

export const aboutContent: AboutContent = {
  sectionId: "about",
  eyebrow: "Over ons",
  title: "Precisie, kwaliteit en betrouwbaarheid in elke installatie.",
  paragraphs: [
    "Bij Gilles Technics draait alles rond precisie, kwaliteit en betrouwbaarheid.",
    "Wij zijn gespecialiseerd in totaaloplossingen voor moderne woningen en projecten waar techniek en comfort samenkomen. Geen standaardwerk, maar installaties die tot in de puntjes zijn afgewerkt.",
    "Door onze ervaring en oog voor detail realiseren we oplossingen die niet alleen vandaag perfect functioneren, maar ook klaar zijn voor de toekomst.",
    "Wij denken mee, adviseren gericht en zorgen voor een uitvoering waarop je kan vertrouwen.",
  ],
  certifications: [
    "Gespecialiseerd in totaaloplossingen",
    "Afwerking tot in de puntjes",
    "Future-proof technieken en advies",
  ],
  stats: [
    { value: "5+", label: "Jaren ervaring" },
    { value: "50+", label: "Projecten uitgevoerd" },
    { value: "<2h", label: "Regionale reactie" },
  ],
  quote: {
    text: '"Wij denken mee, adviseren gericht en zorgen voor een uitvoering waarop je kan vertrouwen."',
    author: "Gilles Technics",
    role: "Uw partner in totaaltechniek",
  },
  logo: {
    src: "/logo-mark.png",
    alt: "Gilles Technics logo",
  },
}

export const projects: Project[] = [
  {
    title: "Solar farm switchgear retrofit",
    location: "Antwerp",
    year: 2025,
    summary:
      "Replaced ageing MV switchgear across 12 inverter cabinets without taking the array offline during peak yield.",
    tags: ["MV switchgear", "Solar", "Live work"],
    icon: "sun",
    image: {
      src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
      alt: "Solar farm with electrical infrastructure",
    },
  },
  {
    title: "Cold-chain rebuild",
    location: "Ghent",
    year: 2024,
    summary:
      "Full controls and sensor refresh for a frozen-goods bakery — recovered 6°C of headroom and cut energy 18%.",
    tags: ["Refrigeration", "Controls", "Energy"],
    icon: "snowflake",
    image: {
      src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
      alt: "Industrial cold storage warehouse interior",
    },
  },
  {
    title: "Warehouse lighting overhaul",
    location: "Mechelen",
    year: 2024,
    summary:
      "LED conversion of 11,000 m² with daylight-aware zoning. Payback under 22 months, fewer ladders, brighter aisles.",
    tags: ["LED", "DALI", "Sustainability"],
    icon: "lightbulb",
    image: {
      src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
      alt: "Technician inspecting industrial lighting setup",
    },
  },
  {
    title: "CNC PLC upgrade",
    location: "Hasselt",
    year: 2023,
    summary:
      "Migrated three legacy CNC cells to modern PLCs with remote diagnostics — uptime now reported to the cloud.",
    tags: ["PLC", "CNC", "Remote ops"],
    icon: "factory",
    image: {
      src: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=80",
      alt: "CNC machine control panel in factory",
    },
  },
  {
    title: "Marina shore-power install",
    location: "Zeebrugge",
    year: 2023,
    summary:
      "70 berths brought online with metered shore power and ground-fault protection rated for marine environments.",
    tags: ["Shore power", "Marine", "Metering"],
    icon: "plug",
    image: {
      src: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1400&q=80",
      alt: "Marina docks with shore power pedestals",
    },
  },
  {
    title: "Logistics HVAC controls",
    location: "Brussels",
    year: 2022,
    summary:
      "Re-commissioned the BMS for a 14,000 m² distribution hub. One winter later: -23% gas, fewer comfort tickets.",
    tags: ["HVAC", "BMS", "Commissioning"],
    icon: "warehouse",
    image: {
      src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
      alt: "Industrial technician adjusting HVAC controls",
    },
  },
]

export type FeaturedProjectsContent = FeaturedProjects01Props

export const featuredProjectsContent: FeaturedProjectsContent = {
  sectionId: "projects",
  eyebrow: "Realisaties",
  title: "Enkele projecten waar we trots op zijn",
  description:
    "Van residentiële totaalprojecten tot technische installaties op maat: een selectie van recente realisaties.",
  projects,
}

export type TestimonialsContent = Testimonials01Props

export const testimonialsContent: TestimonialsContent = {
  sectionId: "reviews",
  eyebrow: "Reviews",
  title: "Wat klanten zeggen over onze aanpak en afwerking",
  items: [
    {
      quote:
        "Van begin tot einde top. De communicatie verliep vlot en duidelijk, de afwerking is netjes verzorgd, en wat ik vooral apprecieerde: ze denken actief mee en staan open voor aanpassingen onderweg. Sterk aanbevolen!",
      author: "Ann-Sophie Verstraete",
      role: "Drongen - Elektriciteit, Laadpaal, Warmtepomp/Airco, Domotica / Smart Home",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects",
        projectId: "logistics-hvac-controls",
      },
    },
    {
      quote: "Snelle dienstlevering en zeer klantvriendelijk.",
      author: "Chris Maghiels",
      role: "Balegem - Elektriciteit, Sanitair",
      rating: 5,
    },
    {
      quote: "Toppie!",
      author: "Winrik Lambrecht",
      role: "Heusden - Elektriciteit, Domotica / Smart Home, Laadpaal",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects",
        projectId: "cnc-plc-upgrade",
      },
    },
    {
      quote: "De service is heel correct verlopen. Van planning, uitvoering tot mooi eindresultaat.",
      author: "Karien Van Steenberge",
      role: "Balegem - Elektriciteit, Sanitair",
      rating: 5,
    },
    {
      quote: "Zeker aan te bevelen, topteam.",
      author: "Anonieme klant",
      role: "Merelbeke - Elektriciteit, Domotica / Smart Home, Warmtepomp/Airco",
      rating: 5,
    },
    {
      quote: "Vre goe alleen diene gilles is een bekke een zaag he!",
      author: "Jhon doe",
      role: "Timboektoetoe - Sanitair",
      rating: 5,
    },
    {
      quote: "Zeer vriendelijk, correcte prijzen en vlotte service.",
      author: "Tom",
      role: "Schellebelle - Elektriciteit, Warmtepomp/Airco, Sanitair",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects",
        projectId: "warehouse-lighting-overhaul",
      },
    },
    {
      quote:
        "Wij zijn zeer tevreden over de plaatsing van onze binnen en buitenverlichting. Alles werd professioneel en netjes uitgevoerd, met oog voor detail. De communicatie verliep vlot en afspraken werden correct nagekomen. Het resultaat mag er zeker zijn en voldoet volledig aan onze verwachtingen. Wij raden deze firma dan ook absoluut aan!",
      author: "Annelies De Coninck",
      role: "9230 - Elektriciteit",
      rating: 5,
    },
    {
      quote: "Top, goed bereikbaar, oplossingsgericht meedenken.",
      author: "Pieter Jonckheere",
      role: "Merelbeke-Melle - Elektriciteit, Sanitair",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects",
        projectId: "marina-shore-power-install",
      },
    },
  ],
  topRowDurationSeconds: 68,
  bottomRowDurationSeconds: 68,
}

export const jobs: Job[] = [
  {
    slug: "senior-field-technician",
    title: "Senior Field Technician",
    location: "Antwerp · On-site",
    type: "Full-time",
    summary:
      "Lead complex callouts and mentor juniors. Strong on industrial electrics, PLCs, and writing the kind of report a customer keeps.",
    responsibilities: [
      "Own end-to-end diagnosis and repair on industrial sites",
      "Mentor 1–2 junior technicians and review their reports",
      "Liaise with customers on scope, risk, and timelines",
      "Keep our parts truck and tooling standard sharp",
    ],
  },
  // {
  //   slug: "electrician-apprentice",
  //   title: "Electrician — Apprenticeship",
  //   location: "Antwerp · On-site",
  //   type: "Apprenticeship",
  //   summary:
  //     "Learn the trade properly: install, measure, document. Paid, safe, and with a real path to senior tech in three years.",
  //   responsibilities: [
  //     "Assist on installations and maintenance jobs",
  //     "Pass weekly safety checkouts and grow tool fluency",
  //     "Attend trade school one day a week (we cover it)",
  //     "Keep a clean log of every job you touch",
  //   ],
  // },
  // {
  //   slug: "service-coordinator",
  //   title: "Service Coordinator",
  //   location: "Antwerp · Hybrid",
  //   type: "Full-time",
  //   summary:
  //     "The calm voice on the phone when something is on fire (sometimes literally). Plan crews, parts, and customer expectations.",
  //   responsibilities: [
  //     "Triage incoming callouts and dispatch the right crew",
  //     "Own the weekly schedule and parts ordering",
  //     "Keep customers informed before they have to ask",
  //     "Close the loop on invoicing and reports",
  //   ],
  // },
]

export type OpenJobsContent = OpenJobs01Props

export const openJobsContent: OpenJobsContent = {
  sectionId: "careers",
  eyebrow: "Vacatures",
  title: "Wij zoeken mensen met passie voor techniek",
  description: "Wil je meewerken aan kwalitatieve installaties in een sterk team? Bekijk onze openstaande vacatures.",
  jobs,
  applyHrefPrefix: "/jobs",
  applyLabel: "Solliciteer",
  emptyState: {
    title: "Momenteel geen openstaande vacatures",
    description:
      "We houden wel een shortlist bij. Bezorg ons je cv en we nemen contact op zodra er een plaats vrijkomt.",
    ctaLabel: "Mail ons je cv",
    ctaHref: "mailto:jobs@gillestechnics.example",
  },
}

export const contactContent: ContactContent = {
  sectionId: "contact",
  eyebrow: "Contact",
  title: "Vragen? Neem contact op.",
  description: "Ons team helpt je graag verder met advies, offertes en technische vragen.",
  infoItems: [
    {
      title: "Bel ons",
      value: "+32 3 555 12 58",
      href: "tel:+3235551258",
      icon: "phone",
    },
    {
      title: "Stuur een e-mail",
      value: "hello@gillestechnics.be",
      href: "mailto:hello@gillestechnics.be",
      icon: "mail",
    },
    {
      title: "Volg ons",
      value: "Blijf op de hoogte via social media",
      icon: "user-plus",
      socials: [...siteSocials],
    },
  ],
  form: {
    title: "Stuur ons een bericht",
    description: "Neem contact op voor vragen of ondersteuning. We helpen je snel en gericht verder.",
    nameLabel: "Naam",
    emailLabel: "E-mail",
    subjectLabel: "Onderwerp",
    messageLabel: "Bericht",
    namePlaceholder: "Vul je naam in",
    emailPlaceholder: "Vul je e-mail in",
    subjectPlaceholder: "Vul het onderwerp in",
    messagePlaceholder: "Typ hier je bericht...",
    submitLabel: "Vraag offerte aan",
    privacyText: "Ik begrijp dat mijn gegevens veilig worden verwerkt volgens het",
    privacyLinkLabel: "privacybeleid.",
    privacyLinkHref: "/privacy",
  },
  image: {
    src: "https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?auto=format&fit=crop&w=1400&q=80",
    alt: "Electrician inspecting wiring in a modern electrical cabinet",
  },
}

export const faqs: Faq[] = [
  {
    question: "Welke diensten bieden jullie aan?",
    answer:
      "Wij bieden totaaloplossingen in elektriciteit, smart home (Loxone), warmtepompen en airco (Daikin), laadpalen (Veton) en sanitair.",
  },
  {
    question: "Hoe vraag ik een offerte aan?",
    answer:
      "Je kan ons contacteren via telefoon of e-mail. Op basis van je vraag adviseren we gericht en bezorgen we een duidelijke offerte.",
  },
  {
    question: "Werken jullie op maat van mijn woning of project?",
    answer:
      "Ja. We stemmen elke installatie af op het totaalconcept van de woning of het project, met oog voor afwerking en gebruiksgemak.",
  },
  {
    question: "Waarom kiezen voor Gilles Technics?",
    answer:
      "Omdat we werken met precisie, kwaliteit en betrouwbaarheid. We denken mee, adviseren gericht en leveren oplossingen die klaar zijn voor de toekomst.",
  },
  {
    question: "Plaatsen jullie ook laadpalen?",
    answer:
      "Ja. We plaatsen geïntegreerde laadoplossingen van Veton: krachtig, betrouwbaar en esthetisch geplaatst. Meer info: https://veton.be/nl/",
  },
  {
    question: "Kan ik ook bij jullie terecht voor smart home oplossingen?",
    answer:
      "Absoluut. Met Loxone voorzien we intelligente systemen waarmee je verlichting, klimaat en technieken eenvoudig en discreet beheert.",
  },
]

export const faqContent: FaqContent = {
  eyebrow: "Veelgestelde vragen",
  title: "Hulp nodig? Wij hebben antwoorden",
  description: "Bekijk onze meest gestelde vragen en vind de informatie die je zoekt.",
  faqItems: faqs,
}
