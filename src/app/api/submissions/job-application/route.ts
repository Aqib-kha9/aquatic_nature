import {
  badRequest,
  created,
  serverError,
  withErrorHandling,
} from "@/lib/api"
import { hasLiveCredentials } from "@/lib/env"
import { cleanField, insertSubmission, validateEmail } from "@/lib/submissions"
import { uploadFormFile, upsertMediaLibraryDoc } from "@/lib/media"

const MAX_RESUME_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_RESUME_EXT = new Set([".pdf", ".doc", ".docx"])

/** Careers modal job-application form (multipart) -> submissions
 *  { kind: "job-application" } with the resume uploaded to Cloudinary. */
export async function POST(request: Request) {
  if (!hasLiveCredentials()) {
    return serverError(
      "Submissions are disabled — live credentials are not configured."
    )
  }
  return withErrorHandling(async () => {
    let formData: FormData
    try {
      formData = await request.formData()
    } catch {
      return badRequest("Expected multipart form data")
    }

    const asString = (key: string) => cleanField(formData.get(key))

    const name = asString("name")
    const email = asString("email")
    const phone = asString("phone")
    const jobId = asString("jobId")
    const jobTitle = asString("jobTitle")
    const coverLetter = asString("coverLetter")

    if (!name) return badRequest("Name is required")
    const emailError = validateEmail(email)
    if (emailError) return badRequest(emailError)
    if (!jobId) return badRequest("Job reference is required")

    const resume = formData.get("resume")
    if (!(resume instanceof File) || resume.size === 0) {
      return badRequest("Resume file is required")
    }
    const ext = resume.name.slice(resume.name.lastIndexOf(".")).toLowerCase()
    if (!ALLOWED_RESUME_EXT.has(ext)) {
      return badRequest("Resume must be a PDF, DOC or DOCX file")
    }
    if (resume.size > MAX_RESUME_BYTES) {
      return badRequest("Resume must be under 10 MB")
    }

    // Upload resume to Cloudinary under a resumes folder.
    const asset = await uploadFormFile(resume, `resumes/${jobId}`)
    await upsertMediaLibraryDoc(asset, {
      folder: `resumes/${jobId}`,
      path: `/resumes/${jobId}/${resume.name}`,
      fileName: resume.name,
      usedBy: `job:${jobId}`,
      tags: ["resumes", `job:${jobId}`],
    })

    const { id } = await insertSubmission({
      kind: "job-application",
      name,
      email,
      phone,
      jobId,
      jobTitle: jobTitle || undefined,
      coverLetter: coverLetter || undefined,
      resumeUrl: asset.secureUrl,
      resumePublicId: asset.publicId,
      resumeName: resume.name,
    })

    return created({ id, resume: { publicId: asset.publicId, url: asset.secureUrl } })
  })()
}
