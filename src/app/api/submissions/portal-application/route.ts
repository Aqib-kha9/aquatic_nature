import {
  badRequest,
  created,
  serverError,
  withErrorHandling,
} from "@/lib/api"
import { hasLiveCredentials } from "@/lib/env"
import {
  cleanField,
  insertSubmission,
  validateEmail,
} from "@/lib/submissions"

/** Admissions portal form -> submissions { kind: "portal-application" }. */
export async function POST(request: Request) {
  if (!hasLiveCredentials()) {
    return serverError(
      "Submissions are disabled — live credentials are not configured."
    )
  }
  return withErrorHandling(async () => {
    let body: Record<string, unknown>
    try {
      body = await request.json()
    } catch {
      return badRequest("Invalid JSON body")
    }

    const name = cleanField(body.name)
    const email = cleanField(body.email)
    const phone = cleanField(body.phone)
    const opportunityType = cleanField(body.opportunityType)
    const background = cleanField(body.background)

    if (!name) return badRequest("Name is required")
    const emailError = validateEmail(email)
    if (emailError) return badRequest(emailError)

    const { id } = await insertSubmission({
      kind: "portal-application",
      name,
      email,
      phone,
      subject: opportunityType || undefined,
      detail: background || undefined,
    })

    return created({ id })
  })()
}
