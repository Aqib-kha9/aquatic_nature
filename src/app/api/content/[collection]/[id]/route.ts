import type { NextRequest } from "next/server"
import { PUBLIC_COLLECTIONS } from "@/lib/constants"
import { notFound, ok, serverError } from "@/lib/api"
import { getContentDocById } from "@/lib/contentRead"

/**
 * Public single-doc endpoint (plan §5.1) — used by job detail, product detail,
 * gallery lightbox and any other deep link. Lookup is by the document's own
 * `id` field (string or numeric) with a Mongo _id fallback, so it matches how
 * the current pages address docs (e.g. careers/[id] uses j.id.toString()).
 */
export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/content/[collection]/[id]">
) {
  const { collection, id } = await ctx.params
  if (!PUBLIC_COLLECTIONS.has(collection)) {
    return notFound("Unknown content collection")
  }
  try {
    const doc = await getContentDocById(collection, id)
    if (!doc) return notFound("Document not found")
    return ok(doc)
  } catch (error) {
    console.error(`[content] GET /api/content/${collection}/${id} failed`, error)
    return serverError("Content temporarily unavailable")
  }
}
