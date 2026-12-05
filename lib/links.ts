// Build links that open the phone's own apps (SPEC rule 7).

/**
 * "(206) 555-1234" -> "tel:2065551234". Tapping it starts a phone call.
 * Returns null if there are no digits to call.
 */
export function telHref(phone: string | null): string | null {
  if (!phone) return null;
  const dialable = phone.replace(/[^\d+]/g, ""); // keep digits and a leading +
  return /\d/.test(dialable) ? `tel:${dialable}` : null;
}

/**
 * An address -> a Google Maps link. On a phone it opens the Maps app,
 * ready to tap "Directions".
 */
export function mapsHref(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
