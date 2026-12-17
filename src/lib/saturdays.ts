//src\lib\saturdays.ts
// Bookable dates, used by both the form and the API route.
// Calculated in India time, so the browser and server always agree.
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Today (if it is a Saturday) and the following Saturdays, as YYYY-MM-DD. */
export function getUpcomingSaturdays(count = 8): string[] {
  const now = new Date(Date.now() + IST_OFFSET_MS);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const daysToSaturday = 6 - now.getUTCDay();
  const first = today + daysToSaturday * DAY_MS;

  return Array.from({ length: count }, (_, i) =>
    new Date(first + i * 7 * DAY_MS).toISOString().slice(0, 10),
  );
}