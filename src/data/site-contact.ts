/**
 * Company contact. Default: contact@ochanoshojuen.com (auto-reply + forward to info@).
 * Optional override: `NEXT_PUBLIC_CONTACT_EMAIL` (e.g. staging).
 */
export function getContactEmail(): string {
  const v = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim()
  if (v) return v
  return "contact@ochanoshojuen.com"
}
