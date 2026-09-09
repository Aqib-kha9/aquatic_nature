/**
 * Public content read layer (plan §5.1 + §5.6).
 *
 * Sits between the public /api/content/* route handlers and MongoDB:
 *  - collection names are validated against PUBLIC_COLLECTIONS at the route;
 *  - reads are cached with `use cache` + cacheLife("max") and tagged with the
 *    plain collection name, so the admin CRUD factory's
 *    revalidateTag(collection, "max") invalidates them (stale-while-revalidate);
 *  - documents keep the component-facing shape (plan §4 payloads were seeded
 *    verbatim from the inline arrays), with canonical -> native key aliases
 *    (e.g. heroSlides kicker/subtitle/videoUrl -> categoryLabel/description/
 *    videoSrc) applied at this boundary so JSX stays untouched;
 *  - the document's own content `id` is preserved (jobs are numeric ids,
 *    galleries are "gallery-1"...) and the Mongo _id is surfaced as `mongoId`.
 */
import { cacheLife, cacheTag } from "next/cache"
import { ObjectId, type Document, type Sort } from "mongodb"
import { getDb } from "@/lib/mongodb"

/** Query fields that map 1:1 onto stored document fields (server whitelist). */
const EQUALITY_FILTER_FIELDS = [
  "placement",
  "category",
  "brand",
  "kind",
  "page",
  "section",
  "type",
  "slug",
  "displayCategory",
  "visibleOn",
] as const

/** Per-collection sort overrides; everything else lists by `order` then `_id`. */
const DEFAULT_SORTS: Record<string, Sort> = {
  // Marquee logos are seeded row 1..3, each with order 1..15 — keep them in
  // display order (row asc, position-within-row asc).
  clients: { row: 1, order: 1, _id: 1 },
}

/**
 * Canonical (plan §4, what admin edits) -> component-native (what JSX reads)
 * key aliases applied at the API boundary. The original key stays on the doc
 * so both spellings are always available; only the alias is *added*.
 */
const NATIVE_ALIASES: Record<string, Record<string, string>> = {
  heroSlides: {
    kicker: "categoryLabel",
    subtitle: "description",
    videoUrl: "videoSrc",
  },
}

export interface PublicListParams {
  placement?: string
  category?: string
  brand?: string
  kind?: string
  page?: string
  section?: string
  type?: string
  slug?: string
  displayCategory?: string
  visibleOn?: string
  featuredHome?: string
  /** When "1", skip the default `active` filter (returns inactive rows too). */
  includeInactive?: string
}

/**
 * Builds the Mongo filter for a list request from the whitelisted query
 * params. Featured booleans are coerced to real booleans (never strings).
 */
export function buildListFilter(
  params: Record<string, string>
): Record<string, unknown> {
  const filter: Record<string, unknown> = {}
  for (const field of EQUALITY_FILTER_FIELDS) {
    const value = params[field]
    if (value !== undefined && value !== "") filter[field] = value
  }
  if (params.featuredHome === "true") filter.featuredHome = true
  else if (params.featuredHome === "false") filter.featuredHome = false

  // Public reads show active content only; `includeInactive=1` opts out.
  // `{ $ne: false }` keeps docs that never carry the flag (siteConfig,
  // operationalClusters, ...) visible alongside active rows.
  if (params.includeInactive !== "1") {
    filter.active = { $ne: false }
  }
  return filter
}

/** Adds canonical -> native aliases for the collection (originals retained). */
function projectDoc(
  collection: string,
  doc: Record<string, unknown>
): Record<string, unknown> {
  const aliases = NATIVE_ALIASES[collection]
  if (!aliases) return doc
  const out: Record<string, unknown> = { ...doc }
  for (const [sourceKey, nativeKey] of Object.entries(aliases)) {
    if (sourceKey in out && out[sourceKey] !== undefined) {
      out[nativeKey] = out[sourceKey]
    }
  }
  return out
}

/**
 * Public-facing document serializer. Keeps the document's own content `id`
 * (detail pages address docs by that id) and exposes the Mongo _id as
 * `mongoId`; strips inert seed/audit stamps from the payload.
 */
export function serializeContentDoc(
  collection: string,
  doc: Record<string, unknown>
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...doc }
  const objectId = out._id as { toHexString?: () => string } | undefined
  if (objectId?.toHexString) out.mongoId = objectId.toHexString()
  delete out._id
  delete out.createdAt
  delete out.updatedAt
  return projectDoc(collection, out)
}

/**
 * Cached list read. Tag = collection name so an admin save anywhere on the
 * collection invalidates every filtered variant (routeFactory writes call
 * revalidateTag(collection, "max") already).
 *
 * NOTE: scripts/seed-db.mjs writes straight to Mongo and does NOT call
 * revalidateTag, so after a direct re-seed the dev server keeps serving the
 * pre-seed cached payload until an HMR touch of this module (or a dev server
 * restart) rotates the refresh hash. Production re-seeds land before first
 * request, so they never hit this.
 */
export async function listContentDocs(
  collection: string,
  filter: Record<string, unknown>
): Promise<Record<string, unknown>[]> {
  "use cache"
  cacheLife("max")
  cacheTag(collection)
  const db = await getDb()
  const sort: Sort = DEFAULT_SORTS[collection] ?? { order: 1, _id: 1 }
  const docs = await db
    .collection(collection)
    .find(filter as Document)
    .sort(sort)
    .limit(1000)
    .toArray()
  return docs.map((doc) =>
    serializeContentDoc(collection, doc as unknown as Record<string, unknown>)
  )
}

/**
 * Cached single-doc read. Lookup is by the document's own `id` field — string
 * or numeric ("1" also matches stored number 1, which careers/[id] relies on
 * via `j.id.toString() === id`) — falling back to the Mongo _id when the
 * segment is a valid ObjectId.
 */
export async function getContentDocById(
  collection: string,
  id: string
): Promise<Record<string, unknown> | null> {
  "use cache"
  cacheLife("max")
  cacheTag(collection)
  const db = await getDb()
  const numeric = /^\d+$/.test(id) ? Number(id) : null
  const conditions: Document[] = [{ id }]
  if (numeric !== null) conditions.push({ id: numeric })
  if (ObjectId.isValid(id)) conditions.push({ _id: new ObjectId(id) })
  const doc = await db
    .collection(collection)
    .findOne({ $or: conditions } as Document)
  if (!doc) return null
  return serializeContentDoc(collection, doc as unknown as Record<string, unknown>)
}
