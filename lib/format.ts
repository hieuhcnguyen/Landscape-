// Helpers to show money and dates the same way everywhere (SPEC rule 12).

import type { Lang } from "@/lib/text";

// The business's local time zone. The server (Vercel) runs in UTC, so without
// this, "today" would flip to tomorrow at 4–5pm Pacific time.
export const BUSINESS_TIME_ZONE = "America/Los_Angeles";

// Which date style each language uses.
const DATE_LOCALES: Record<Lang, string> = { en: "en-US", vi: "vi-VN" };

/**
 * 1234 -> "$1,234.00".
 * Same in every language: the business is paid in US dollars.
 */
export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/** A Date -> "Tue, Mar 4" (English) or "Thứ 3, 4 thg 3" (Vietnamese). */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(DATE_LOCALES[lang], {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: BUSINESS_TIME_ZONE,
  }).format(date);
}
