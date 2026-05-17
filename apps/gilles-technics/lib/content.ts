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
  type: "Voltijds" | "Deeltijds" | "Leercontract" | "Contract"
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
    label: "Neem contact op",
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

function averageTestimonialRating(items: { rating: number }[]) {
  if (!items.length) return 0
  const total = items.reduce((sum, item) => sum + item.rating, 0)
  return Math.round((total / items.length) * 10) / 10
}

function reviewScoreStat(items: { rating: number }[]) {
  return {
    rating: averageTestimonialRating(items),
    label: "Gemiddelde review",
  }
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
    reviewScoreStat(testimonialsContent.items),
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1508514177921-76d7dbde0ff0?auto=format&fit=crop&w=1400&q=80",
        alt: "Rows of solar panels under a clear sky",
      },
      {
        src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
        alt: "Electrician working on an industrial switchboard",
      },
      {
        src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
        alt: "High-voltage equipment at a solar installation",
      },
    ],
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581094794329-c8112a89fe95?auto=format&fit=crop&w=1400&q=80",
        alt: "Refrigeration piping in a commercial cold room",
      },
      {
        src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
        alt: "Technician adjusting industrial cooling controls",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
        alt: "Temperature monitoring panel in a food production facility",
      },
    ],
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=80",
        alt: "Bright LED lighting across a warehouse aisle",
      },
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
        alt: "Industrial ceiling fixtures in a logistics hall",
      },
      {
        src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80",
        alt: "Electrician installing lighting in a commercial building",
      },
    ],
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581091226033-d5ca4884fb3a?auto=format&fit=crop&w=1400&q=80",
        alt: "CNC machining center on a factory floor",
      },
      {
        src: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1400&q=80",
        alt: "PLC control cabinet with labeled wiring",
      },
      {
        src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
        alt: "Engineer commissioning automation equipment",
      },
    ],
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80",
        alt: "Yachts moored at a marina berth",
      },
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
        alt: "Shore power connection box on a dock",
      },
      {
        src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
        alt: "Electrician installing marine-rated electrical equipment",
      },
    ],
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
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581094794329-c8112a89fe95?auto=format&fit=crop&w=1400&q=80",
        alt: "Rooftop HVAC units on a distribution center",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
        alt: "Building management system touchscreen",
      },
      {
        src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
        alt: "Large logistics warehouse interior with climate control",
      },
    ],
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

export const jobs: Job[] = [
  {
    slug: "senior-field-technician",
    title: "Senior veldtechnicus",
    location: "Antwerpen · Op locatie",
    type: "Voltijds",
    summary:
      "Leid complexe interventies en begeleid juniors. Sterk in industriële elektrotechniek, PLC's en heldere rapportering die de klant waardeert.",
    responsibilities: [
      "Volledige diagnose en herstelling op industriële sites",
      "Begeleid 1–2 junior technici en controleer hun rapporten",
      "Overleg met klanten over scope, risico's en planning",
      "Houd ons servicevoertuig en gereedschapsstandaard op peil",
    ],
  },
  {
    slug: "electrician-apprentice",
    title: "Elektricien — leercontract",
    location: "Antwerpen · Op locatie",
    type: "Leercontract",
    summary:
      "Leer het vak op de juiste manier: installeren, meten, documenteren. Betaald, veilig en met een reëel pad naar senior technieker in drie jaar.",
    responsibilities: [
      "Assisteer bij installaties en onderhoudswerken",
      "Doorloop wekelijkse veiligheidschecks en groei in gereedschapskennis",
      "Volg één dag per week vakschool (wij voorzien dit)",
      "Houd een nette log bij van elke opdracht die je meepakt",
    ],
  },
  {
    slug: "service-coordinator",
    title: "Servicecoördinator",
    location: "Antwerpen · Hybride",
    type: "Voltijds",
    summary:
      "Het kalme stemgeluid aan de telefoon wanneer er iets misgaat (soms letterlijk). Plan ploegen, onderdelen en klantverwachtingen.",
    responsibilities: [
      "Triageer binnenkomende interventies en stuur de juiste ploeg uit",
      "Beheer de weekplanning en bestelling van onderdelen",
      "Houd klanten op de hoogte voordat ze moeten vragen",
      "Rond facturatie en rapportage af",
    ],
  },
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
      value: "",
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
    submitLabel: "Neem contact op",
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
