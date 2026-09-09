import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"
import { ok } from "@/lib/api"

/**
 * GET /api/admin/auth/status
 * Returns the current admin session (or 401). Used by the admin UI to decide
 * redirects and to surface the logged-in username.
 */
export async function GET() {
  try {
    const session = await requireAdmin()
    return ok({ username: session.username })
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
