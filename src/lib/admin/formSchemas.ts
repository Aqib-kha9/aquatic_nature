/**
 * Schema-driven admin forms.
 * ------------------------------------------------------------------
 * Replaces the raw-JSON textarea editor on /admin/collections/[collection]
 * with friendly, labeled, typed form controls. Every collection gets a
 * hand-tuned field schema; any key the schema does not describe is still
 * edited through an auto-inferred group (never raw JSON), so nothing is
 * ever hidden or lost.
 *
 * Form state is a nested object mirroring the Mongo document. Coercion
 * happens ONLY on save (string->number, list editing, etc.), so a normal
 * user can never produce invalid JSON or corrupt a document.
 */

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "toggle"
  | "image"
  | "list" // string[] — row editor with add/remove
  | "group" // nested object rendered as a sub-card
  | "groupList" // array of objects rendered as repeatable sub-cards

export interface SelectOption {
  value: string
  label: string
}

export interface FieldDef {
  key: string
  label: string
  hint?: string
  type: FieldType
  options?: SelectOption[]
  placeholder?: string
  rows?: number
  /** Sub-fields for `group` / `groupList`. */
  fields?: FieldDef[]
  /** Singular name for a groupList item card (e.g. "Feature"). */
  itemLabel?: string
  /** Defaults used when adding a new groupList item. */
  emptyItem?: Record<string, unknown>
  /** `group` whose sub-fields are inferred at render time from the value. */
  dynamic?: boolean
}

export interface CollectionFormSchema {
  collection: string
  title: string
  description?: string
  /** Collections with multiple doc kinds keyed by a discriminator field. */
  discriminator?: { key: string; map: Record<string, FieldDef[]> }
  /** Default field set (also used for new docs when no discriminator). */
  fields: FieldDef[]
  /** Keys shown as read-only badges (discriminators, timestamps). */
  metaKeys?: string[]
  /** Shown when creating a doc on collections with dynamic-only content. */
  createHint?: string
}

/** Internal audit fields never shown as editable inputs. */
export const READONLY_KEYS = new Set([
  "_id",
  "createdAt",
  "updatedAt",
  "submittedAt",
])

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function titleCaseKey(key: string): string {
  return key
    .replace(/[_-]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase())
}

/** Infers friendly form fields from an existing value (never shows JSON). */
export function inferGroupFields(value: unknown): FieldDef[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return []
  return Object.entries(value as Record<string, unknown>).map(([k, v]) => {
    const label = titleCaseKey(k)
    if (Array.isArray(v)) {
      if (v.length > 0 && typeof v[0] === "object" && v[0] !== null) {
        return {
          key: k,
          label,
          type: "groupList",
          itemLabel: label.replace(/s$/, ""),
          fields: inferGroupFields(v[0]),
          emptyItem: {},
        }
      }
      return { key: k, label, type: "list" }
    }
    if (v !== null && typeof v === "object") {
      return { key: k, label, type: "group", fields: inferGroupFields(v) }
    }
    if (typeof v === "boolean") return { key: k, label, type: "toggle" }
    if (typeof v === "number") return { key: k, label, type: "number" }
    if (typeof v === "string" && v.length > 140)
      return { key: k, label, type: "textarea", rows: 4 }
    return { key: k, label, type: "text" }
  })
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v)
}

/** Deep-collect every key a field tree touches (used for leftover inference). */
export function collectKeys(fields: FieldDef[], out: Set<string> = new Set()): Set<string> {
  for (const f of fields) {
    out.add(f.key)
    if (f.type === "group" || f.type === "groupList") collectKeys(f.fields ?? [], out)
  }
  return out
}

export interface ResolvedForm {
  fields: FieldDef[]
  meta: { key: string; value: unknown }[]
}

/**
 * Resolves the concrete field list for one document:
 * discriminator match -> dynamic-group expansion -> leftover auto-inference.
 * `forCreate` skips leftover inference and expands dynamic groups to [].
 */
