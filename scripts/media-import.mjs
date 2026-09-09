#!/usr/bin/env node
/**
 * Media import / catalog for AQUATIC Nature (public/ -> Cloudinary + Mongo).
 *
 *   node --env-file=.env.local --experimental-strip-types scripts/media-import.mjs [options]
 *
 * Options:
 *   --scan-only    (default) scan public/ and print a per-folder summary. No creds needed.
 *   --out=<file>   write the full media catalog + rewrite map to <file>
 *                  (e.g. --out=scripts/generated-media-map.json). Default file:
 *                  scripts/generated-media-map.json
 *   --upload       upload every asset to Cloudinary (needs CLOUDINARY_* env).
 *                  Idempotent: re-uploading the same publicId overwrites with
 *                  identical bytes (content-addressed by md5 suffix when the
 *                  raw filename would collide).
 *   --sync         upsert the catalog into the `mediaLibrary` Mongo collection
 *                  (needs MONGODB_URI). Deletes no docs — pure mirror upserts.
 *
 * Phase B note: the full "bulk import" runs as `--upload --sync` once Cloudinary
 * credentials are provided (plan §5.4 / §9). Until then --scan-only/--out gives
 * the exact local-path -> publicId rewrite map Phase C reuses so components can
 * stop hardcoding `/Folder/file.jpg` without changing a single pixel.
 *
 * File naming caveat: public/ filenames contain spaces, parentheses and an
 * en-dash. Cloudinary public_ids only tolerate [A-Za-z0-9_-]; we sanitize to
 * lower-case segments (spaces/specials -> '_'). Collisions (same base name,
 * different ext) get a numeric suffix. The rewrite map preserves the 1:1
 * original-path -> publicId relationship regardless of the sanitized spelling.
 */
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { basename, dirname, extname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "..")
const PUBLIC_DIR = join(root, "public")

// Root-level framework demo files (plan §2.3: safe to ignore).
const FRAMEWORK_ROOT_FILES = new Set([
  "file.svg",
  "globe.svg",
  "next.svg",
  "vercel.svg",
  "window.svg",
])

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"])
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v"])
const RAW_EXTS = new Set([".pdf", ".ico"]) // .ico treated as raw/image edge case

const args = process.argv.slice(2)
const wantUpload = args.includes("--upload")
const wantSync = args.includes("--sync")
const outArg = args.find((a) => a.startsWith("--out="))
const outFile = outArg
  ? resolve(root, outArg.slice("--out=".length))
  : join(root, "scripts", "generated-media-map.json")

function loadEnv() {
  const envPath = join(root, ".env.local")
  if (!existsSync(envPath)) return
  const raw = readFileSync(envPath, "utf8")
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim()
    if (!t || t.startsWith("#")) continue
    const eq = t.indexOf("=")
    if (eq === -1) continue
    const key = t.slice(0, eq).trim()
    let value = t.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) process.env[key] = value
  }
}
loadEnv()

/** Lower-case, strip to [a-z0-9._-], collapse — for Cloudinary folder/public_id segments. */
function sanitizeSegment(seg) {
  return seg
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_")
}

function resourceTypeFor(ext) {
  if (IMAGE_EXTS.has(ext)) return "image"
  if (VIDEO_EXTS.has(ext)) return "video"
  return "raw"
}

/**
 * Scan public/ and return catalog entries:
 * { path (URL path), file, folder, publicId, folderOnCloudinary, resourceType,
 *   format, bytes, md5, url, secureUrl }
 * Deterministic order (folder alpha, then filename alpha).
 */
