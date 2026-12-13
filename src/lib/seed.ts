/**
 * Pure, alias-free seed-data builder for the aquaticnature database.
 *
 * IMPORTANT CONSTRAINTS (why this file looks the way it does):
 *  - It is imported at RUNTIME by plain-Node scripts (`scripts/seed-db.mjs`,
 *    `scripts/media-import.mjs`) via `node --experimental-strip-types`.
 *    Node type-stripping does NOT understand tsconfig `paths` aliases (`@/`)
 *    and cannot resolve extensionless relative imports at runtime — so this
 *    module never uses `@/` and never value-imports another module.
 *  - Data types are imported *type-only* (they are erased before execution,
 *    so Node never has to resolve them). The actual array VALUES are passed
 *    in as parameters by the calling script, keeping this file a pure
 *    function of its inputs and therefore deterministic + testable.
 *  - It must also stay importable from Next.js (re-seed control, admin) —
 *    hence no `mongodb` / `cloudinary` / `fs` / Node-global imports.
 *
 * Collection names are kept as string literals here and validated against
 * `src/lib/constants.ts` (the canonical source) by the calling script, so
 * the two can never silently drift.
 */
import type { Certification } from "../data/companyInfo"
import type { PartnerLogo } from "../data/companyInfo"
import type { TimelineEvent } from "../data/growthTimeline"
import type { ImpactMetric } from "../data/impactStats"
import type { JobPosition } from "../data/jobs"
import type { OfficeLocation } from "../data/locations"
import type { StateCluster } from "../data/locations"
import type { ProductItem } from "../data/products"
import type { TeamMember } from "../data/team"
import type { ServicePillar } from "../data/verticals"
import type { Vertical } from "../data/verticals"
import type { ColorPillar } from "../data/brandPhilosophy"
import type { LogoComponent } from "../data/brandPhilosophy"
// Deep-seed content modules (src/lib/deep-seed/*) — type-only imports only,
// so this file stays value-import free and Node-safe. The VALUES are passed
// via SeedInputs by the calling script (scripts/seed-db.mjs).
import type { NavLink } from "./deep-seed/navigation"
import type { FooterLink } from "./deep-seed/navigation"
import type { SocialLink } from "./deep-seed/navigation"
import type { HeroSlide } from "./deep-seed/heroSlides"
import type { StatItem } from "./deep-seed/stats"
import type { AboutSectionContent } from "./deep-seed/sections"
import type { PrincipalSectionContent } from "./deep-seed/sections"
import type { FacilitiesSectionContent } from "./deep-seed/sections"
import type { VirtualTourSectionContent } from "./deep-seed/sections"
import type { AchievementItem } from "./deep-seed/sections"
import type { OngoingProject } from "./deep-seed/sections"
import type { EcosystemSectionContent } from "./deep-seed/sections"
import type { AdmissionsCtaContent } from "./deep-seed/sections"
import type { HomeGrowthEvent } from "./deep-seed/timeline-home"
import type { TestimonialItem } from "./deep-seed/testimonials"
import type { HomeFaq } from "./deep-seed/faqs"
import type { ContactFaq } from "./deep-seed/faqs"
import type { ClientLogo } from "./deep-seed/clients"
import type { GalleryPageItem } from "./deep-seed/gallery"
import type { HomeGalleryItem } from "./deep-seed/gallery"
import type { BlogPostSeed } from "./deep-seed/blogs"
import type { BrandHeroContent } from "./deep-seed/brands"
import type { BrandTab } from "./deep-seed/brands"
import type { HomeLeader } from "./deep-seed/team-home"
import type { OrgChartMember } from "./deep-seed/team"
import type { LocationMarker } from "./deep-seed/gps"

/** Shape of COMPANY_DETAILS in src/data/companyInfo.ts (mirrored here to stay value-import free). */
export interface CompanyDetailsInput {
  name: string
  tagline: string
  legalStatus: string
  incorporationDate: string
  cin: string
  registeredOffice: string
  regionalOffice: string
  corporateOffice: string
  authorisedCapital: string
  paidUpCapital: string
  email: string
  phone: string
  website: string
  approachFormula: string
  industryFocus: string[]
}

export interface CoreValueInput {
  title: string
  desc: string
}

export interface BrandVisionInput {
  vision: string
}

