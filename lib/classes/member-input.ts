/** Accept copied codes with optional visual separators; never persist them. */
export function normalizeInvitation(value: string): string {
  return value.trim().replace(/[\s-]/g, '').toUpperCase();
}
export function validInvitation(value: string): boolean {
  return /^[A-Z0-9]{12}$/.test(normalizeInvitation(value));
}
