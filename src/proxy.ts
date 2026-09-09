/**
 * Next 16 "proxy" (the v16 rename of middleware) — auth boundary for the
 * admin area.
 *
 * What it does:
 *   - `/admin/:path*` page navigations without a valid session are redirected
 *     to /admin/login (next= preserves the intended destination).
 *   - `/api/admin/:path*` requests without a valid session get a JSON 401.
 *     The auth endpoints themselves (/api/admin/auth/*) always pass through.
 *
 * What it does NOT do: it never decides "who is allowed to edit what". API
 * route handlers still call requireAdmin() (src/lib/admin/routeFactory.ts) and
 * admin pages re-check server-side — per the Next 16 proxy docs, route
 * handlers and Server Functions must verify auth themselves and never rely on
 * proxy coverage alone.
 *
 * References: node_modules/next/dist/docs/01-app/03-api-reference/
 *   03-file-conventions/proxy.md (matcher, cookies, runtime).
 */

import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { AUTH_COOKIE, verifySessionToken } from "@/lib/auth"

// Matcher constants must be statically analyzable (no variables) — path-to-regexp.
export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Login page + auth endpoints are always reachable.
  const isLoginPage = pathname === "/admin/login"
  const isAuthApi =
    pathname === "/api/admin/auth/login" ||
    pathname === "/api/admin/auth/logout" ||
    pathname === "/api/admin/auth/status"
  if (isLoginPage || isAuthApi) {
    return NextResponse.next()
  }

  const token = request.cookies.get(AUTH_COOKIE)?.value
  const session = await verifySessionToken(token)

  // Valid session — allow.
  if (session) {
    return NextResponse.next()
  }

  // API call without a session — structured JSON 401 (route handlers would
  // return the same; short-circuiting here saves a round-trip to the DB).
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Page navigation without a session — send the user to log in first.
  const loginUrl = new URL("/admin/login", request.url)
  loginUrl.searchParams.set("next", pathname)
  return NextResponse.redirect(loginUrl)
}
