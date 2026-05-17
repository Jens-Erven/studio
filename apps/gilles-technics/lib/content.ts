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
  eyebrow: "Klantreviews",
  title: "Wat klanten zeggen over onze aanpak en afwerking",
  itemsCountLabel: "beoordelingen",
  items: [
    {
      quote:
        "Van begin tot einde top. De communicatie verliep vlot en duidelijk, de afwerking is netjes verzorgd, en wat ik vooral apprecieerde: ze denken actief mee en staan open voor aanpassingen onderweg. Sterk aanbevolen!",
      author: "Ann-Sophie Verstraete",
      role: "Drongen - Elektriciteit, Laadpaal, Warmtepomp/Airco, Domotica / Smart Home",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects?project=totaalproject-drongen",
        projectId: "totaalproject-drongen",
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
        href: "/#projects?project=loxone-heusden",
        projectId: "loxone-heusden",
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
        href: "/#projects?project=warmtepomp-schellebelle",
        projectId: "warmtepomp-schellebelle",
      },
    },
    {
      quote:
        "Wij zijn zeer tevreden over de plaatsing van onze binnen en buitenverlichting. Alles werd professioneel en netjes uitgevoerd, met oog voor detail. De communicatie verliep vlot en afspraken werden correct nagekomen. Het resultaat mag er zeker zijn en voldoet volledig aan onze verwachtingen. Wij raden deze firma dan ook absoluut aan!",
      author: "Annelies De Coninck",
      role: "9230 - Elektriciteit",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects?project=verlichting-wetteren",
        projectId: "verlichting-wetteren",
      },
    },
    {
      quote: "Top, goed bereikbaar, oplossingsgericht meedenken.",
      author: "Pieter Jonckheere",
      role: "Merelbeke-Melle - Elektriciteit, Sanitair",
      rating: 5,
      projectRef: {
        label: "Toon project",
        href: "/#projects?project=sanitair-merelbeke-melle",
        projectId: "sanitair-merelbeke-melle",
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
    "Toekomstbestendige technieken en advies",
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
    alt: "Logo van Gilles Technics",
  },
}

export const projects: Project[] = [
  {
    id: "totaalproject-drongen",
    title: "Totaaltechniek nieuwbouwwoning",
    location: "Drongen",
    year: 2025,
    summary:
      "Van elektriciteit en Loxone-domotica tot Daikin-warmtepomp en Veton-laadpaal: één aanspreekpunt voor een energiezuinige nieuwbouwwoning, strak afgewerkt en klaar om in te trekken.",
    tags: ["Elektriciteit", "Loxone", "Warmtepomp", "Laadpaal"],
    icon: "plug",
    image: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      alt: "Moderne nieuwbouwwoning met oprit",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
        alt: "Elektrische laadpaal aan een woning",
      },
      {
        src: "https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?auto=format&fit=crop&w=1400&q=80",
        alt: "Elektricien die een installatiekast afwerkt",
      },
      {
        src: "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&w=1400&q=80",
        alt: "Warmtepomp-unit naast een woning",
      },
    ],
  },
  {
    id: "loxone-heusden",
    title: "Loxone smart home in renovatiewoning",
    location: "Heusden",
    year: 2024,
    summary:
      "Bestaande woning uitgerust met Loxone: verlichting, rolluiken en verwarming in één systeem, plus bekabeling en versterking van de zekeringkast voor een toekomstige laadpaal.",
    tags: ["Loxone", "Domotica", "Elektriciteit"],
    icon: "lightbulb",
    image: {
      src: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=80",
      alt: "Modern interieur met sfeervolle verlichting",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80",
        alt: "Elektricien die domoticabekabeling plaatst",
      },
      {
        src: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1400&q=80",
        alt: "Woonkamer met ingebouwde spots",
      },
      {
        src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
        alt: "Zekeringkast met nette bekabeling",
      },
    ],
  },
  {
    id: "verlichting-wetteren",
    title: "Binnen- en buitenverlichting",
    location: "Wetteren",
    year: 2024,
    summary:
      "Volledige vernieuwing van binnen- en buitenverlichting met LED-armaturen en discrete bekabeling langs gevel en tuin. Scènes instelbaar vanuit de woonkamer.",
    tags: ["Elektriciteit", "LED", "Buitenverlichting"],
    icon: "lightbulb",
    image: {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
      alt: "Verlichte gevel van een woning in de avond",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=80",
        alt: "Warme LED-verlichting in een woonruimte",
      },
      {
        src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80",
        alt: "Tuinpad met sfeerverlichting",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
        alt: "Technicus die armaturen controleert",
      },
    ],
  },
  {
    id: "warmtepomp-schellebelle",
    title: "Daikin warmtepomp all-electric",
    location: "Schellebelle",
    year: 2024,
    summary:
      "Gasketel vervangen door een Daikin lucht-water warmtepomp met koeling in de zomer. Afgestemd op bestaande radiatoren en vloerverwarming, stil en energiezuinig.",
    tags: ["Daikin", "Warmtepomp", "Airco"],
    icon: "snowflake",
    image: {
      src: "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&w=1400&q=80",
      alt: "Warmtepomp naast een rijwoning",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1400&q=80",
        alt: "Technicus die een warmtepomp inregelt",
      },
      {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80",
        alt: "Bedieningspaneel van een klimaatsysteem",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Modern interieur met vloerverwarming",
      },
    ],
  },
  {
    id: "veton-laadpaal-merelbeke",
    title: "Veton laadpaal met load balancing",
    location: "Merelbeke",
    year: 2023,
    summary:
      "Thuislaadpaal van Veton gekoppeld aan zonnepanelen en een verzwaarde aansluiting. Discreet geplaatst aan de oprit, met slimme verdeling wanneer meerdere toestellen tegelijk draaien.",
    tags: ["Veton", "Laadpaal", "Elektriciteit"],
    icon: "plug",
    image: {
      src: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=80",
      alt: "Elektrische auto aan een thuislaadpaal",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
        alt: "Laadpaal gemonteerd aan een gevel",
      },
      {
        src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
        alt: "Zonnepanelen op een woningdak",
      },
      {
        src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
        alt: "Elektricien die een laadpunt aansluit",
      },
    ],
  },
  {
    id: "sanitair-merelbeke-melle",
    title: "Sanitair badkamerrenovatie",
    location: "Merelbeke-Melle",
    year: 2023,
    summary:
      "Nieuwe leidingen, regendouche en compacte boiler in een bestaande badkamer. Technisch op elkaar afgestemd en netjes afgewerkt, zonder onnodige breuken in aangrenzende ruimtes.",
    tags: ["Sanitair", "Renovatie", "Badkamer"],
    icon: "plug",
    image: {
      src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=80",
      alt: "Moderne badkamer met regendouche",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
        alt: "Strak afgewerkte douche en wastafel",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
        alt: "Sanitaire leidingen achter de muur",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
        alt: "Badkamer met warme, neutrale afwerking",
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
    "Van nieuwbouw en renovatie tot slimme installaties op maat: een selectie van recente realisaties bij particulieren in heel België",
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
      "Overleg met klanten over werkomvang, risico's en planning",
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
      "We houden wel een reservelijst bij. Bezorg ons je cv en we nemen contact op zodra er een plaats vrijkomt.",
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
    alt: "Elektricien die bekabeling inspecteert in een moderne elektrische kast",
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
