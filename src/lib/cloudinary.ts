/**
 * Cloudinary helper.
 *
 * The Cloudinary Node SDK keeps a process-wide config singleton; this module
 * initialises it once from typed env and re-exports a small, site-specific
 * surface used by the media/upload APIs and the media-library import script.
 */

import { v2 as cloudinary } from "cloudinary"
import { env } from "@/lib/env"

// Idempotent — re-running config() in dev hot-reloads is safe.
cloudinary.config({
  cloud_name: env.cloudinaryCloudName,
  api_key: env.cloudinaryApiKey,
  api_secret: env.cloudinaryApiSecret,
  secure: true,
})

export { cloudinary }

/** Root folder where all AQUATIC Nature media is stored on Cloudinary. */
export const CLOUDINARY_ROOT = env.cloudinaryRootFolder.replace(/^\/+|\/+$/g, "")

/** Builds the full public URL for a public_id (with default fetch format). */
export function cloudinaryUrl(publicId: string): string {
  const base = `https://res.cloudinary.com/${env.cloudinaryCloudName}/image/upload/`
  // auto=format keeps existing appearance identical across browsers.
  return `${base}q_auto,f_auto/${publicId}`
}

/** Maps a local public/ path to a Cloudinary folder that mirrors it. */
export function folderFromPublicPath(relativePath: string): string {
  const cleaned = relativePath.replace(/^public[\\/]+/i, "")
  const parts = cleaned.split(/[\\/]/)
  // Directory of the file, if any.
  const dir = parts.length > 1 ? parts.slice(0, -1).join("/") : ""
  // Slugify each segment so folder names with spaces/en-dashes stay valid.
  const slugged = dir
    .split("/")
    .map((segment) =>
      segment
        .normalize("NFKD")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .toLowerCase()
    )
    .filter(Boolean)
    .join("/")
  return slugged ? `${CLOUDINARY_ROOT}/${slugged}` : CLOUDINARY_ROOT
}

/** Converts a public/ relative file path into a Cloudinary public_id. */
export function publicIdFromPublicPath(relativePath: string): string {
  const cleaned = relativePath.replace(/^public[\\/]+/i, "")
  const parts = cleaned.split(/[\\/]/)
  const folder = folderFromPublicPath(relativePath)
  const file = (parts[parts.length - 1] || "")
    .normalize("NFKD")
    .replace(/[^\w\s.-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()
    // Drop the extension — Cloudinary resolves format via the URL.
    .replace(/\.[a-z0-9]+$/i, "")
  return folder ? `${folder}/${file}` : file
}
