import { cookies } from "next/headers"
import { AUTH_COOKIE } from "@/lib/auth"
import { ok } from "@/lib/api"

/**
 * POST /api/admin/auth/logout
 * Clears the admin session cookie. Idempotent — 200 even if already logged out.
 */
export async function POST() {
  const store = await cookies()
  store.delete(AUTH_COOKIE)
  return ok({ loggedOut: true })
}
