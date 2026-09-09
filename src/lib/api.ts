/**
 * Small, typed helpers for route handlers so every /api/* response uses the
 * same envelope. Public GET endpoints return `{ data }`; admin CRUD returns
 * `{ data | error }` consistently; submissions return 201 with the inserted id.
 */

import { NextResponse } from "next/server"

export function ok<T>(data: T, init?: { status?: number }) {
  return NextResponse.json(
    { data },
    { status: init?.status ?? 200 }
  )
}

export function created<T>(data: T) {
  return NextResponse.json({ data }, { status: 201 })
}

export function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 })
}

export function unauthorized(message = "Unauthorized") {
  return NextResponse.json({ error: message }, { status: 401 })
}

export function forbidden(message = "Forbidden") {
  return NextResponse.json({ error: message }, { status: 403 })
}

export function notFound(message = "Not found") {
  return NextResponse.json({ error: message }, { status: 404 })
}

export function serverError(message = "Internal server error") {
  return NextResponse.json({ error: message }, { status: 500 })
}

/**
 * Wraps a handler so thrown errors (including requireAdmin's 401) become
 * structured JSON instead of unhandled 500s. Pass {log:true} to surface the
 * real error server-side only.
 */
export function withErrorHandling(
  handler: () => Promise<NextResponse>,
  opts: { log?: boolean } = {}
) {
  return async function run(): Promise<NextResponse> {
    try {
      return await handler()
    } catch (err) {
      const status =
        typeof (err as { status?: number })?.status === "number"
          ? (err as { status: number }).status
          : 500
      if (opts.log !== false) {
        console.error("[api] handler error:", err)
      }
      const message =
        status === 500 ? "Internal server error" : (err as Error).message
      return NextResponse.json({ error: message }, { status })
    }
  }
}

/** Converts an ObjectId to a string or null (documents returned to clients). */
export function idToString(
  id: unknown
): string | null {
  if (!id) return null
  if (typeof id === "string") return id
  if (typeof (id as { toHexString?: unknown }).toHexString === "function") {
    return (id as { toHexString: () => string }).toHexString()
  }
  return String(id)
}
