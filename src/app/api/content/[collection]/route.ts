import type { NextRequest } from "next/server"
import { PUBLIC_COLLECTIONS } from "@/lib/constants"
import { notFound, ok, serverError } from "@/lib/api"
import { buildListFilter, listContentDocs } from "@/lib/contentRead"

/**
 * Public content list endpoint (plan §5.1) — no auth, but the collection name
 * is server-validated against PUBLIC_COLLECTIONS (src/proxy.ts never guards
 * /api/content, so this route is the only boundary).
 *
 *   GET /api/content/{collection}?placement=&category=&brand=&kind=&...
 *     -> filtered list, sorted by `order`, cached + tagged by collection.
 *
 * Reads run through listContentDocs() whose `use cache` output is invalidated
 * by every admin write (revalidateTag(collection, "max")).
 */
export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/content/[collection]">
) {
  const { collection } = await ctx.params
  if (!PUBLIC_COLLECTIONS.has(collection)) {
    return notFound("Unknown content collection")
  }
  const params = Object.fromEntries(request.nextUrl.searchParams.entries())
  const filter = buildListFilter(params)
  try {
    const docs = await listContentDocs(collection, filter)
    return ok(docs)
  } catch (error) {
    console.error(`[content] GET /api/content/${collection} failed`, error)
    return serverError("Content temporarily unavailable")
  }
}
