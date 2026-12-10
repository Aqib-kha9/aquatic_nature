#!/usr/bin/env node
/**
 * Seed runner for the aquaticnature database.
 *
 *   node --env-file=.env.local --experimental-strip-types scripts/seed-db.mjs [--dry-run] [--collection=<name>]
 *
 * Why these flags:
 *  - `--env-file=.env.local`  : Node 22 loads MONGODB_URI / MONGODB_DB for us.
 *  - `--experimental-strip-types` : lets Node import the pure-TS `src/data/*`
 *    and `src/lib/seed.ts` modules directly (no build step, no extra deps).
 *
 * Behaviour:
 *  - `--dry-run` (default when MONGODB_URI is missing): prints what WOULD be
 *    written per collection — the exact plan §4 shapes + counts derived from
 *    the current `src/data` arrays. Verifiable against today's UI with NO
 *    credentials.
 *  - live (MONGODB_URI set): for every seeded collection, delete-all then
 *    insert the docs verbatim (idempotent — safe to re-run). The full plan is
 *    assembled from src/data/* (company/about/team/products/locations) plus the
 *    src/lib/deep-seed/* content modules (nav/footer/hero/home sections/
 *    timeline/testimonials/faqs/clients/gallery/brands/gps).
 *  - `--collection=<name>`: restrict to a single collection (useful while
 *    incrementally seeding during Phase C).
 *
 * Atlas M0/free-tier note: no multi-document transactions, so each collection
 * is wiped+inserted individually; a re-run restores any partial state.
 */
import { readFileSync, existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

// --- Resolve project root so imports work regardless of CWD -----------------
const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")

// --- Load .env.local manually when --env-file was not supplied ---------------
// (Keeps `node scripts/seed-db.mjs` from a bare shell working too.)
function loadEnvFile() {
  const envPath = resolve(root, ".env.local")
  if (!existsSync(envPath)) return
  const raw = readFileSync(envPath, "utf8")
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const eq = trimmed.indexOf("=")
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) process.env[key] = value
  }
}
loadEnvFile()

// --- Parse args ---------------------------------------------------------------
const args = process.argv.slice(2)
const dryRun = args.includes("--dry-run")
const onlyArg = args.find((a) => a.startsWith("--collection="))
const only = onlyArg ? onlyArg.slice("--collection=".length) : null
if (args.includes("--help") || args.includes("-h")) {
  console.log(`Usage:
  node --env-file=.env.local --experimental-strip-types scripts/seed-db.mjs [--dry-run] [--collection=<name>]

  --dry-run            Print the per-collection seed plan without writing.
  --collection=<name>  Seed only that collection (e.g. --collection=products).`)
  process.exit(0)
}

// --- Import data + seed builder (pure TS, no aliases) -------------------------
const data = {
  companyInfo: await import("../src/data/companyInfo.ts"),
  growthTimeline: await import("../src/data/growthTimeline.ts"),
  impactStats: await import("../src/data/impactStats.ts"),
  jobs: await import("../src/data/jobs.ts"),
  locations: await import("../src/data/locations.ts"),
  team: await import("../src/data/team.ts"),
  products: await import("../src/data/products.ts"),
  verticals: await import("../src/data/verticals.ts"),
  brandPhilosophy: await import("../src/data/brandPhilosophy.ts"),
}

// Inline content modules captured at source fidelity (src/lib/deep-seed/*).
const deep = {
  navigation: await import("../src/lib/deep-seed/navigation.ts"),
  heroSlides: await import("../src/lib/deep-seed/heroSlides.ts"),
  stats: await import("../src/lib/deep-seed/stats.ts"),
  sections: await import("../src/lib/deep-seed/sections.ts"),
  timelineHome: await import("../src/lib/deep-seed/timeline-home.ts"),
  testimonials: await import("../src/lib/deep-seed/testimonials.ts"),
  faqs: await import("../src/lib/deep-seed/faqs.ts"),
  clients: await import("../src/lib/deep-seed/clients.ts"),
  gallery: await import("../src/lib/deep-seed/gallery.ts"),
  blogs: await import("../src/lib/deep-seed/blogs.ts"),
  brands: await import("../src/lib/deep-seed/brands.ts"),
  teamHome: await import("../src/lib/deep-seed/team-home.ts"),
  gps: await import("../src/lib/deep-seed/gps.ts"),
  teamPage: await import("../src/lib/deep-seed/team.ts"),
}

const { buildSeedData, summarize } = await import("../src/lib/seed.ts")

// Canonical collection-name source of truth (constants.ts).
const { COLLECTIONS, PUBLIC_COLLECTIONS } = await import("../src/lib/constants.ts")
const canonicalNames = new Set(Object.values(COLLECTIONS))
const publicNames = new Set(PUBLIC_COLLECTIONS)