/** Footer static/contact copy (mirrors footerContent in deep-seed/navigation). */
export interface FooterContentInput {
  logo: { src: string; alt: string }
  headquartersLabel: string
  brandBio: string
  whatsappCta: { label: string; href: string }
  contactHeading: string
  phone: string
  email: string
  address: string
  viewAllOfficesLabel: string
  viewAllOfficesHref: string
  watermarkText: string
  copyright: string
  developer: { label: string; href: string }
  cityTag: string
}

/** StatsBar branded header copy (mirrors statsBarHeader in deep-seed/stats). */
export interface StatsBarHeaderInput {
  eyebrow: string
  headingLine1: string
  description: string
  watchTour: { label: string; href: string }
  connectCta: { label: string; href: string }
}

/** Eyebrow + two-line heading used above home sections (toppers/events …). */
export interface SectionHeadingInput {
  eyebrow: string
  headingLine1: string
  completedHeadingLine1?: string
  headingLine2: string
}

/** MeetTeachers branded header copy (mirrors meetTeachersHeader). */
export interface MeetTeachersHeaderInput {
  eyebrow: string
  headingLine1: string
  headingHighlight: string
  headingLine2: string
  quote: string
  viewLabel: string
  viewHref: string
}

/** Clients marquee branded header copy (mirrors clientsHeader). */
export interface ClientsHeaderInput {
  eyebrow: string
  headingPrefix: string
  headingHighlight: string
  headingSuffix: string
  quote: string
}

/** A single document destined for a Mongo collection. */
export type SeedDoc = Record<string, unknown>

/** One collection of documents to seed (inserted verbatim, in order). */
export interface SeedCollection {
  /** Must match a key of COLLECTIONS in src/lib/constants.ts. */
  name: string
  docs: SeedDoc[]
  /** Why this collection has no docs yet (or any caveat) — shown by the CLI. */
  note?: string
}

/** Everything the builder needs. Assembled by the calling script from src/data/*. */
export interface SeedInputs {
  companyDetails: CompanyDetailsInput
  certifications: Certification[]
  partners: PartnerLogo[]
  growthTimeline: TimelineEvent[]
  impactMetrics: ImpactMetric[]
  jobs: JobPosition[]
  offices: OfficeLocation[]
  operationalClusters: StateCluster[]
  team: {
    leadership: TeamMember[]
    management: TeamMember[]
    regional: TeamMember[]
    // §4.8 — org-chart member shapes captured verbatim from the /team page
    // (UPPERCASE names/roles, board|ops|field|support model, bios, locations,
    // orgChart x/y). The src/data/team.ts categories ride along as tags.
    orgChartMembers: OrgChartMember[]
  }
  products: {
    nariva: ProductItem[]
    mahima: ProductItem[]
    aquaxtract: ProductItem[]
    "bio-inputs": ProductItem[]
    aquacare: ProductItem[]
  }
  servicePillars: ServicePillar[]
  subsidiaries: Vertical[]
  coreValues: CoreValueInput[]
  colorPhilosophy: ColorPillar[]
  logoComponents: LogoComponent[]
  brandVisionStatement: string
  // §4.2 — navigation (deep-seed/navigation.ts).
  navigation: {
    navLinks: NavLink[]
    footerCompany: FooterLink[]
    footerVerticals: FooterLink[]
    socials: SocialLink[]
    footer: FooterContentInput
  }
  // §4.3 — homepage hero carousel (deep-seed/heroSlides.ts).
  heroSlides: HeroSlide[]
  // §4.4 — home StatsBar items + branded header (deep-seed/stats.ts).
  homeStats: StatItem[]
  statsBarHeader: StatsBarHeaderInput
  // §4.6 — home content blocks (deep-seed/sections.ts + team-home.ts).
  sections: {
    about: AboutSectionContent
    principal: PrincipalSectionContent
    facilities: FacilitiesSectionContent
    virtualTour: VirtualTourSectionContent
    toppers: { header: SectionHeadingInput; items: AchievementItem[] }
    events: { header: SectionHeadingInput; projects: OngoingProject[]; completedProjects: OngoingProject[] }
    meetTeachers: { header: MeetTeachersHeaderInput; leaders: HomeLeader[] }
    // §GAP#1 — EcosystemSection six core pillars (deep-seed/sections.ts).
    ecosystem: EcosystemSectionContent
    // §GAP#2 — AdmissionsCTA career banner (deep-seed/sections.ts).
    admissionsCta: AdmissionsCtaContent
  }
  // §4.7 — home growthStory events (deep-seed/timeline-home.ts).
  homeGrowthEvents: HomeGrowthEvent[]
  // §4.17 — testimonials (4) + carousel header (deep-seed/testimonials.ts).
  testimonials: { header: { eyebrow: string }; items: TestimonialItem[] }
  // §4.18 — faqs: home + support strip + contact (deep-seed/faqs.ts).
  faqs: {
    home: HomeFaq[]
    support: { label: string; line: string }
    contact: ContactFaq[]
  }
  // §4.19 — clients marquee rows + branded header (deep-seed/clients.ts).
  clients: { header: ClientsHeaderInput; rows: [ClientLogo[], ClientLogo[], ClientLogo[]] }
  // §4.16 — gallery categories + page items + home featured (deep-seed/gallery.ts).
  gallery: { categories: string[]; pageItems: GalleryPageItem[]; homeItems: HomeGalleryItem[] }
  // Blogs directory + posts (deep-seed/blogs.ts).
  blogs: { categories: string[]; posts: BlogPostSeed[] }
  // §4.10 — brand heroes/tile images/detail URLs/tabs (deep-seed/brands.ts).
  brands: {
    heroes: BrandHeroContent[]
    images: Record<string, string>
    detailUrls: Record<string, string>
    tabs: BrandTab[]
  }
  // §4.14 — office-directory name → GPS (deep-seed/gps.ts officeGpsCoordsMap).
  gps: {
    officeCoords: Record<string, { lat: number; lng: number; googleMapUrl: string }>
    markers: LocationMarker[]
  }
}

