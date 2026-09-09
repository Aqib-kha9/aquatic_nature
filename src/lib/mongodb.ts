/**
 * MongoDB connection helper.
 *
 * Uses the official `mongodb` driver against MongoDB Atlas. In development the
 * module-level client is cached across hot reloads (globalThis trick); in
 * production each serverless invocation gets a fresh client from the pool.
 *
 * NOTE: `mongodb` is in Next.js's automatic serverExternalPackages list, so it
 * is loaded with native `require` and never bundled into the server bundle.
 */

import { MongoClient } from "mongodb"
import { env } from "@/lib/env"

const uri = env.mongodbUri
const dbName = env.mongodbDb

declare global {
  // eslint-disable-next-line no-var
  var __aquaticMongoClient: MongoClient | undefined
}

function createClient(): MongoClient {
  const client = new MongoClient(uri, {
    // Atlas free tier caps at 500 concurrent connections; keep the pool small.
    maxPoolSize: 10,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 5000,
  })
  return client
}

/** Returns a cached (dev) or fresh (prod) MongoClient. */
export function getMongoClient(): MongoClient {
  if (process.env.NODE_ENV === "production") {
    return createClient()
  }
  if (!globalThis.__aquaticMongoClient) {
    globalThis.__aquaticMongoClient = createClient()
  }
  return globalThis.__aquaticMongoClient
}

/** Convenience accessor returning the typed database handle. */
export async function getDb() {
  const client = getMongoClient()
  await client.connect()
  return client.db(dbName)
}

/**
 * Ensures the client can actually reach Atlas. Throws with a readable message
 * when MONGODB_URI is unreachable/misconfigured so callers can surface it
 * instead of timing out silently.
 */
export async function pingDb(): Promise<{ ok: boolean; latencyMs: number }> {
  const started = Date.now()
  const client = getMongoClient()
  await client.connect()
  await client.db(dbName).command({ ping: 1 })
  return { ok: true, latencyMs: Date.now() - started }
}

/** Closes the underlying client (used by scripts/tests; harmless in prod). */
export async function closeDb(): Promise<void> {
  const client = getMongoClient()
  await client.close()
  globalThis.__aquaticMongoClient = undefined
}
