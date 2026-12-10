/**
 * Canonical MongoDB collection names for the aquaticnature database.
 *
 * Keep in sync with plans/admin-panel-plan.md §4. Single source of truth so
 * seed scripts, the public read API and the admin CRUD layer never drift.
 */
export const COLLECTIONS = {
  /** Single-document "site configuration" store (contacts, socials, nav labels). */
  siteConfig: "siteConfig",
  /** Navbar links (desktop + mobile share the same list). */
  navigation: "navigation",
  /** Home hero slides. */
  heroSlides: "heroSlides",
  /** Home About / Ecosystem / Team / stats strips. */
  homeSections: "homeSections",
  /** Home hero / about stat counters. */
  stats: "stats",
  /** About story stats / journey counters (sub-doc "impactMetrics"). */
  impactMetrics: "impactMetrics",
  /** Generic keyed paragraphs/section content. */
  sections: "sections",
  /** Milestones (home "Events" timeline + about "growth timeline"). */
  timelineEvents: "timelineEvents",
  /** Team members (site-wide; org-chart data also lives here). */
  teamMembers: "teamMembers",
  /** Product catalogue (all brand product cards share one shape). */
  products: "products",
  /** Brand/domain groups (subsidiaries, domains, product-family tabs). */
  brands: "brands",
  /** Service pillars + focus items (ecosystem / verticals). */
  servicePillars: "servicePillars",
  /** Subsidiaries + categories (verticals). */
  verticals: "verticals",
  /** Core values shown on verticals. */
  coreValues: "coreValues",
  /** About color philosophy + logo components. */
  brandPhilosophy: "brandPhilosophy",
  /** About certifications + partner orgs. */
  certifications: "certifications",
  partners: "partners",
  /** Network offices (single truth incl. GPS + clusters). */
  locations: "locations",
  /** State/operational clusters on the network page. */
  operationalClusters: "operationalClusters",
  /** Gallery items (home strip + full page). */
  galleryItems: "galleryItems",
  /** Blogs, publications, research papers & dynamic blog categories. */
  blogs: "blogs",
  /** Home testimonials. */
  testimonials: "testimonials",
  /** Contact + home FAQ. */
  faqs: "faqs",
  /** Existing client rows for the clients marquee. */
  clients: "clients",
  /** Ongoing and completed projects shown on the home page. */
  projects: "projects",
  /** Careers listings. */
  jobs: "jobs",
  /** Submissions inbox (enquiries / job applications / portal applications). */
  submissions: "submissions",
  /** Media-library metadata referencing Cloudinary public_ids. */
  mediaLibrary: "mediaLibrary",
} as const

export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS]

/** Public read API exposes these collections with the SAME array/object shape
 *  the components currently receive from their inline data — see plan §8. */
export const PUBLIC_COLLECTIONS = new Set<string>([
  COLLECTIONS.siteConfig,
  COLLECTIONS.navigation,
  COLLECTIONS.heroSlides,
  COLLECTIONS.homeSections,
  COLLECTIONS.stats,
  COLLECTIONS.impactMetrics,
  COLLECTIONS.sections,
  COLLECTIONS.timelineEvents,
  COLLECTIONS.teamMembers,
  COLLECTIONS.products,
  COLLECTIONS.brands,
  COLLECTIONS.servicePillars,
  COLLECTIONS.verticals,
  COLLECTIONS.coreValues,
  COLLECTIONS.brandPhilosophy,
  COLLECTIONS.certifications,
  COLLECTIONS.partners,
  COLLECTIONS.locations,
  COLLECTIONS.operationalClusters,
  COLLECTIONS.galleryItems,
  COLLECTIONS.blogs,
  COLLECTIONS.testimonials,
  COLLECTIONS.faqs,
  COLLECTIONS.clients,
  COLLECTIONS.projects,
  COLLECTIONS.jobs,
])

/** Collections the admin may list but that are never exposed on the public
 *  read endpoint (submission inbox, media library metadata). */
export const PRIVATE_COLLECTIONS = new Set<string>([
  COLLECTIONS.submissions,
  COLLECTIONS.mediaLibrary,
])
