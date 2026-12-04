// Search helpers for the Clients list. Plain functions (no React), so they
// are easy to read and test on their own.

import type { ClientListItem } from "@/types/client";

/** Lowercase and remove accents, so "nguyen" finds "Nguyễn". */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // the accent marks split off by NFD
    .replace(/đ/gi, "d") // Vietnamese đ isn't an accent, so handle it by hand
    .toLowerCase()
    .trim();
}

/** Keep only the digits: "(206) 555-1234" -> "2065551234". */
function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Does this client match what was typed? Checks name, phone, and addresses. */
export function clientMatches(client: ClientListItem, query: string): boolean {
  const q = normalize(query);
  if (q === "") return true;

  if (normalize(client.name).includes(q)) return true;
  if (client.properties.some((p) => normalize(p.address).includes(q))) {
    return true;
  }

  // Compare phone numbers by digits only, so "5551234" finds "555-1234".
  // Need at least 3 digits, or typing "2" would match almost everyone.
  const qDigits = digitsOnly(query);
  if (qDigits.length >= 3 && client.phone) {
    return digitsOnly(client.phone).includes(qDigits);
  }
  return false;
}

/** Sort A–Z by name, ignoring upper/lower case and accents. */
export function sortByName(clients: ClientListItem[]): ClientListItem[] {
  return [...clients].sort((a, b) =>
    a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
  );
}

/** The letter a client is listed under: "A".."Z", or "#" for anything else. */
export function firstLetter(name: string): string {
  const letter = normalize(name).charAt(0).toUpperCase();
  return letter >= "A" && letter <= "Z" ? letter : "#";
}