// -----------------------------------------------------------------------------
const inputs = {
  companyDetails: data.companyInfo.COMPANY_DETAILS,
  certifications: data.companyInfo.CERTIFICATIONS,
  partners: data.companyInfo.PARTNER_ORGANISATIONS,
  growthTimeline: data.growthTimeline.GROWTH_TIMELINE,
  impactMetrics: data.impactStats.FY_IMPACT_METRICS,
  jobs: data.jobs.openPositions,
  offices: data.locations.OFFICES,
  operationalClusters: data.locations.OPERATIONAL_CLUSTERS,
  team: {
    leadership: data.team.TOP_LEADERSHIP,
    management: data.team.MANAGEMENT_OPERATIONS,
    regional: data.team.REGIONAL_PROJECT_TEAM,
    orgChartMembers: deep.teamPage.orgChartMembers,
  },
  products: {
    nariva: data.products.NARIVA_PRODUCTS,
    mahima: data.products.MAHIMA_PRODUCTS,
    aquaxtract: data.products.AQUAXTRACT_PRODUCTS,
    "bio-inputs": data.products.BIO_INPUTS_PRODUCTS,
    aquacare: data.products.AQUACARE_PRODUCTS,
  },
  servicePillars: data.verticals.SERVICE_PILLARS,
  subsidiaries: data.verticals.SUBSIDIARIES,
  coreValues: data.verticals.CORE_VALUES,
  colorPhilosophy: data.brandPhilosophy.COLOR_PHILOSOPHY,
  logoComponents: data.brandPhilosophy.LOGO_COMPONENTS,
  brandVisionStatement: data.brandPhilosophy.BRAND_VISION_STATEMENT,

  // --- Deep-seed content (src/lib/deep-seed/*) ---
  navigation: {
    navLinks: deep.navigation.navLinks,
    footerCompany: deep.navigation.footerCompanyLinks,
    footerVerticals: deep.navigation.footerVerticalLinks,
    socials: deep.navigation.socialLinks,
    footer: deep.navigation.footerContent,
  },
  heroSlides: deep.heroSlides.heroSlides,
  homeStats: deep.stats.homeStats,
  statsBarHeader: deep.stats.statsBarHeader,
  sections: {
    about: deep.sections.aboutSection,
    principal: deep.sections.principalSection,
    facilities: deep.sections.facilitiesSection,
    virtualTour: deep.sections.virtualTourSection,
    toppers: {
      header: deep.sections.toppersHeader,
      items: deep.sections.toppersAchievements,
    },
    events: {
      header: deep.sections.eventsHeader,
      projects: deep.sections.ongoingProjects,
      completedProjects: deep.sections.completedProjects,
    },
    meetTeachers: {
      header: deep.teamHome.meetTeachersHeader,
      leaders: deep.teamHome.homeLeaders,
    },
    ecosystem: deep.sections.ecosystemSection,
    admissionsCta: deep.sections.admissionsCtaSection,
  },
  homeGrowthEvents: deep.timelineHome.homeGrowthEvents,
  testimonials: {
    header: deep.testimonials.testimonialsHeader,
    items: deep.testimonials.testimonials,
  },
  faqs: {
    home: deep.faqs.homeFaqs,
    support: deep.faqs.homeFaqSupport,
    contact: deep.faqs.contactFaqs,
  },
  clients: {
    header: deep.clients.clientsHeader,
    rows: [deep.clients.clientsRow1, deep.clients.clientsRow2, deep.clients.clientsRow3],
  },
  gallery: {
    categories: deep.gallery.galleryCategories,
    pageItems: deep.gallery.galleryPageItems,
    homeItems: deep.gallery.homeGalleryItems,
  },
  blogs: {
    categories: deep.blogs.blogCategories,
    posts: deep.blogs.blogPosts,
  },
  brands: {
    heroes: deep.brands.brandHeroes,
    images: deep.brands.brandImages,
    detailUrls: deep.brands.brandDetailUrls,
    tabs: deep.brands.brandBrands,
  },
  gps: {
    officeCoords: deep.gps.officeGpsCoordsMap,
    markers: deep.gps.allRealGpsMarkers,
  },
}

const plan = buildSeedData(inputs)

// Validate every plan collection name against constants.ts before any write.
for (const col of plan) {
  if (!canonicalNames.has(col.name)) {
    console.error(`[error] Collection name "${col.name}" is not in src/lib/constants.ts COLLECTIONS.`)
    process.exit(1)
  }
  if (only && col.name !== only) continue
  if (!only) {
    if (col.name === "submissions" || col.name === "mediaLibrary") {
      // Handled by their own scripts — skip here.
      col.note = col.note || "Managed separately (submission inbox / media import)."
    }
  }
}

