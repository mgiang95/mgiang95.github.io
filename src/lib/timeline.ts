/**
 * Formatting helpers for the timeline collection. Shared by /about and /cv:
 * both pages render the same stations, so the period strings have to come
 * from one place — two implementations would eventually disagree about a
 * date and read as two different employment histories.
 */

/**
 * "Oct 2021 – Sep 2022", or "since Sep 2023" while a station is open.
 *
 * UTC: yaml dates parse as UTC midnight, so a time zone west of UTC would
 * otherwise pull the first of a month back into the previous one.
 */
export function formatPeriod(start: Date, end: Date | null): string {
  const fmt = (d: Date) =>
    d.toLocaleString("en", {
      timeZone: "UTC",
      month: "short",
      year: "numeric",
    });
  return end ? `${fmt(start)} – ${fmt(end)}` : `since ${fmt(start)}`;
}

/**
 * "2022-09" -> "Sep 2022". For the certifications, whose dates are authored
 * as month strings rather than full dates.
 */
export function formatMonth(date: string): string {
  const [year, month] = date.split("-").map(Number);
  return new Date(year, month - 1).toLocaleString("en", {
    month: "short",
    year: "numeric",
  });
}
