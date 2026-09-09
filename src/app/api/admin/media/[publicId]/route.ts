import {
  badRequest,
  notFound,
  ok,
  serverError,
  withErrorHandling,
} from "@/lib/api"
import { hasLiveCredentials } from "@/lib/env"
import { requireAdmin } from "@/lib/auth"
import { deleteAsset } from "@/lib/media"
import { revalidateTag } from "next/cache"

/** Admin media delete: /api/admin/media/[publicId] destroys the Cloudinary
 *  asset and removes the mediaLibrary doc. */
export async function DELETE(
  _request: Request,
  ctx: { params: Promise<{ publicId: string }> }
) {
  if (!hasLiveCredentials()) {
    return serverError("Media API requires live credentials.")
  }
  return withErrorHandling(async () => {
    await requireAdmin()
    const { publicId } = await ctx.params
    if (!publicId) return badRequest("publicId is required")

    const { destroyed } = await deleteAsset(decodeURIComponent(publicId))
    if (!destroyed) return notFound("Media asset not found")

    revalidateTag("mediaLibrary", "max")
    return ok({ deleted: true, publicId })
  })()
}
