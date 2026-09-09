/**
 * Shared server-side media helpers (plan §5.4).
 *
 * Mirrors the logic in scripts/media-import.mjs so the media admin API
 * (upload/delete) and the job-application resume upload produce identical
 * public_ids, folders and mediaLibrary docs as the bulk import script.
 */

import { cloudinary, CLOUDINARY_ROOT, cloudinaryUrl } from "@/lib/cloudinary"
import { COLLECTIONS } from "@/lib/constants"
import { getDb } from "@/lib/mongodb"

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"])
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v"])
const RAW_EXTS = new Set([".pdf", ".ico"])

/** Lower-case, strip to [a-z0-9._-], collapse — for Cloudinary segments. */
export function sanitizeSegment(seg: string): string {
  return seg
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_")
}

/** image | video | raw by file extension. */
export function resourceTypeFor(fileName: string): "image" | "video" | "raw" {
  const ext = fileName.toLowerCase().slice(fileName.lastIndexOf("."))
  if (IMAGE_EXTS.has(ext)) return "image"
  if (VIDEO_EXTS.has(ext)) return "video"
  return "raw"
}

export interface UploadedAsset {
  publicId: string
  url: string
  secureUrl: string
  format: string
  resourceType: string
  width: number | null
  height: number | null
  bytes: number
}

/**
 * Uploads a Buffer to Cloudinary under CLOUDINARY_ROOT/<folder> and returns the
 * asset metadata. `overwrite: true` keeps re-uploads idempotent (same as the
 * bulk import script).
 */
export async function uploadBufferToCloudinary(
  buffer: Buffer,
  options: {
    folder: string
    fileName: string
    /** Override the sanitized base name (defaults to file name without ext). */
    baseName?: string
  }
): Promise<UploadedAsset> {
  const { folder, fileName } = options
  const ext = fileName.slice(fileName.lastIndexOf(".")).toLowerCase()
  const cleanBase = sanitizeSegment(
    options.baseName ?? fileName.slice(0, fileName.lastIndexOf("."))
  )
  const folderPath = sanitizeSegment(folder)
    .replace(/^_+|_+$/g, "")
    .replace(/^\/+|\/+$/g, "")
  const publicId = [CLOUDINARY_ROOT, folderPath, cleanBase]
    .filter(Boolean)
    .join("/")

  // upload_stream is callback-based; wrap with a Promise.
  const asset = await new Promise<UploadedAsset>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        resource_type: resourceTypeFor(fileName),
        overwrite: true,
      },
      (error, res) => {
        if (error || !res) return reject(error ?? new Error("Upload failed"))
        resolve({
          publicId: res.public_id,
          url: res.url,
          secureUrl: res.secure_url,
          format: res.format ?? ext.slice(1),
          resourceType: res.resource_type ?? resourceTypeFor(fileName),
          width: res.width ?? null,
          height: res.height ?? null,
          bytes: res.bytes ?? buffer.length,
        })
      }
    )
    stream.end(buffer)
  })
  return asset
}

/** Uploads a file from multipart FormData to Cloudinary. */
export async function uploadFormFile(
  file: File,
  folder: string
): Promise<UploadedAsset> {
  const buffer = Buffer.from(await file.arrayBuffer())
  return uploadBufferToCloudinary(buffer, {
    folder,
    fileName: file.name,
  })
}

/** Upserts a mediaLibrary doc (same shape as scripts/media-import.mjs). */
export async function upsertMediaLibraryDoc(
  asset: UploadedAsset,
  extra: {
    folder: string
    path: string
    fileName: string
    md5?: string
    tags?: string[]
    usedBy?: string | null
  }
): Promise<void> {
  const db = await getDb()
  const now = new Date()
  await db.collection(COLLECTIONS.mediaLibrary).updateOne(
    { publicId: asset.publicId },
    {
      $set: {
        publicId: asset.publicId,
        folder: extra.folder,
        path: extra.path,
        fileName: extra.fileName,
        resourceType: asset.resourceType,
        format: asset.format,
        bytes: asset.bytes,
        md5: extra.md5 ?? null,
        tags: extra.tags ?? [extra.folder],
        usedBy: extra.usedBy ?? null,
        url: asset.url,
        secureUrl: asset.secureUrl,
        width: asset.width,
        height: asset.height,
        updatedAt: now,
      },
      $setOnInsert: { createdAt: now },
    },
    { upsert: true }
  )
}

/** Deletes an asset from Cloudinary and its mediaLibrary doc. */
export async function deleteAsset(
  publicId: string
): Promise<{ destroyed: boolean }> {
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  })
  const db = await getDb()
  await db.collection(COLLECTIONS.mediaLibrary).deleteOne({ publicId })
  return { destroyed: result.result === "ok" }
}

export { cloudinaryUrl }