export function resolveFields(
  schema: CollectionFormSchema | undefined,
  doc: Record<string, unknown> | undefined,
  forCreate = false
): ResolvedForm {
  const base: FieldDef[] = (() => {
    if (!schema) return forCreate ? [] : inferGroupFields(doc)
    if (schema.discriminator && doc) {
      const v = String((doc as Record<string, unknown>)[schema.discriminator.key] ?? "")
      if (schema.discriminator.map[v]) return schema.discriminator.map[v]
    }
    return schema.fields
  })()

  const expanded: FieldDef[] = base.map((f) => {
    if (!f.dynamic) return f
    const value = doc ? (doc as Record<string, unknown>)[f.key] : undefined
    const inner = forCreate ? [] : inferGroupFields(value)
    return { ...f, fields: inner, dynamic: false }
  })

  // Auto-infer leftovers so no document key is ever hidden.
  const covered = collectKeys(expanded)
  if (schema?.metaKeys) for (const k of schema.metaKeys) covered.add(k)
  if (schema?.discriminator) covered.add(schema.discriminator.key)
  const leftovers: FieldDef[] = []
  if (!forCreate && doc) {
    for (const [k, v] of Object.entries(doc)) {
      if (covered.has(k) || READONLY_KEYS.has(k)) continue
      const inferred = inferGroupFields({ [k]: v })
      if (inferred[0]) leftovers.push(inferred[0])
    }
  }

  const meta: { key: string; value: unknown }[] = []
  const metaSeen = new Set<string>()
  const pushMeta = (key: string) => {
    if (!doc || metaSeen.has(key) || doc[key] === undefined) return
    metaSeen.add(key)
    meta.push({ key, value: doc[key] })
  }
  if (schema?.discriminator) pushMeta(schema.discriminator.key)
  for (const k of schema?.metaKeys ?? []) pushMeta(k)
  for (const k of READONLY_KEYS) pushMeta(k)

  return { fields: [...expanded, ...leftovers], meta }
}

/* ------------------------------------------------------------------ */
/* Form <-> doc conversion (the ONLY place values are coerced)         */
/* ------------------------------------------------------------------ */

function toFormValue(field: FieldDef, value: unknown): unknown {
  switch (field.type) {
    case "number":
      return value == null ? "" : String(value)
    case "toggle":
      return Boolean(value)
    case "list":
      return Array.isArray(value) ? (value as unknown[]).slice() : []
    case "group":
      return isPlainObject(value) ? docToForm(field.fields ?? [], value) : {}
    case "groupList":
      if (!Array.isArray(value)) return []
      return (value as unknown[]).map((item) =>
        docToForm(field.fields ?? [], isPlainObject(item) ? item : {})
      )
    default:
      return value == null ? "" : String(value)
  }
}

/** Converts a Mongo doc into nested form state. */
export function docToForm(fields: FieldDef[], doc: Record<string, unknown>): Record<string, unknown> {
  const form: Record<string, unknown> = {}
  for (const f of fields) form[f.key] = toFormValue(f, doc[f.key])
  return form
}

function isEmptyValue(v: unknown): boolean {
  if (v == null) return true
  if (typeof v === "string") return v.trim() === ""
  if (Array.isArray(v)) return v.length === 0
  if (isPlainObject(v)) return Object.keys(v).length === 0
  if (typeof v === "boolean") return !v
  return false
}

/**
 * Coerces form state back into a document. Starts from `base` (the original
 * doc) so every unknown key is preserved verbatim; empty values for keys that
 * were never in the base doc are dropped instead of being invented.
 */
