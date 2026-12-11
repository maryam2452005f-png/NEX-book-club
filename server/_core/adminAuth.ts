const SITE_ADMIN_EMAILS = new Set([
  "muhammedeldesouki@gmail.com",
  "nex.egypt@gmail.com",
  "auvenza1egypt@gmail.com",
]);

export function isSiteAdmin(email: string | null | undefined): boolean {
  return typeof email === "string" && SITE_ADMIN_EMAILS.has(email.trim().toLowerCase());
}
