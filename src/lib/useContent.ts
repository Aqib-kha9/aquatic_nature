"use client"

/**
 * Client data hook for the public content API (plan §5.6 + §8).
 *
 * Keeps the exact component swap promised by the plan:
 *   const [stats] = useCollection("stats", "home")            // placement shorthand
 *   const [heroSlides] = useContent<HeroSlide>("heroSlides")  // typed reads
 *
 * Renders `fallback` (the current inline array) until the first fetch lands,
 * and keeps whatever data is loaded when a request fails — the UI never
 * blanks out. Because fallback data mirrors the seeded DB rows 1:1, SSR and
 * the first client paint are pixel-identical to today's static rendering.
 */
import { useCallback, useEffect, useState } from "react"

export interface ContentQuery {
  placement?: string
  category?: string
  brand?: string
  kind?: string
  page?: string
  section?: string
  type?: string
  slug?: string
  visibleOn?: string
  featuredHome?: boolean
}

/** A bare string is treated as a placement filter ("home", "about", ...). */
export type QueryInput = string | ContentQuery | undefined

function toQueryString(query: QueryInput): string {
  const q: ContentQuery =
    typeof query === "string" ? { placement: query } : query ?? {}
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(q)) {
    if (value !== undefined && value !== null && String(value) !== "") {
      params.set(key, String(value))
    }
  }
  const qs = params.toString()
  return qs ? `?${qs}` : ""
}

export type UseContentResult<T> = readonly [
  docs: T[],
  loading: boolean,
  error: string | null,
  refetch: () => void
]

export function useCollection<T = Record<string, unknown>>(
  collection: string,
  query?: QueryInput,
  fallback: T[] = []
): UseContentResult<T> {
  const search = toQueryString(query)
  const url = `/api/content/${collection}${search}`
  const [data, setData] = useState<T[]>(fallback)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          let message = `Request failed (${res.status})`
          try {
            const body = (await res.json()) as { error?: string }
            if (body?.error) message = body.error
          } catch {
            // non-JSON error body — keep the generic message
          }
          throw new Error(message)
        }
        return res.json() as Promise<{ data?: T[] }>
      })
      .then((body) => {
        if (controller.signal.aborted) return
        setData(Array.isArray(body?.data) ? body.data : ([] as T[]))
        setLoading(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : "Unknown error")
        setLoading(false)
      })
    return () => controller.abort()
  }, [url, tick])

  const refetch = useCallback(() => setTick((t) => t + 1), [])

  return [data, loading, error, refetch]
}

/** Alias of useCollection — same shape, "content"-flavoured name. */
export function useContent<T = Record<string, unknown>>(
  collection: string,
  query?: QueryInput,
  fallback: T[] = []
): UseContentResult<T> {
  return useCollection<T>(collection, query, fallback)
}