export function formToDoc(
  fields: FieldDef[],
  form: Record<string, unknown>,
  base: Record<string, unknown>
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...base }
  for (const f of fields) {
    const raw = form[f.key]
    const had = Object.prototype.hasOwnProperty.call(base, f.key)
    let val: unknown
    switch (f.type) {
      case "number": {
        const n = Number(raw)
        val = Number.isFinite(n) ? n : 0
        break
      }
      case "toggle":
        val = Boolean(raw)
        break
      case "list": {
        const arr = Array.isArray(raw) ? raw : []
        val = arr.map((s) => String(s).trim()).filter((s) => s.length > 0)
        break
      }
      case "group":
        val = formToDoc(
          f.fields ?? [],
          isPlainObject(raw) ? raw : {},
          isPlainObject(base[f.key]) ? (base[f.key] as Record<string, unknown>) : {}
        )
        break
      case "groupList": {
        const items = Array.isArray(raw) ? raw : []
        const baseItems = Array.isArray(base[f.key]) ? (base[f.key] as unknown[]) : []
        val = items.map((item, i) =>
          formToDoc(
            f.fields ?? [],
            isPlainObject(item) ? item : {},
            isPlainObject(baseItems[i]) ? (baseItems[i] as Record<string, unknown>) : {}
          )
        )
        break
      }
      default:
        val = String(raw ?? "").trim()
    }
    if (!had && isEmptyValue(val)) continue
    out[f.key] = val
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Shared definitions                                                  */
/* ------------------------------------------------------------------ */

const f = (key: string, label: string, type: FieldType, extra: Partial<FieldDef> = {}): FieldDef => ({
  key,
  label,
  type,
  ...extra,
})

const ORDER = f("order", "Order", "number", { hint: "Lower numbers appear first." })
const ACTIVE = f("active", "Visible", "toggle", { hint: "Off hides this item from the public site." })
const ID = (label = "ID") => f("id", label, "text", { placeholder: "Unique, e.g. about" })

const BRAND_OPTIONS = ["nariva", "mahima", "aquaxtract", "bio-inputs", "aquacare"].map((v) => ({
  value: v,
  label: v.charAt(0).toUpperCase() + v.slice(1),
}))

const VERTICAL_CATEGORY_OPTIONS = [
  "Consultancy",
  "Product & FMCG",
  "Aquaculture",
  "Rural & Finance",
  "Skill & Education",
  "Impact & NGO",
].map((v) => ({ value: v, label: v }))

/* ------------------------------------------------------------------ */
/* Collection schemas                                                  */
/* ------------------------------------------------------------------ */

export const FORM_SCHEMAS: Record<string, CollectionFormSchema> = {
  navigation: {
    collection: "navigation",
    title: "Navigation & Footer Links",
    description: "Main menu, footer columns, social icons and the footer copy block.",
    discriminator: {
      key: "kind",
      map: {
        navLink: [
          ID(),
          f("title", "Menu Label", "text", { placeholder: "e.g. About Us" }),
          f("href", "URL", "text", { placeholder: "e.g. /about" }),
          ORDER,
          ACTIVE,
        ],
        footerCompanyLink: [
          f("label", "Link Label", "text"),
          f("href", "URL", "text"),
          ORDER,
          ACTIVE,
        ],
        footerVerticalLink: [
          f("label", "Link Label", "text"),
          f("href", "URL", "text"),
          ORDER,
          ACTIVE,
        ],
        socialLink: [
          f("type", "Platform", "select", {
            options: ["instagram", "facebook", "linkedin", "twitter", "youtube"].map((v) => ({
              value: v,
              label: v.charAt(0).toUpperCase() + v.slice(1),
            })),
          }),
          f("href", "Profile URL", "text", { placeholder: "https://…" }),
          ORDER,
          ACTIVE,
        ],
        footerContent: [
          f("logo", "Footer Logo", "group", {
            fields: [
              f("src", "Logo Image", "image"),
              f("alt", "Alt Text", "text"),
            ],
          }),
          f("headquartersLabel", "Headquarters Label", "text"),
          f("brandBio", "Brand Bio", "textarea", { rows: 3 }),
          f("whatsappCta", "WhatsApp Button", "group", {
            fields: [
              f("label", "Button Label", "text"),
              f("href", "WhatsApp Link", "text", { placeholder: "https://wa.me/91…" }),
            ],
          }),
          f("contactHeading", "Contact Heading", "text"),
          f("phone", "Phone", "text"),
          f("email", "Email", "text"),
          f("address", "Address", "textarea", { rows: 2 }),
          f("viewAllOfficesLabel", "View All Offices Label", "text"),
          f("viewAllOfficesHref", "View All Offices URL", "text"),
          f("watermarkText", "Watermark Text", "text"),
          f("copyright", "Copyright Line", "text"),
          f("developer", "Developer Credit", "group", {
            fields: [
              f("label", "Label", "text"),
              f("href", "URL", "text"),
            ],
          }),
          f("cityTag", "City Tag", "text"),
          ORDER,
          ACTIVE,
        ],
      },
    },
    fields: [],
    metaKeys: ["kind"],
  },

  heroSlides: {
    collection: "heroSlides",
    title: "Home Hero Slides",
    description: "The rotating banner on the home page.",
    fields: [
      f("kicker", "Eyebrow / Kicker", "text", { placeholder: "e.g. SUSTAINABLE AQUACULTURE" }),
      f("titleLine1", "Headline — Line 1", "text"),
      f("titleLine2", "Headline — Line 2", "text"),
      f("subtitle", "Subtitle", "textarea", { rows: 2 }),
      f("videoUrl", "Background Video", "text", { placeholder: "/hero-….mp4 or https://…" }),
      f("posterSrc", "Poster Image", "image"),
      f("ctaText", "Primary Button Label", "text"),
      f("ctaHref", "Primary Button URL", "text"),
      f("moreText", "Secondary Button Label", "text"),
      f("moreHref", "Secondary Button URL", "text"),
      ORDER,
      ACTIVE,
    ],
  },

  homeSections: {
    collection: "homeSections",
    title: "Home Sections",
    description: "Reserved collection for home page blocks.",
    fields: [],
    createHint: "This collection is reserved — content is managed under other collections.",
  },

  stats: {
    collection: "stats",
    title: "Home Stats Bar",
    description: "The numbered counters on the home page.",
    fields: [
      f("value", "Counter Value", "text", { hint: "Shown as the big number, e.g. 49+", placeholder: "e.g. 49+" }),
      f("label", "Label", "text", { placeholder: "e.g. Districts Reached" }),
      f("desc", "Description", "text", { placeholder: "Short supporting line (optional)" }),
      f("placement", "Placement", "text"),
      ORDER,
    ],
  },

  impactMetrics: {
    collection: "impactMetrics",
    title: "Impact Metrics",
    description: "About-page impact counters.",
    fields: [
      ID(),
      f("count", "Count", "text", { placeholder: "e.g. 12000+" }),
      f("label", "Label", "text"),
      f("category", "Category", "text"),
      f("description", "Description", "textarea", { rows: 2 }),
      f("iconName", "Icon Name", "text", { hint: "Lucide icon key, e.g. Users" }),
      ORDER,
    ],
  },

  sections: {
    collection: "sections",
    title: "Page Sections",
    description: "Home page narrative blocks. Each block's content adapts to its data type.",
    fields: [
      f("page", "Page", "text"),
      f("section", "Section Key", "text"),
      f("contentType", "Content Type", "text"),
      f("payload", "Content", "group", { dynamic: true }),
      ORDER,
      ACTIVE,
    ],
  },

  timelineEvents: {
    collection: "timelineEvents",
    title: "Growth Timeline",
    description: "Milestones on the About page and the home growth story.",
    fields: [
      f("date", "Date", "text", { hint: "e.g. 28 MAR 2023", placeholder: "e.g. 28 MAR 2023" }),
      f("title", "Title", "text"),
      f("description", "Description", "textarea", { rows: 3 }),
      f("category", "Category", "text"),
      f("highlights", "Highlights", "list"),
      f("year", "Year", "text", { hint: "Alias shown on the home story (e.g. 2023)." }),
      ORDER,
      ACTIVE,
    ],
  },

  teamMembers: {
    collection: "teamMembers",
    title: "Team Members",
    description: "Leadership, management and regional project team profiles.",
    fields: [
      ID(),
      f("dataId", "Data ID", "text", { hint: "Link used by the page to match profiles." }),
      f("name", "Full Name", "text"),
      f("role", "Role", "text", { placeholder: "e.g. Chairman" }),
      f("category", "Team Category", "select", {
        options: ["Leadership", "Management & Operations", "Regional Project Team"].map((v) => ({ value: v, label: v })),
      }),
      f("displayCategory", "Display Category", "text"),
      f("image", "Photo", "image"),
      f("bio", "Bio", "textarea", { rows: 4 }),
      f("location", "Location", "text"),
      f("qualification", "Qualification", "text"),
      f("orgChart", "Shown in Org Chart", "toggle"),
      f("objectPosition", "Photo Position", "text", { hint: "CSS object-position, e.g. top" }),
      f("visibleOn", "Visible On", "list", {
        hint: "Pages that include this profile (home, team-page, org-chart).",
      }),
      ORDER,
      ACTIVE,
    ],
  },

  products: {
    collection: "products",
    title: "Products",
    description: "Product catalogue across the five brands.",
    fields: [
      ID(),
      f("brand", "Brand", "select", { options: BRAND_OPTIONS }),
      f("name", "Product Name", "text"),
      f("category", "Category", "text"),
      f("tagline", "Tagline", "text"),
      f("description", "Description", "textarea", { rows: 3 }),
      f("packSizes", "Pack Sizes", "list", { placeholder: "e.g. 500 g" }),
      f("features", "Features", "list"),
      ORDER,
      ACTIVE,
    ],
  },

  brands: {
    collection: "brands",
    title: "Brands",
    description: "Brand hero pages plus the /products directory config.",
    discriminator: {
      key: "kind",
      map: {
        hero: [
          f("slug", "Slug", "text", { hint: "URL segment, e.g. nariva" }),
          f("eyebrow", "Eyebrow", "text", { placeholder: "e.g. SUSTAINABLE AQUACULTURE" }),
          f("title", "Display Name", "text"),
          f("tagline", "Tagline", "text"),
          f("sub", "Sub-tagline", "text"),
          f("desc", "Description", "textarea", { rows: 4 }),
          f("logo", "Logo", "image"),
          f("logoAlt", "Logo Alt Text", "text"),
          f("values", "Brand Values", "list"),
          f("catalogEyebrow", "Catalogue Eyebrow", "text"),
          f("catalogHeading", "Catalogue Heading", "text"),
          ORDER,
          ACTIVE,
        ],
        brandDirectory: [
          f("tabs", "Product Tabs", "groupList", {
            itemLabel: "Tab",
            fields: [
              f("id", "Tab ID", "text"),
              f("name", "Display Name", "text"),
              f("count", "Item Count", "number"),
              f("href", "URL (optional)", "text"),
            ],
          }),
          f("images", "Brand Tile Images", "group", { dynamic: true }),
          f("detailUrls", "Brand Detail URLs", "group", { dynamic: true }),
          ORDER,
          ACTIVE,
        ],
      },
    },
    fields: [],
    metaKeys: ["kind"],
  },

  servicePillars: {
    collection: "servicePillars",
    title: "Service Pillars",
    description: "The numbered service pillars on the services page.",
    fields: [
      f("number", "Number", "text", { placeholder: "e.g. 01" }),
      f("title", "Title", "text"),
      f("focusItems", "Focus Items", "list"),
      ORDER,
    ],
  },

  verticals: {
    collection: "verticals",
    title: "Business Verticals",
    description: "Subsidiary / domain verticals shown across the site.",
    fields: [
      ID(),
      f("name", "Name", "text"),
      f("subtitle", "Subtitle", "text"),
      f("description", "Description", "textarea", { rows: 3 }),
      f("category", "Category", "select", { options: VERTICAL_CATEGORY_OPTIONS }),
      f("focusAreas", "Focus Areas", "list"),
      f("slug", "Slug", "text"),
      f("logo", "Logo", "image"),
      ORDER,
      ACTIVE,
    ],
  },

  coreValues: {
    collection: "coreValues",
    title: "Core Values",
    description: "Company core values shown on the About page.",
    fields: [
      f("title", "Title", "text"),
      f("desc", "Description", "textarea", { rows: 2 }),
      ORDER,
    ],
  },

  brandPhilosophy: {
    collection: "brandPhilosophy",
    title: "Brand Philosophy",
    description: "Color pillars, logo components and the brand vision statement.",
    discriminator: {
      key: "type",
      map: {
        color: [
          f("name", "Color Name", "text"),
          f("hex", "Hex Code", "text", { placeholder: "e.g. #3F7D4F" }),
          f("tagline", "Tagline", "text"),
          f("represents", "Represents", "text"),
          f("symbolizes", "Symbolizes", "text"),
          ORDER,
        ],
        logoComponent: [
          f("number", "Number", "text"),
          f("title", "Title", "text"),
          f("symbolizes", "Symbolizes", "text"),
          f("description", "Description", "textarea", { rows: 3 }),
          ORDER,
        ],
        vision: [
          f("statement", "Vision Statement", "textarea", { rows: 4 }),
          ORDER,
        ],
      },
    },
    fields: [],
    metaKeys: ["type"],
  },

  certifications: {
    collection: "certifications",
    title: "Certifications",
    description: "Certifications and accreditations.",
    fields: [
      ID(),
      f("name", "Name", "text"),
      f("badge", "Badge Image", "image"),
      f("description", "Description", "textarea", { rows: 2 }),
      ORDER,
    ],
  },

  partners: {
    collection: "partners",
    title: "Partners",
    description: "Partner / collaborator organisations.",
    fields: [
      ID(),
      f("name", "Name", "text"),
      f("fullTitle", "Full Title", "text"),
      f("logoBadge", "Logo Badge", "image"),
      f("img", "Image", "image"),
      f("category", "Category", "text"),
      ORDER,
    ],
  },

  locations: {
    collection: "locations",
    title: "Locations & Network Map",
    description: "Office address directory plus the network-map GPS markers.",
    discriminator: {
      key: "kind",
      map: {
        gpsMarker: [
          ID(),
          f("name", "Marker Name", "text"),
          f("type", "Type", "select", {
            options: ["HQ", "INCUBATION", "ACADEMY", "BRANCH", "CLUSTER"].map((v) => ({ value: v, label: v })),
          }),
          f("typeLabel", "Type Label", "text"),
          f("city", "City", "text"),
          f("state", "State", "text"),
          f("address", "Address", "textarea", { rows: 2 }),
          f("phone", "Phone", "text"),
          f("email", "Email", "text"),
          f("pincode", "Pincode", "text"),
          f("focusArea", "Focus Area", "text"),
          f("districts", "Districts", "list"),
          f("lat", "Latitude", "number"),
          f("lng", "Longitude", "number"),
          f("radiusMeters", "Radius (m)", "number"),
          f("googleMapUrl", "Google Maps URL", "text"),
          f("visibleOn", "Visible On", "list"),
          ORDER,
        ],
        office: [
          ID(),
          f("type", "Office Type", "select", {
            options: ["registered", "regional", "corporate", "incubation", "academy", "branch"].map((v) => ({
              value: v,
              label: v.charAt(0).toUpperCase() + v.slice(1),
            })),
          }),
          f("typeLabel", "Type Label", "text"),
          f("name", "Office Name", "text"),
          f("address", "Address", "textarea", { rows: 2 }),
          f("city", "City", "text"),
          f("state", "State", "text"),
          f("pincode", "Pincode", "text"),
          f("phone", "Phone", "text"),
          f("email", "Email", "text"),
          f("lat", "Latitude", "number"),
          f("lng", "Longitude", "number"),
          f("googleMapUrl", "Google Maps URL", "text"),
          f("visibleOn", "Visible On", "list"),
          ORDER,
        ],
      },
    },
    fields: [],
    metaKeys: ["kind"],
  },

  operationalClusters: {
    collection: "operationalClusters",
    title: "Operational Clusters",
    description: "State-wise operational clusters and focus districts.",
    fields: [
      f("state", "State", "text"),
      f("code", "Code", "text"),
      f("focusArea", "Focus Area", "text"),
      f("districts", "Districts", "list"),
      ORDER,
    ],
  },

  galleryItems: {
    collection: "galleryItems",
    title: "Gallery",
    description: "Gallery page items, home featured items and the category directory.",
    discriminator: {
      key: "kind",
      map: {
        galleryDirectory: [
          f("categories", "Categories", "list"),
          ORDER,
          ACTIVE,
        ],
      },
    },
    fields: [
      ID(),
      f("galleryId", "Gallery ID", "text"),
      f("type", "Type", "select", {
        options: ["image", "video"].map((v) => ({ value: v, label: v })),
      }),
      f("title", "Title", "text"),
      f("category", "Category", "text"),
      f("src", "Image / Video", "image"),
      f("img", "Home Image Alias", "image", { hint: "Home mosaic uses this when set." }),
      f("description", "Description", "textarea", { rows: 2 }),
      f("span", "Home Grid Span", "text", { hint: "Tailwind col classes, e.g. col-span-2" }),
      f("featuredHome", "Featured on Home", "toggle"),
      ORDER,
      ACTIVE,
    ],
    metaKeys: ["kind"],
  },

  blogs: {
    collection: "blogs",
    title: "Blogs & Categories",
    description: "Blog posts, publications, research papers and dynamic navigation categories.",
    discriminator: {
      key: "kind",
      map: {
        blogDirectory: [
          f("categories", "Categories", "list"),
          ORDER,
          ACTIVE,
        ],
      },
    },
    fields: [
      ID(),
      f("slug", "Slug", "text"),
      f("title", "Title", "text"),
      f("category", "Category", "text"),
      f("excerpt", "Excerpt", "textarea", { rows: 2 }),
      f("content", "Full Content", "textarea", { rows: 6 }),
      f("coverImage", "Cover Image", "image"),
      f("attachmentUrl", "Attachment / PDF URL", "text"),
      f("author", "Author", "text"),
      f("publishedDate", "Published Date", "text"),
      f("readTime", "Read Time", "text"),
      f("featured", "Featured", "toggle"),
      ORDER,
      ACTIVE,
    ],
    metaKeys: ["kind"],
  },

  testimonials: {
    collection: "testimonials",
    title: "Testimonials",
    description: "Customer quotes on the home page carousel.",
    fields: [
      ID(),
      f("name", "Name", "text"),
      f("role", "Role", "text"),
      f("location", "Location", "text"),
      f("quote", "Quote", "textarea", { rows: 3 }),
      f("img", "Photo", "image"),
      ORDER,
      ACTIVE,
    ],
  },

  faqs: {
    collection: "faqs",
    title: "FAQs",
    description: "Home, support strip and contact FAQs.",
    discriminator: {
      key: "placement",
      map: {
        home: [
          ID(),
          f("category", "Category", "text"),
          f("question", "Question", "textarea", { rows: 2 }),
          f("answer", "Answer", "textarea", { rows: 4 }),
          ORDER,
          ACTIVE,
        ],
        contact: [
          ID(),
          f("q", "Question", "textarea", { rows: 2 }),
          f("a", "Answer", "textarea", { rows: 4 }),
          ORDER,
          ACTIVE,
        ],
      },
    },
    fields: [
      f("kind", "Kind", "text", { hint: "e.g. support strip" }),
      f("label", "Label", "text"),
      f("line", "Line", "textarea", { rows: 2 }),
      ORDER,
      ACTIVE,
    ],
    metaKeys: ["placement", "kind"],
  },

  clients: {
    collection: "clients",
    title: "Clients",
    description: "Marquee logos grouped in rows (15 per row).",
    fields: [
      ID(),
      f("name", "Client Name", "text"),
      f("type", "Type", "text"),
      f("src", "Logo", "image"),
      f("row", "Row", "number", { hint: "Which marquee row (1-3)." }),
      f("fallbackLabel", "Fallback Label", "text", { hint: "Shown if the logo fails to load." }),
      ORDER,
    ],
  },

  projects: {
    collection: "projects",
    title: "Projects",
    description: "Ongoing and completed projects displayed on the home page.",
    fields: [
      ID(),
      f("status", "Project Status", "select", {
        options: [
          { value: "ongoing", label: "Ongoing" },
          { value: "completed", label: "Completed" },
        ],
      }),
      f("tag", "Tag / Category", "text", { placeholder: "e.g. Women Livelihood" }),
      f("title", "Title", "text"),
      f("location", "Location / Vertical", "text", { placeholder: "e.g. Bhopal, MP" }),
      f("timeline", "Timeline / Duration", "text", { placeholder: "e.g. 2025 – Present" }),
      f("desc", "Description", "textarea", { rows: 3 }),
      f("img", "Project Image", "image"),
      f("highlights", "Highlights", "list"),
      ORDER,
      ACTIVE,
    ],
    metaKeys: ["status"],
  },

  jobs: {
    collection: "jobs",
    title: "Careers",
    description: "Open job positions on the careers page.",
    fields: [
      ID(),
      f("title", "Title", "text"),
      f("department", "Department", "text"),
      f("location", "Location", "text"),
      f("type", "Type", "text", { placeholder: "e.g. Full-Time" }),
      f("description", "Description", "textarea", { rows: 3 }),
      f("requirements", "Requirements", "list"),
      f("responsibilities", "Responsibilities", "list"),
      f("postedAt", "Posted At", "text", { hint: "Display date, e.g. 1 FEB 2025" }),
      ORDER,
      ACTIVE,
    ],
    metaKeys: ["postedAt"],
  },

  submissions: {
    collection: "submissions",
    title: "Submissions Inbox",
    description: "Enquiries, project and job applications sent from the public site.",
    discriminator: {
      key: "kind",
      map: {
        "job-application": [
          f("name", "Name", "text"),
          f("email", "Email", "text"),
          f("phone", "Phone", "text"),
          f("jobId", "Job ID", "text"),
          f("jobTitle", "Job Title", "text"),
          f("resumeUrl", "Resume URL", "text"),
          f("resumeName", "Resume Filename", "text"),
          f("coverLetter", "Cover Letter", "textarea", { rows: 4 }),
          f("status", "Status", "select", {
            options: ["new", "reviewed", "contacted", "closed"].map((v) => ({ value: v, label: v })),
          }),
          f("source", "Source", "text"),
        ],
      },
    },
    fields: [
      f("name", "Name", "text"),
      f("email", "Email", "text"),
      f("phone", "Phone", "text"),
      f("subject", "Subject", "text"),
      f("detail", "Detail", "text"),
      f("message", "Message", "textarea", { rows: 4 }),
      f("status", "Status", "select", {
        options: ["new", "reviewed", "contacted", "closed"].map((v) => ({ value: v, label: v })),
      }),
      f("source", "Source", "text"),
    ],
    metaKeys: ["kind"],
  },

  mediaLibrary: {
    collection: "mediaLibrary",
    title: "Media Library",
    description: "Cloudinary uploads mirrored for asset management.",
    fields: [
      ID(),
      f("publicId", "Public ID", "text"),
      f("url", "URL", "text"),
      f("secureUrl", "Secure URL", "text"),
      f("folder", "Folder", "text"),
      f("format", "Format", "text"),
      f("width", "Width", "number"),
      f("height", "Height", "number"),
      f("bytes", "Bytes", "number"),
      f("tags", "Tags", "list"),
    ],
  },
}