/** Fixed timestamp used for `postedAt`-style fields so seeds are byte-stable. */
const FIXED_POSTED_AT = "2025-01-01T00:00:00.000Z"

/** Collection names (string literals) — validated against constants.ts by the runner. */
export const SEED_COLLECTION_NAMES = [
  "siteConfig",
  "navigation",
  "heroSlides",
  "homeSections",
  "stats",
  "impactMetrics",
  "sections",
  "timelineEvents",
  "teamMembers",
  "products",
  "brands",
  "servicePillars",
  "verticals",
  "coreValues",
  "brandPhilosophy",
  "certifications",
  "partners",
  "locations",
  "operationalClusters",
  "galleryItems",
  "blogs",
  "testimonials",
  "faqs",
  "clients",
  "jobs",
  "submissions",
  "mediaLibrary",
] as const

/**
 * Build the full seed plan for every collection, mapping each src/data array
 * and each deep-seed content module (src/lib/deep-seed/*) into the plan §4
 * collection shape VERBATIM (same values, same order) plus inert seed
 * metadata (createdAt/updatedAt/order/active/placement) that the UI does not
 * read. A few inline-only copies remain (the About-page Company-Impact row,
 * home block headings inside components) and are appended in later passes as
 * their modules land — nothing is dropped.
 */
