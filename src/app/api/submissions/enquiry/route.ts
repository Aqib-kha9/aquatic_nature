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

/** Contact page enquiry form -> submissions { kind: "enquiry" }. */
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
    const subject = cleanField(body.subject)
    const city = cleanField(body.city)
    const message = cleanField(body.message)

    // The contact page posts both its "Enquiry" and "Project Proposal" forms
    // here — the discriminator is passed by the client (plan §4.21: enquiries
    // have kind "enquiry" | "project").
    const kind = body.kind === "project" ? "project" : "enquiry"

    if (!name) return badRequest("Name is required")
    const emailError = validateEmail(email)
    if (emailError) return badRequest(emailError)

    const { id } = await insertSubmission({
      kind,
      name,
      email,
      phone,
      subject: subject || undefined,
      detail: city || undefined,
      message: message || undefined,
    })

    return created({ id })
  })()
}
