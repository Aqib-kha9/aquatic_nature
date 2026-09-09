/**
 * Shared helpers for the public submission APIs (plan §5.5).
 *
 * All public forms (contact enquiry/project, careers job application,
 * admissions portal application) post into the single `submissions`
 * collection discriminated by `kind`:
 *
 *   - "enquiry"            -> contact page EnquiryForm
 *   - "project"            -> contact page ProjectForm
 *   - "job-application"    -> careers modal (multipart; resume -> Cloudinary)
 *   - "portal-application" -> admissions form
 *
 * Kept separate from the admin CRUD factory so the public POST endpoints stay
 * minimal, rate-limit friendly and independent of the admin auth stack.
 */

import { COLLECTIONS } from "@/lib/constants"
import { getDb } from "@/lib/mongodb"
import { idToString } from "@/lib/api"

export type SubmissionKind =
  | "enquiry"
  | "project"
  | "job-application"
  | "portal-application"

/** Whichever collection-name the plan's older docs call these, the stored
 *  discriminator is one of the above. */
export const SUBMISSION_KINDS: readonly SubmissionKind[] = [
  "enquiry",
  "project",
  "job-application",
  "portal-application",
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Trims and collapses whitespace; returns "" for missing/blank values. */
export function cleanField(value: unknown): string {
  if (typeof value !== "string") return ""
  return value.trim().replace(/\s+/g, " ")
}

/** Returns null when valid, otherwise a human-readable error message. */
export function validateEmail(email: string): string | null {
  if (!email) return "Email is required"
  if (!EMAIL_RE.test(email)) return "Please enter a valid email address"
  return null
}

/** Common shape for a submission row (superset across all four kinds). */
export interface SubmissionDoc {
  kind: SubmissionKind
  name: string
  email: string
  phone: string
  /** enquiry: subject; project: projectType; portal: opportunityType. */
  subject?: string
  /** enquiry: city; project: cityState; portal: background. */
  detail?: string
  message?: string
  /** job-application extra fields. */
  jobId?: string
  jobTitle?: string
  resumeUrl?: string
  resumePublicId?: string
  resumeName?: string
  coverLetter?: string
  /** Portal/admin status ("new" | "reviewed" | "contacted" | "closed"). */
  status: string
  submittedAt: Date
  /** Optional browser metadata captured by the form client. */
  source?: string
}

/**
 * Inserts one submission row. Returns `{ id }` or throws; the route handler
 * converts thrown errors into a 500 via withErrorHandling.
 */
export async function insertSubmission(
  doc: Omit<SubmissionDoc, "status" | "submittedAt">
): Promise<{ id: string }> {
  const db = await getDb()
  const now = new Date()
  const result = await db.collection(COLLECTIONS.submissions).insertOne({
    ...doc,
    status: "new",
    submittedAt: now,
    createdAt: now,
    updatedAt: now,
  })
  return { id: idToString(result.insertedId) ?? "" }
}

/** Strips a leading "data:<mime>;base64," prefix if a caller ever sends one. */
export function cleanBase64(dataUrl: string): string {
  const comma = dataUrl.indexOf(",")
  return comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl
}