export function buildSeedData(inputs: SeedInputs): SeedCollection[] {
  const nowIso = new Date().toISOString()
  const stamp = { createdAt: nowIso, updatedAt: nowIso }

  const companyDoc: SeedDoc = {
    ...inputs.companyDetails,
    // §4.1 canonical contact snapshot. Values mirror exactly what the site
    // currently renders from COMPANY_DETAILS; the alt values (used by
    // footer/contact/FAQ inline copy) are reconciled only once the user picks
    // the canonical set in Phase F — UI pixels do not change meanwhile.
    emails: { info: inputs.companyDetails.email },
    phones: { primary: inputs.companyDetails.phone },
    whatsapp: {
      primary: inputs.companyDetails.phone.replace(/\D/g, ""),
    },
    ...stamp,
  }

  const impactMetricDocs: SeedDoc[] = inputs.impactMetrics.map((item, i) => {
    const doc: SeedDoc = {
      id: item.id,
      count: item.count,
      label: item.label,
      category: item.category,
      order: i + 1,
    }
    if (item.description) doc.description = item.description
    if (item.iconName) doc.iconName = item.iconName
    return { ...doc, ...stamp }
  })

  const timelineAboutDocs: SeedDoc[] = inputs.growthTimeline.map((event, i) => {
    const doc: SeedDoc = {
      date: event.date,
      title: event.title,
      description: event.description,
      placement: "about",
      order: i + 1,
    }
    if (event.category) doc.category = event.category
    return { ...doc, ...stamp }
  })

  // §4.8 — teamMembers. Page-verbatim org-chart shapes (UPPERCASE names/roles,
  // board|ops|field|support model, bios, locations, orgChart x/y) win for the
  // /team page — including `category`, which drives the org-chart filter pills
  // and node colours. The src/data/team.ts three-category label is preserved as
  // `dataCategory` and the original string id ("id-N") as `dataId` — nothing
  // from either source is dropped (zero loss).
  const teamByDataId = new Map<string, TeamMember>()
  for (const m of [
    ...inputs.team.leadership,
    ...inputs.team.management,
    ...inputs.team.regional,
  ]) {
    teamByDataId.set(m.id, m)
  }

  const teamMemberDocs: SeedDoc[] = inputs.team.orgChartMembers.map((m, i) => {
    const dataMember = teamByDataId.get(`id-${m.id}`)
    const doc: SeedDoc = {
      id: m.id,
      dataId: `id-${m.id}`,
      name: m.name,
      role: m.role,
      displayCategory: m.category,
      categoryLabel: m.categoryLabel,
      image: m.image,
      bio: m.bio,
      orgChart: m.orgChart,
      order: i + 1,
      active: true,
      visibleOn: ["home", "team-page", "org-chart"],
    }
    doc.category = m.category
    if (dataMember?.category) doc.dataCategory = dataMember.category
    if (m.location) doc.location = m.location
    if (m.objectPosition) doc.objectPosition = m.objectPosition
    if (dataMember?.qualification) doc.qualification = dataMember.qualification
    return { ...doc, ...stamp }
  })

  const productDocs: SeedDoc[] = (
    [
      ...inputs.products.nariva,
      ...inputs.products.mahima,
      ...inputs.products.aquaxtract,
      ...inputs.products["bio-inputs"],
      ...inputs.products.aquacare,
    ] as ProductItem[]
  ).map((item, i) => {
    const doc: SeedDoc = {
      id: item.id,
      brand: item.brand,
      name: item.name,
      category: item.category,
      tagline: item.tagline,
      description: item.description,
      features: item.features,
      order: i + 1,
      active: true,
    }
    if (item.packSizes) doc.packSizes = item.packSizes
    return { ...doc, ...stamp }
  })

  const servicePillarDocs: SeedDoc[] = inputs.servicePillars.map((pillar, i) => ({
    number: pillar.number,
    title: pillar.title,
    focusItems: pillar.focusItems,
    order: i + 1,
    ...stamp,
  }))

  const verticalDocs: SeedDoc[] = inputs.subsidiaries.map((v, i) => {
    const doc: SeedDoc = {
      id: v.id,
      name: v.name,
      subtitle: v.subtitle,
      description: v.description,
      category: v.category,
      focusAreas: v.focusAreas,
      slug: v.slug,
      order: i + 1,
      active: true,
    }
    if (v.logo) doc.logo = v.logo
    return { ...doc, ...stamp }
  })

  const coreValueDocs: SeedDoc[] = inputs.coreValues.map((cv, i) => ({
    title: cv.title,
    desc: cv.desc,
    order: i + 1,
    ...stamp,
  }))

  const brandPhilosophyDocs: SeedDoc[] = [
    ...inputs.colorPhilosophy.map((color, i) => ({
      type: "color",
      name: color.name,
      hex: color.hex,
      tagline: color.tagline,
      represents: color.represents,
      symbolizes: color.symbolizes,
      order: i + 1,
    })),
    ...inputs.logoComponents.map((logo, i) => ({
      type: "logoComponent",
      number: logo.number,
      title: logo.title,
      symbolizes: logo.symbolizes,
      description: logo.description,
      order: i + 1,
    })),
    {
      type: "vision",
      statement: inputs.brandVisionStatement,
      order: inputs.colorPhilosophy.length + inputs.logoComponents.length + 1,
    },
  ].map((doc) => ({ ...doc, ...stamp }))

  const certificationDocs: SeedDoc[] = inputs.certifications.map((cert, i) => ({
    id: cert.id,
    name: cert.name,
    badge: cert.badge,
    description: cert.description,
    order: i + 1,
    ...stamp,
  }))

  const partnerDocs: SeedDoc[] = inputs.partners.map((partner, i) => {
    const doc: SeedDoc = { id: partner.id, name: partner.name, order: i + 1 }
    if (partner.fullTitle) doc.fullTitle = partner.fullTitle
    if (partner.logoBadge) doc.logoBadge = partner.logoBadge
    if (partner.img) doc.img = partner.img
    if (partner.category) doc.category = partner.category
    return { ...doc, ...stamp }
  })

  /** Office type label → plan §4.14 kebab discriminator. */
  function officeTypeKey(type: OfficeLocation["type"]): string {
    switch (type) {
      case "Registered Office":
        return "registered"
      case "Regional Office":
        return "regional"
      case "Corporate Office":
        return "corporate"
      case "Incubation Center":
        return "incubation"
      case "Academy":
        return "academy"
      case "Branch Office":
        return "branch"
    }
  }

  const locationDocs: SeedDoc[] = inputs.offices.map((office, i) => {
    const doc: SeedDoc = {
      id: `office-${i + 1}`,
      type: officeTypeKey(office.type),
      typeLabel: office.type,
      name: office.name,
      address: office.address,
      city: office.city,
      state: office.state,
      // §4.14: GPS is merged here from officeGpsCoordsMap (matched by the
      // /network office-directory name). radiusMeters stays null — the 15
      // network map markers (incl. 3 state clusters) are reconciled in
      // Phase C from the gps module for the network page.
      lat: null,
      lng: null,
      radiusMeters: null,
      googleMapUrl: null,
      order: i + 1,
      visibleOn: ["contact", "network"],
    }
    const gps = inputs.gps.officeCoords[office.name]
    if (gps) {
      doc.lat = gps.lat
      doc.lng = gps.lng
      doc.googleMapUrl = gps.googleMapUrl
    }
    if (office.pincode) doc.pincode = office.pincode
    if (office.phone) doc.phone = office.phone
    if (office.email) doc.email = office.email
    return { ...doc, ...stamp }
  })

  const clusterDocs: SeedDoc[] = inputs.operationalClusters.map((cluster, i) => ({
    state: cluster.state,
    code: cluster.code,
    focusArea: cluster.focusArea,
    districts: cluster.districts,
    order: i + 1,
    ...stamp,
  }))

  // §4.14b — the 15 network map markers, stored in `locations` under a
  // `kind: "gpsMarker"` discriminator so the /network page fetches exactly the
  // map pins via useCollection("locations", { kind: "gpsMarker" }) while the
  // 13 office docs stay address-directory entries for contact/network.
  const gpsMarkerDocs: SeedDoc[] = inputs.gps.markers.map((m, i) => ({
    ...m,
    kind: "gpsMarker",
    order: i + 1,
    visibleOn: ["network"],
    ...stamp,
  }))

  const jobDocs: SeedDoc[] = inputs.jobs.map((job, i) => {
    const doc: SeedDoc = {
      id: job.id,
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      description: job.description,
      active: true,
      postedAt: FIXED_POSTED_AT,
      order: i + 1,
    }
    if (job.requirements) doc.requirements = job.requirements
    if (job.responsibilities) doc.responsibilities = job.responsibilities
    return { ...doc, ...stamp }
  })

  // §4.2 — navigation: main nav + footer link groups + socials + footer copy.
  // Docs keep the deep-seed keys verbatim and add a `kind` discriminator so
  // Phase C can rebuild navLinks / footerCompanyLinks / footerVerticalLinks /
  // socialLinks / footerContent by filtering + sorting within each group.
  const navigationDocs: SeedDoc[] = [
    ...inputs.navigation.navLinks.map((link, i) => ({
      kind: "navLink",
      id: link.id,
      title: link.title,
      href: link.href,
      order: i + 1,
    })),
    ...inputs.navigation.footerCompany.map((link, i) => ({
      kind: "footerCompanyLink",
      label: link.label,
      href: link.href,
      order: i + 1,
    })),
    ...inputs.navigation.footerVerticals.map((link, i) => ({
      kind: "footerVerticalLink",
      label: link.label,
      href: link.href,
      order: i + 1,
    })),
    ...inputs.navigation.socials.map((link, i) => ({
      kind: "socialLink",
      type: link.type,
      href: link.href,
      order: i + 1,
    })),
    {
      kind: "footerContent",
      ...inputs.navigation.footer,
    },
  ].map((doc) => ({ ...doc, active: true, ...stamp }))

  // §4.3 — home hero carousel. The deep-seed slide object is preserved under
  // its own keys (titleLine1/titleLine2/subtitle/videoUrl/posterSrc) so the
  // HeroSection rendering can be rebuilt 1:1; `kicker` aliases categoryLabel.
  const heroSlideDocs: SeedDoc[] = inputs.heroSlides.map((slide, i) => {
    const doc: SeedDoc = {
      id: slide.id,
      order: i + 1,
      kicker: slide.categoryLabel,
      titleLine1: slide.titleLine1,
      titleLine2: slide.titleLine2,
      subtitle: slide.description,
      videoUrl: slide.videoSrc,
      posterSrc: slide.posterSrc,
      ctaText: slide.ctaText,
      ctaHref: slide.ctaHref,
      moreText: slide.moreText,
      moreHref: slide.moreHref,
      active: true,
    }
    if (slide.fallbackVideoSrc) doc.fallbackVideoSrc = slide.fallbackVideoSrc
    return { ...doc, ...stamp }
  })

  // §4.4 — home StatsBar items (placement home). The branded statsBarHeader
  // copy above the counters is stored as the `statsBar` entry of `sections`
  // (it is narrative copy, not a stat item).
  const statDocs: SeedDoc[] = inputs.homeStats.map((stat, i) => ({
    id: `stat-${i + 1}`,
    value: stat.value,
    label: stat.label,
    desc: stat.desc,
    placement: "home",
    order: i + 1,
    ...stamp,
  }))

  // §4.6 — home narrative blocks. One doc per block in home page assembly
  // order; `payload` is the full deep-seed content object verbatim (copy +
  // arrays) so components can be rebuilt from a single read. List-only data
  // (stats/testimonials/clients/faqs/gallery/timeline) lives in its own
  // collection; only its branded header copy rides here.
  const sectionDocs: SeedDoc[] = [
    {
      page: "home",
      section: "statsBar",
      contentType: "richText",
      payload: inputs.statsBarHeader,
    },
    {
      page: "home",
      section: "whyChooseUs",
      contentType: "richText",
      payload: inputs.sections.about,
    },
    {
      page: "home",
      section: "principalMessage",
      contentType: "richText",
      payload: inputs.sections.principal,
    },
    {
      page: "home",
      section: "meetTeachers",
      contentType: "cardList",
      payload: {
        header: inputs.sections.meetTeachers.header,
        leaders: inputs.sections.meetTeachers.leaders,
      },
    },
    {
      page: "home",
      section: "toppers",
      contentType: "cardList",
      payload: {
        header: inputs.sections.toppers.header,
        achievements: inputs.sections.toppers.items,
      },
    },
    {
      page: "home",
      section: "facilities",
      contentType: "cardList",
      payload: inputs.sections.facilities,
    },
    {
      page: "home",
      section: "virtualTour",
      contentType: "richText",
      payload: inputs.sections.virtualTour,
    },
    {
      page: "home",
      section: "testimonials",
      contentType: "richText",
      payload: inputs.testimonials.header,
    },
    {
      page: "home",
      section: "events",
      contentType: "cardList",
      payload: {
        header: inputs.sections.events.header,
        projects: inputs.sections.events.projects,
        completedProjects: inputs.sections.events.completedProjects,
      },
    },
    {
      page: "home",
      section: "clients",
      contentType: "richText",
      payload: inputs.clients.header,
    },
    {
      page: "home",
      section: "ecosystem",
      contentType: "cardList",
      payload: inputs.sections.ecosystem,
    },
    {
      page: "home",
      section: "admissionsCta",
      contentType: "richText",
      payload: inputs.sections.admissionsCta,
    },
  ].map((doc, i) => ({ ...doc, order: i + 1, active: true, ...stamp }))

  // §4.7 — home growthStory events (placement home). `year` stays verbatim;
  // `date` is added as a string alias so the merged collection sorts cleanly
  // across about ("date") and home ("year") rows.
  const timelineHomeDocs: SeedDoc[] = inputs.homeGrowthEvents.map((event, i) => ({
    ...event,
    date: String(event.year),
    order: inputs.growthTimeline.length + i + 1,
    ...stamp,
  }))

  // §4.17 — home testimonials (4). Keys mirror TestimonialItem so the carousel
  // can be rebuilt verbatim (`img` swaps to a Cloudinary URL in Phase C).
  const testimonialDocs: SeedDoc[] = inputs.testimonials.items.map((item, i) => ({
    id: `testimonial-${i + 1}`,
    name: item.name,
    role: item.role,
    location: item.location,
    quote: item.quote,
    img: item.img,
    order: i + 1,
    active: true,
    ...stamp,
  }))

  // §4.18 — faqs: home 6 (placement home) + home support strip + contact 4
  // (placement contact). Home rows keep HomeFaq keys (question/answer/
  // category); contact rows keep ContactFaq keys (q/a) verbatim.
  const faqDocs: SeedDoc[] = [
    ...inputs.faqs.home.map((faq, i) => ({
      id: `faq-home-${faq.id}`,
      category: faq.category,
      question: faq.question,
      answer: faq.answer,
      placement: "home",
      order: i + 1,
    })),
    {
      id: "faq-home-support",
      kind: "support",
      placement: "home",
      label: inputs.faqs.support.label,
      line: inputs.faqs.support.line,
      order: inputs.faqs.home.length + 1,
    },
    ...inputs.faqs.contact.map((faq, i) => ({
      id: `faq-contact-${i + 1}`,
      q: faq.q,
      a: faq.a,
      placement: "contact",
      order: i + 1,
    })),
  ].map((doc) => ({ ...doc, active: true, ...stamp }))

  // §4.19 — clients marquee: 3 rows x 15 logos. `fallbackLabel` mirrors the
  // generic name the marquee already renders on image error.
  const clientDocs: SeedDoc[] = inputs.clients.rows.flatMap((row, rowIndex) =>
    row.map((logo, j) => ({
      id: `client-${rowIndex + 1}-${j + 1}`,
      name: logo.name,
      type: logo.type,
      src: logo.src,
      row: rowIndex + 1,
      order: j + 1,
      fallbackLabel: logo.name,
      ...stamp,
    }))
  )

  // §4.16 — galleryItems: 1 galleryDirectory config doc (the /gallery
  // CATEGORIES list, brandDirectory-style) + 100 /gallery page items + 6
  // home featured items (featuredHome). Home `img` is aliased to `src`;
  // `span` (tailwind col classes) is kept verbatim for the home mosaic.
  const galleryItemDocs: SeedDoc[] = [
    {
      id: "gallery-directory",
      kind: "galleryDirectory",
      categories: inputs.gallery.categories,
      order: 0,
      active: true,
      ...stamp,
    },
    ...inputs.gallery.pageItems.map((item, i) => ({
      id: `gallery-${item.id}`,
      galleryId: item.id,
      type: item.type,
      title: item.title,
      category: item.category,
      src: item.src,
      description: item.description,
      featuredHome: false,
      order: i + 1,
      active: true,
      ...stamp,
    })),
    ...inputs.gallery.homeItems.map((item, i) => ({
      id: `home-gallery-${item.id}`,
      galleryId: item.id,
      type: "image",
      title: item.title,
      category: item.category,
      src: item.img,
      img: item.img,
      span: item.span,
      featuredHome: true,
      order: inputs.gallery.pageItems.length + i + 1,
      active: true,
      ...stamp,
    })),
  ]

  // §4.10 — brands: one hero doc per brand page (deep-seed BrandHeroContent
  // verbatim) + one `brandDirectory` config doc holding the /products tabs
  // and the display-name -> tile image / detail URL maps, so nothing is lost.
  const brandDocs: SeedDoc[] = [
    ...inputs.brands.heroes.map((hero, i) => ({
      kind: "hero",
      ...hero,
      slug: hero.id,
      order: i + 1,
      active: true,
      ...stamp,
    })),
    {
      kind: "brandDirectory",
      tabs: inputs.brands.tabs,
      images: inputs.brands.images,
      detailUrls: inputs.brands.detailUrls,
      order: inputs.brands.heroes.length + 1,
      active: true,
      ...stamp,
    },
  ]

  const blogDocs: SeedDoc[] = [
    {
      id: "blog-directory",
      kind: "blogDirectory",
      categories: inputs.blogs.categories,
      order: 0,
      active: true,
      ...stamp,
    },
    ...inputs.blogs.posts.map((post, i) => ({
      id: post.id,
      slug: post.slug,
      kind: "blogPost",
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      ...(post.attachmentUrl ? { attachmentUrl: post.attachmentUrl } : {}),
      author: post.author,
      publishedDate: post.publishedDate,
      readTime: post.readTime,
      featured: post.featured,
      order: i + 1,
      active: true,
      ...stamp,
    })),
  ]

  const projectDocs: SeedDoc[] = [
    ...inputs.sections.events.projects.map((p, i) => ({
      id: `project-ongoing-${p.id ?? i + 1}`,
      status: p.status ?? "ongoing",
      tag: p.tag,
      title: p.title,
      location: p.location,
      ...(p.timeline ? { timeline: p.timeline } : {}),
      desc: p.desc,
      img: p.img,
      highlights: p.highlights,
      order: i + 1,
      active: true,
      ...stamp,
    })),
    ...inputs.sections.events.completedProjects.map((p, i) => ({
      id: `project-completed-${p.id ?? i + 1}`,
      status: p.status ?? "completed",
      tag: p.tag,
      title: p.title,
      location: p.location,
      ...(p.timeline ? { timeline: p.timeline } : {}),
      desc: p.desc,
      img: p.img,
      highlights: p.highlights,
      order: inputs.sections.events.projects.length + i + 1,
      active: true,
      ...stamp,
    })),
  ]

  return [
    { name: "siteConfig", docs: [companyDoc] },
    {
      name: "navigation",
      docs: navigationDocs,
      note: "27 docs — 8 main nav + 7 company + 6 verticals footer links + 5 socials + 1 footer copy.",
    },
    {
      name: "heroSlides",
      docs: heroSlideDocs,
      note: "4 home hero slides verbatim (video/poster local paths; Cloudinary swap in Phase C).",
    },
    {
      name: "homeSections",
      docs: [],
      note: "Reserved (§4.6 uses `sections`); kept empty unless a home block maps here.",
    },
    {
      name: "stats",
      docs: statDocs,
      note: "Home StatsBar items (4) with placement home; branded header copy is sections.statsBar.",
    },
    { name: "impactMetrics", docs: impactMetricDocs },
    {
      name: "sections",
      docs: sectionDocs,
      note: "12 home blocks in page-assembly order (statsBar→clients + ecosystem + admissionsCta) — copy payloads verbatim (§4.6).",
    },
    {
      name: "timelineEvents",
      docs: [...timelineAboutDocs, ...timelineHomeDocs],
      note: "12 about (growthTimeline) + 8 home growthStory = 20; home rows keep year + date alias.",
    },
    { name: "teamMembers", docs: teamMemberDocs },
    { name: "products", docs: productDocs },
    {
      name: "brands",
      docs: brandDocs,
      note: "5 brand heroes + 1 brandDirectory config doc (tabs/images/detailUrls) = 6.",
    },
    { name: "servicePillars", docs: servicePillarDocs },
    { name: "verticals", docs: verticalDocs },
    { name: "coreValues", docs: coreValueDocs },
    { name: "brandPhilosophy", docs: brandPhilosophyDocs },
    { name: "certifications", docs: certificationDocs },
    { name: "partners", docs: partnerDocs },
    {
      name: "locations",
      docs: [...locationDocs, ...gpsMarkerDocs],
      note: "13 offices + 15 network map markers (kind: gpsMarker) = 28 docs.",
    },
    { name: "operationalClusters", docs: clusterDocs },
    {
      name: "galleryItems",
      docs: galleryItemDocs,
      note: "1 galleryDirectory config doc + 100 /gallery page items + 6 home featured (featuredHome: true) = 107.",
    },
    {
      name: "blogs",
      docs: blogDocs,
      note: "1 blogDirectory config doc + editorial posts/publications/research papers.",
    },
    {
      name: "testimonials",
      docs: testimonialDocs,
      note: "4 home testimonials (img key drives the carousel avatar).",
    },
    {
      name: "faqs",
      docs: faqDocs,
      note: "11 docs — home 6 + home support strip + contact 4.",
    },
    { name: "clients", docs: clientDocs, note: "45 marquee logos (rows 15/15/15) with fallbackLabel = name." },
    { name: "projects", docs: projectDocs, note: "12 home projects (6 ongoing + 6 completed) with status field." },
    { name: "jobs", docs: jobDocs },
    {
      name: "submissions",
      docs: [],
      note: "Write-only inbox; never seeded (populated by Phase E submission APIs).",
    },
    {
      name: "mediaLibrary",
      docs: [],
      note: "Populated by scripts/media-import.mjs from public/ (Cloudinary metadata mirror).",
    },
  ]
}

/** Convenience: total doc count per collection for CLI summaries. */
export function summarize(plan: SeedCollection[]): { name: string; count: number; note?: string }[] {
  return plan.map((c) => ({ name: c.name, count: c.docs.length, note: c.note }))
}
