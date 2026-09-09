/**
 * Central, typed access to server-only environment variables.
 *
 * Every secret used by the API/admin layers is read through here so that:
 *  - a missing/invalid variable fails fast with an actionable message,
 *  - server secrets can never leak into the client bundle (only values
 *    referenced with the `NEXT_PUBLIC_` prefix are inlined by Next.js).
 */

function required(name: string): string {
  const value = process.env[name]
  if (!value || value.trim() === "") {
    throw new Error(
      `Missing required environment variable "${name}". ` +
        `Copy .env.example to .env.local and fill it in.`
    )
  }
  return value.trim()
}

function optional(name: string, fallback: string): string {
  const value = process.env[name]
  return value && value.trim() !== "" ? value.trim() : fallback
}

export const env = {
  /** MongoDB Atlas connection string. */
  get mongodbUri(): string {
    return required("MONGODB_URI")
  },
  /** Database name (created automatically on first write). */
  get mongodbDb(): string {
    return optional("MONGODB_DB", "aquaticnature")
  },
  /** Cloudinary credentials. */
  get cloudinaryCloudName(): string {
    return required("CLOUDINARY_CLOUD_NAME")
  },
  get cloudinaryApiKey(): string {
    return required("CLOUDINARY_API_KEY")
  },
  get cloudinaryApiSecret(): string {
    return required("CLOUDINARY_API_SECRET")
  },
  /** Root folder under which all site media lives on Cloudinary. */
  get cloudinaryRootFolder(): string {
    return optional("CLOUDINARY_ROOT_FOLDER", "aquaticnature")
  },
  /** Single admin account used by the panel login. */
  get adminUsername(): string {
    return required("ADMIN_USERNAME")
  },
  /** scrypt(password, "aquatic-admin-salt") hex digest — see .env.example. */
  get adminPasswordHash(): string {
    return required("ADMIN_PASSWORD_HASH")
  },
  /** Secret used to sign the session JWT (HMAC-SHA256). */
  get authSecret(): string {
    return required("AUTH_SECRET")
  },
} as const

/**
 * Returns true when live credentials are configured. The public site and the
 * admin panel rely on MongoDB, so while credentials are missing the app keeps
 * working off its static fallback (current behaviour) instead of crashing.
 */
export function hasLiveCredentials(): boolean {
  return Boolean(
    process.env.MONGODB_URI &&
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET &&
      process.env.ADMIN_PASSWORD_HASH &&
      process.env.AUTH_SECRET
  )
}