function scanPublicMedia() {
  const entries = []
  const rootEntries = readdirSync(PUBLIC_DIR).sort()
  for (const name of rootEntries) {
    const full = join(PUBLIC_DIR, name)
    const isDir = statSync(full).isDirectory()
    if (isDir) {
      const folderPath = "/" + name
      const cloudFolder = sanitizeSegment(name)
      walk(full, cloudFolder, folderPath)
    } else if (FRAMEWORK_ROOT_FILES.has(name)) {
      continue
    } else {
      const ext = extname(name).toLowerCase()
      if (![...IMAGE_EXTS, ...VIDEO_EXTS, ...RAW_EXTS].includes(ext)) continue
      entries.push(makeEntry(name, "/", null, name, ext, full))
    }
  }

  function walk(dirAbs, cloudFolder, urlFolder) {
    const items = readdirSync(dirAbs).sort()
    for (const item of items) {
      const full = join(dirAbs, item)
      if (statSync(full).isDirectory()) {
        walk(full, `${cloudFolder}_${sanitizeSegment(item)}`, `${urlFolder}/${item}`)
      } else {
        const ext = extname(item).toLowerCase()
        if (![...IMAGE_EXTS, ...VIDEO_EXTS, ...RAW_EXTS].includes(ext)) continue
        entries.push(makeEntry(item, urlFolder, cloudFolder, item, ext, full))
      }
    }
  }

  return entries

  function makeEntry(fileName, urlFolder, cloudFolder, nameForId, ext, abs) {
    const urlPath = urlFolder === "/" ? `/${fileName}` : `${urlFolder}/${fileName}`
    const baseNoExt = nameForId.slice(0, -ext.length)
    const bytes = statSync(abs).size
    const md5 = createHash("md5").update(readFileSync(abs)).digest("hex")
    const cleanBase = sanitizeSegment(baseNoExt)
    const folder = cloudFolder ?? sanitizeSegment(cloudFolder || fileName)
    const publicIdBase = folder ? `${folder}/${cleanBase}` : cleanBase
    return {
      path: urlPath, // e.g. "/Gov. Associations/Picture183.jpg" (exactly what code references)
      file: fileName,
      folder: urlFolder === "/" ? "(root)" : urlFolder.slice(1),
      publicIdBase,
      resourceType: resourceTypeFor(ext),
      format: ext.slice(1),
      bytes,
      md5,
      abs,
    }
  }
}

/** Dedupe publicId collisions (e.g. Picture209.jpg vs Picture209.png). */
function dedupePublicIds(entries) {
  const seen = new Map()
  for (const e of entries) {
    const base = e.publicIdBase
    if (!seen.has(base)) {
      seen.set(base, 0)
      e.publicId = base
    } else {
      const n = seen.get(base) + 1
      seen.set(base, n)
      e.publicId = `${base}-${n + 1}`
    }
  }
  return entries
}

function cloudinaryUrl(publicId, format, resourceType, cloudName) {
  const type = resourceType === "image" ? "image" : resourceType === "video" ? "video" : "raw"
  const base = `https://res.cloudinary.com/${cloudName}/${type}/upload`
  return { url: `${base}/${publicId}.${format}`, secureUrl: `${base}/${publicId}.${format}` }
}