const filtered = only ? plan.filter((c) => c.name === only) : plan
if (only && filtered.length === 0) {
  console.error(`[error] No collection named "${only}". Known: ${[...canonicalNames].join(", ")}`)
  process.exit(1)
}

const summary = summarize(filtered)
const totalDocs = summary.reduce((sum, s) => sum + s.count, 0)

console.log("\n============================================================")
console.log("AQUATIC Nature — seed plan (src/data -> Mongo collections)")
console.log("============================================================")
console.log(`DB:    ${process.env.MONGODB_DB || "aquaticnature"}`)
console.log(`Mode:  ${dryRun ? "DRY RUN (nothing written)" : "LIVE (writes to Mongo)"}`)
console.log(`Scope: ${only ? `collection "${only}"` : "all collections in plan"}`)
console.log("------------------------------------------------------------")
for (const s of summary) {
  const pending = s.note && s.note.startsWith("Pending") ? "  [pending Phase C]" : ""
  const pad = " ".repeat(Math.max(0, 26 - s.name.length))
  console.log(`  ${s.name}${pad}${String(s.count).padStart(4)} docs${pending}`)
}
console.log("------------------------------------------------------------")
console.log(`Total seedable docs across scope: ${totalDocs}`)
console.log("============================================================\n")

// Sanity checks against the plan's expected counts (catches accidental data edits).
const expectations = {
  navigation: 32, // 5 main nav + 5 company + 16 important links footer + 5 socials + 1 footer copy
  heroSlides: 4,
  stats: 4, // home StatsBar items (placement home)
  sections: 12, // home narrative blocks in page-assembly order (statsBar→clients + ecosystem + admissionsCta)
  timelineEvents: 18, // 12 about (growthTimeline) + 6 home (growthStory)
  brands: 6, // 5 brand heroes + 1 brandDirectory config doc
  galleryItems: 1, // 1 empty galleryDirectory config doc (media & filters managed from admin)
  blogs: 5, // 1 blogDirectory config doc + 4 starter posts across categories
  testimonials: 4,
  faqs: 11, // 6 home + 1 home support strip + 4 contact
  clients: 45, // 3 marquee rows x 15
  projects: 12, // 6 ongoing + 6 completed home projects
  products: 43,
  teamMembers: 25,
  locations: 28, // 13 offices + 15 network map markers (kind: gpsMarker)
  operationalClusters: 6,
  certifications: 6,
  partners: 22,
  servicePillars: 6,
  verticals: 11,
  coreValues: 5,
  jobs: 4,
  impactMetrics: 11, // 10 FY metrics + 1 verticals count (drives the About stat row)
  brandPhilosophy: 11, // 4 colors + 6 logo components + 1 vision
}
for (const [name, expected] of Object.entries(expectations)) {
  const col = filtered.find((c) => c.name === name)
  if (!col) continue
  if (col.docs.length !== expected) {
    console.warn(
      `[warn] ${name}: expected ${expected} docs from plan but src/data yields ${col.docs.length}. ` +
        `Review before seeding — UI counts must stay identical.`
    )
  }
}

if (dryRun) {
  console.log("Dry run complete — no database connection attempted.\n")
  process.exit(0)
}

// --- Live mode ----------------------------------------------------------------
const mongoUri = process.env.MONGODB_URI
if (!mongoUri) {
  console.error(
    "[error] MONGODB_URI not found. Run with --env-file=.env.local or set it in the environment.\n" +
      "Use --dry-run to inspect the plan without a database."
  )
  process.exit(1)
}

const { MongoClient } = await import("mongodb")
const dbName = process.env.MONGODB_DB || "aquaticnature"
const client = new MongoClient(mongoUri, { maxPoolSize: 10 })

const collectionsToWrite = filtered.filter(
  (c) => c.docs.length > 0 && c.name !== "submissions" && c.name !== "mediaLibrary"
)

try {
  await client.connect()
  const db = client.db(dbName)
  console.log(`Connected to MongoDB (db: ${dbName}).`)

  for (const col of collectionsToWrite) {
    const coll = db.collection(col.name)
    const before = await coll.countDocuments({})
    await coll.deleteMany({})
    if (col.docs.length > 0) {
      await coll.insertMany(col.docs)
    }
    console.log(`  [ok] ${col.name}: ${before} -> ${col.docs.length} docs`)
  }

  const skipped = filtered.filter((c) => !collectionsToWrite.includes(c))
  if (skipped.length > 0) {
    console.log(`Skipped (no docs / managed elsewhere): ${skipped.map((c) => c.name).join(", ")}`)
  }
  console.log("Seed complete.\n")
} finally {
  await client.close()
}
