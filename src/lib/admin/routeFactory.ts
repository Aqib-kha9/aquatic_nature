/**
 * Generic admin CRUD route factory.
 *
 * A single dynamic route pair backs every collection:
 *   GET  /api/admin/[collection]           -> list (optionally ?key=&value=)
 *   POST /api/admin/[collection]           -> create one doc
 *   PUT  /api/admin/[collection]/[id]      -> partial/upsert one doc
 *   DELETE /api/admin/[collection]/[id]    -> delete one doc
 *
 * Every handler starts with requireAdmin(); auth is ALSO enforced at the
 * network boundary by src/proxy.ts for /admin pages — per the Next 16 proxy
 * docs, Server Functions and route handlers must verify auth themselves and
 * never rely on proxy coverage alone.
 *
 * Caching: every write calls revalidateTag(collection, "max") — the public
 * read API tags each collection with cacheTag(collection) + cacheLife("max"),
 * so edits surface on the next visit using stale-while-revalidate semantics
 * (see plan §5 and node_modules/next docs for revalidateTag/cacheTag).
 */

import { ObjectId } from "mongodb"
import { revalidateTag } from "next/cache"
import type { NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import { COLLECTIONS, type CollectionName } from "@/lib/constants"
import { requireAdmin } from "@/lib/auth"
import { created, notFound, ok } from "@/lib/api"

export interface CollectionConfig {
  /** Mongo collection name this handler is bound to. */
  collection: CollectionName
  /** Fields to strip from responses (e.g. hidden internal flags). */
  hiddenFields?: string[]
  /** Default sort for list queries. */
  defaultSort?: Record<string, 1 | -1>
}

export function isKnownCollection(name: string): name is CollectionName {
  return Object.values(COLLECTIONS).includes(name as CollectionName)
}

function assertAdmin() {
  // Throws {status:401} when not authenticated — caught by withErrorHandling.
  return requireAdmin()
}

function assertValidCollection(name: string): CollectionName {
  if (!isKnownCollection(name)) {
    const err = new Error("Unknown collection") as Error & { status: number }
    err.status = 404
    throw err
  }
  return name
}

function assertValidId(id: string): ObjectId {
  if (!ObjectId.isValid(id)) {
    const err = new Error("Invalid id") as Error & { status: number }
    err.status = 400
    throw err
  }
  return new ObjectId(id)
}

function serializeDoc(doc: Record<string, unknown>, hiddenFields: string[]) {
  const out: Record<string, unknown> = { ...doc }
  const idValue = doc._id as { toHexString?: () => string } | undefined
  if (idValue?.toHexString) {
    out.id = idValue.toHexString()
    delete out._id
  }
  for (const field of hiddenFields) delete out[field]
  return out
}

async function parseBody(request: NextRequest): Promise<Record<string, unknown>> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    const err = new Error("Invalid JSON body") as Error & { status: number }
    err.status = 400
    throw err
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    const err = new Error("Body must be a JSON object") as Error & {
      status: number
    }
    err.status = 400
    throw err
  }
  return body as Record<string, unknown>
}

/**
 * Builds the four route-handler functions for one collection.
 * Each returned fn matches the Next 16 handler signature: handlers receive a
 * second `ctx` (RouteContext) whose `params` is awaited inside the handler.
 */
export function createCollectionRoutes(config: CollectionConfig) {
  const { collection, hiddenFields = [], defaultSort = { _id: -1 } } = config

  return {
    async list(): Promise<NextResponse> {
      await assertAdmin()
      const db = await getDb()
      const docs = await db
        .collection(collection)
        .find({})
        .sort(defaultSort)
        .limit(1000)
        .toArray()
      return ok(docs.map((d) => serializeDoc(d as never, hiddenFields)))
    },

    async create(request: NextRequest): Promise<NextResponse> {
      await assertAdmin()
      const body = await parseBody(request)
      delete body._id
      const db = await getDb()
      const res = await db.collection(collection).insertOne({
        ...body,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      revalidateTag(collection, "max")
      return created({ id: res.insertedId.toString() })
    },

    async update(
      request: NextRequest,
      id: string | undefined
    ): Promise<NextResponse> {
      await assertAdmin()
      const objectId = assertValidId(id ?? "")
      const body = await parseBody(request)
      delete body._id
      const db = await getDb()
      const res = await db
        .collection(collection)
        .updateOne(
          { _id: objectId },
          { $set: { ...body, updatedAt: new Date() } }
        )
      if (res.matchedCount === 0) return notFound("Document not found")
      revalidateTag(collection, "max")
      return ok({ id })
    },

    async remove(id: string | undefined): Promise<NextResponse> {
      await assertAdmin()
      const objectId = assertValidId(id ?? "")
      const db = await getDb()
      const res = await db
        .collection(collection)
        .deleteOne({ _id: objectId })
      if (res.deletedCount === 0) return notFound("Document not found")
      revalidateTag(collection, "max")
      return ok({ deleted: true })
    },
  }
}

/** Convenience for a dynamic [collection] route — validates then delegates. */
export function forCollectionParam(name: string) {
  const validated = assertValidCollection(name)
  return createCollectionRoutes({ collection: validated })
}
