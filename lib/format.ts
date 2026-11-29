// Helpers to show money and dates the same way everywhere (SPEC rule 12).

// The business's local time zone. The server (Vercel) runs in UTC, so without
// this, "today" would flip to tomorrow at 4–5pm Pacific time.
export const BUSINESS_TIME_ZONE = "America/Los_Angeles";

/** 1234 -> "$1,234.00" */
export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/** A Date -> "Tue, Mar 4" */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: BUSINESS_TIME_ZONE,
  }).format(date);
}
