import { createHash, timingSafeEqual } from "crypto"

/**
 * Check an `Authorization: Bearer <token>` header against a shared secret.
 *
 * Both sides are hashed with SHA-256 first, so the comparison runs over two
 * fixed-length digests in constant time. A plain `!==` returns as soon as one
 * character differs, which lets a caller recover the secret one character at a
 * time from response timing, and comparing raw strings of different lengths
 * leaks the length. An unset or empty secret never authorizes anyone.
 */
export function isBearerAuthorized(
  authorization: string | null | undefined,
  secret: string | null | undefined,
): boolean {
  if (!secret || !authorization?.startsWith("Bearer ")) return false

  const provided = createHash("sha256").update(authorization.slice("Bearer ".length)).digest()
  const expected = createHash("sha256").update(secret).digest()
  return timingSafeEqual(provided, expected)
}
