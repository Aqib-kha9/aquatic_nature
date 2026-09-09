/**
 * Admin authentication helpers.
 *
 * Session flow:
 *   - POST /api/admin/auth/login verifies scrypt(password) against
 *     ADMIN_PASSWORD_HASH and returns an HttpOnly JWT cookie.
 *   - Every /api/admin/* route verifies the cookie via requireAdmin()
 *   - src/proxy.ts guards /admin pages (and lets the API self-check).
 *
 * Uses `jose` (edge-compatible) with HS256.
 */

import { cookies } from "next/headers"
import { SignJWT, jwtVerify } from "jose"
import { env } from "@/lib/env"
import { scryptSync, timingSafeEqual, randomBytes } from "crypto"

export const AUTH_COOKIE = "aquatic_admin_session"
export const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours

export interface AdminSession {
  username: string
  /** epoch seconds */
  iat: number
  exp: number
}

function secretKey(): Uint8Array {
  return new TextEncoder().encode(env.authSecret)
}

/** Constant-time scrypt comparison used by login. */
export function verifyPassword(password: string, expectedHash: string): boolean {
  try {
    const salt = "aquatic-admin-salt"
    const actual = scryptSync(password, salt, 64)
    const expected = Buffer.from(expectedHash, "hex")
    if (expected.length !== actual.length) return false
    return timingSafeEqual(actual, expected)
  } catch {
    return false
  }
}

export function hashPassword(password: string): string {
  const salt = "aquatic-admin-salt"
  return scryptSync(password, salt, 64).toString("hex")
}

/** Creates a signed JWT for the admin session. */
export async function createSessionToken(username: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  return new SignJWT({ username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(now)
    .setExpirationTime(now + SESSION_TTL_SECONDS)
    .sign(secretKey())
}

/** Verifies a token string; returns the session or null. */
export async function verifySessionToken(
  token: string | undefined | null
): Promise<AdminSession | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      algorithms: ["HS256"],
    })
    if (typeof payload.username !== "string") return null
    return {
      username: payload.username,
      iat: payload.iat ?? 0,
      exp: payload.exp ?? 0,
    }
  } catch {
    return null
  }
}

/** Reads the session from the incoming request cookies (proxy + API guard). */
export async function getSessionFromRequestCookie(
  token?: string | null
): Promise<AdminSession | null> {
  return verifySessionToken(token)
}

/**
 * Server-side guard used inside admin API route handlers. Reads the session
 * cookie via next/headers. Throws {status:401} when unauthenticated.
 */
export async function requireAdmin(): Promise<AdminSession> {
  const store = await cookies()
  const token = store.get(AUTH_COOKIE)?.value
  const session = await verifySessionToken(token)
  if (!session) {
    const error = new Error("Unauthorized") as Error & { status?: number }
    error.status = 401
    throw error
  }
  return session
}

/**
 * Verifies a username + password against the env-configured admin account.
 * Username is compared constant-time too; callers must guard with
 * hasLiveCredentials()/process.env checks before invoking (env getters throw
 * when a variable is missing).
 */
export function verifyCredentials(username: string, password: string): boolean {
  const expectedUsername = Buffer.from(env.adminUsername)
  const actualUsername = Buffer.from(username)
  if (
    expectedUsername.length !== actualUsername.length ||
    !timingSafeEqual(expectedUsername, actualUsername)
  ) {
    return false
  }
  return verifyPassword(password, env.adminPasswordHash)
}

/** Cookie attributes shared by login (set) and logout (clear). */
export function sessionCookieProps(maxAgeSeconds: number) {
  const isProduction = process.env.NODE_ENV === "production"
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  }
}

/** Nonce/CSRF-friendly helpers are out of scope for the initial release;
 *  sessions are HttpOnly + SameSite=Lax which blocks most CSRF from other
 *  origins. */
export function randomSecret(bytes = 32): string {
  return randomBytes(bytes).toString("hex")
}