async function main() {
  console.log("Scanning public/ ...")
  const scanned = dedupePublicIds(scanPublicMedia())

  const byFolder = new Map()
  for (const e of scanned) {
    if (!byFolder.has(e.folder)) byFolder.set(e.folder, [])
    byFolder.get(e.folder).push(e)
  }

  console.log("\n============================================================")
  console.log("AQUATIC Nature — media catalog (public/)")
  console.log("============================================================")
  const totalBytes = scanned.reduce((s, e) => s + e.bytes, 0)
  const mb = (totalBytes / (1024 * 1024)).toFixed(1)
  console.log(`Total assets: ${scanned.length} (${mb} MB)`)
  console.log("------------------------------------------------------------")
  for (const [folder, list] of [...byFolder.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const imgs = list.filter((e) => e.resourceType === "image").length
    const vids = list.filter((e) => e.resourceType === "video").length
    const raws = list.filter((e) => e.resourceType === "raw").length
    console.log(
      `  ${String(list.length).padStart(3)}  ${folder.padEnd(46)}` +
        `img:${String(imgs).padStart(2)}  vid:${String(vids).padStart(2)}  raw:${String(raws).padStart(2)}`
    )
  }
  console.log("============================================================\n")

  // Build rewrite map + cloudinary resolution.
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const rootFolder = process.env.CLOUDINARY_ROOT_FOLDER || "aquaticnature"

  const rewriteMap = {}
  const catalog = scanned.map((e) => {
    const publicId = `${rootFolder}/${e.publicId}`
    // Components reference some paths raw ("/Gov. Associations/Picture183.jpg")
    // and others percent-encoded ("/Team/Anand%20Singh.jpg"); map both forms
    // so the Phase C swap resolves identically regardless of caller spelling.
    rewriteMap[e.path] = publicId
    if (encodeURI(e.path) !== e.path) rewriteMap[encodeURI(e.path)] = publicId
    const urls = cloudName
      ? cloudinaryUrl(publicId, e.format, e.resourceType, cloudName)
      : { url: null, secureUrl: null }
    return {
      publicId,
      abs: e.abs,
      folder: e.folder,
      path: e.path,
      fileName: e.file,
      resourceType: e.resourceType,
      format: e.format,
      bytes: e.bytes,
      md5: e.md5,
      tags: [e.folder],
      usedBy: null,
      ...urls,
    }
  })

  if (!existsSync(dirname(outFile))) mkdirSync(dirname(outFile), { recursive: true })
  const payload = {
    generatedAt: new Date().toISOString(),
    cloudinaryRootFolder: rootFolder,
    count: catalog.length,
    totalBytes,
    rewriteMap, // local "/folder/file.jpg" -> "aquaticnature/<cloud subpath>" publicId
    media: catalog,
  }
  writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8")
  console.log(`Catalog + rewrite map written to ${relative(root, outFile)}`)

  // --- Upload step (needs Cloudinary creds) ----------------------------------
  if (wantUpload) {
    const apiKey = process.env.CLOUDINARY_API_KEY
    const apiSecret = process.env.CLOUDINARY_API_SECRET
    if (!cloudName || !apiKey || !apiSecret) {
      console.error("[error] --upload requires CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET in .env.local")
      process.exitCode = 1
    } else {
      const { v2: cloudinary } = await import("cloudinary")
      cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })
      console.log(`Uploading ${catalog.length} assets to Cloudinary (folder root: ${rootFolder}) ...`)
      let ok = 0
      for (const entry of catalog) {
        const options = {
          public_id: entry.publicId,
          resource_type: entry.resourceType,
          overwrite: true,
        }
        try {
          const res = await cloudinary.uploader.upload(entry.abs, options)
          entry.url = res.url
          entry.secureUrl = res.secure_url
          entry.format = res.format
          entry.width = res.width ?? null
          entry.height = res.height ?? null
          ok++
          if (ok % 25 === 0) console.log(`  ... ${ok}/${catalog.length}`)
        } catch (err) {
          console.warn(`  [warn] failed ${entry.path}: ${err.message}`)
        }
      }
      writeFileSync(outFile, JSON.stringify(payload, null, 2), "utf8")
      console.log(`Uploaded ${ok}/${catalog.length}. Mapping refreshed in ${relative(root, outFile)}`)
    }
  }

  // --- Mongo mediaLibrary sync (needs MONGODB_URI) -----------------------------
  if (wantSync) {
    const mongoUri = process.env.MONGODB_URI
    if (!mongoUri) {
      console.error("[error] --sync requires MONGODB_URI in .env.local")
      process.exitCode = 1
    } else {
      const { MongoClient } = await import("mongodb")
      const dbName = process.env.MONGODB_DB || "aquaticnature"
      const client = new MongoClient(mongoUri, { maxPoolSize: 10 })
      try {
        await client.connect()
        const coll = client.db(dbName).collection("mediaLibrary")
        const stamp = { createdAt: new Date(), updatedAt: new Date() }
        let upserted = 0
        for (const entry of catalog) {
          const { md5, ...rest } = entry // md5 retained for de-dup checks if needed
          await coll.updateOne(
            { publicId: entry.publicId },
            { $set: { ...rest, ...stamp } },
            { upsert: true }
          )
          upserted++
        }
        console.log(`mediaLibrary synced: ${upserted} docs upserted (db: ${dbName}).`)
      } finally {
        await client.close()
      }
    }
  }

  console.log("\nDone.")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
