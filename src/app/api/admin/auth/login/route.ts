import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import {
  AUTH_COOKIE,
  createSessionToken,
  sessionCookieProps,
  verifyCredentials,
  SESSION_TTL_SECONDS,
} from "@/lib/auth"
import { env, hasLiveCredentials } from "@/lib/env"
import { badRequest, serverError } from "@/lib/api"

interface LoginBody {
  username?: unknown
  password?: unknown
}

/**
 * POST /api/admin/auth/login
 * Verifies ADMIN_USERNAME + ADMIN_PASSWORD_HASH and sets the HttpOnly JWT
 * cookie. Returns 200 {data:{username}} or 401 on invalid/absent credentials.
 */
export async function POST(request: Request) {
  if (!hasLiveCredentials()) {
    return serverError(
      "Admin credentials are not configured yet — add ADMIN_USERNAME, ADMIN_PASSWORD_HASH and AUTH_SECRET to .env.local"
    )
  }

  let body: LoginBody
  try {
    body = (await request.json()) as LoginBody
  } catch {
    return badRequest("Invalid JSON body")
  }

  const username =
    typeof body.username === "string" ? body.username.trim() : ""
  const password = typeof body.password === "string" ? body.password : ""

  if (!username || !password) {
    return badRequest("Username and password are required")
  }

  // Verify against env; do not reveal whether the username or password was wrong.
  const valid = verifyCredentials(username, password)
  if (!valid) {
    return NextResponse.json(
      { error: "Invalid username or password" },
      { status: 401 }
    )
  }

  const token = await createSessionToken(env.adminUsername)
  const store = await cookies()
  store.set(AUTH_COOKIE, token, sessionCookieProps(SESSION_TTL_SECONDS))

  return NextResponse.json({ data: { username: env.adminUsername } })
}
