import type { NextRequest } from "next/server"
import { forCollectionParam } from "@/lib/admin/routeFactory"

/**
 * Admin collection routes backed by the generic CRUD factory (plan §5.2).
 * GET  /api/admin/{collection}           -> list
 * POST /api/admin/{collection}           -> create one doc
 *
 * The dynamic [collection] segment is validated at runtime via
 * forCollectionParam() (unknown names → 404). Auth is verified inside each
 * factory method (requireAdmin) AND short-circuited at the network boundary
 * by src/proxy.ts — the proxy never replaces the in-handler check.
 */
export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/admin/[collection]">
) {
  const { collection } = await ctx.params
  return forCollectionParam(collection).list()
}

export async function POST(
  request: NextRequest,
  ctx: RouteContext<"/api/admin/[collection]">
) {
  const { collection } = await ctx.params
  return forCollectionParam(collection).create(request)
}
