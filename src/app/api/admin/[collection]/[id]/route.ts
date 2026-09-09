import type { NextRequest } from "next/server"
import { forCollectionParam } from "@/lib/admin/routeFactory"

/**
 * Admin single-document routes (plan §5.2).
 * PUT    /api/admin/{collection}/{id}  -> partial/upsert one doc
 * DELETE /api/admin/{collection}/{id}  -> delete one doc
 */
export async function PUT(
  request: NextRequest,
  ctx: RouteContext<"/api/admin/[collection]/[id]">
) {
  const { collection, id } = await ctx.params
  return forCollectionParam(collection).update(request, id)
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/admin/[collection]/[id]">
) {
  const { collection, id } = await ctx.params
  return forCollectionParam(collection).remove(id)
}
