import {
  badRequest,
  created,
  serverError,
  withErrorHandling,
} from "@/lib/api"
import { hasLiveCredentials } from "@/lib/env"
import { requireAdmin } from "@/lib/auth"
import { uploadFormFile, upsertMediaLibraryDoc } from "@/lib/media"
import { revalidateTag } from "next/cache"

const MAX_FILE_BYTES = 50 * 1024 * 1024 // 50 MB

/** Admin media upload (multipart: file + optional folder) -> Cloudinary +
 *  mediaLibrary doc. Guarded by admin auth (proxy alone is not enough). */
export async function POST(request: Request) {
  if (!hasLiveCredentials()) {
    return serverError("Media upload requires live credentials.")
  }
  return withErrorHandling(async () => {
    await requireAdmin()

    let formData: FormData
    try {
      formData = await request.formData()
    } catch {
      return badRequest("Expected multipart form data")
    }

    const file = formData.get("file")
    if (!(file instanceof File) || file.size === 0) {
      return badRequest("No file provided")
    }
    if (file.size > MAX_FILE_BYTES) {
      return badRequest("File must be under 50 MB")
    }
    const rawFolder = String(formData.get("folder") ?? "").trim()
    const folder = rawFolder.replace(/^\/+|\/+$/g, "") || "uploads"

    const asset = await uploadFormFile(file, folder)
    await upsertMediaLibraryDoc(asset, {
      folder,
      path: `/${folder}/${file.name}`,
      fileName: file.name,
    })

    revalidateTag("mediaLibrary", "max")
    return created({
      publicId: asset.publicId,
      url: asset.secureUrl,
      secureUrl: asset.secureUrl,
      format: asset.format,
      resourceType: asset.resourceType,
      width: asset.width,
      height: asset.height,
      bytes: asset.bytes,
    })
  })()
}
