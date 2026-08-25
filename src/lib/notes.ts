/**
 * Build-time helpers for notes metadata. Everything shown next to an entry
 * is computed from the content itself — nothing to maintain, nothing to
 * track.
 */

/** Estimated reading time in minutes (~200 words per minute, min 1). */
export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/**
 * "2026-07-08" -> "Jul 8, 2026". Formatted in UTC: authored dates are
 * parsed as UTC midnight, so a local time zone west of UTC would otherwise
 * render the previous day.
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Publication filter for notes. A `draft: true` entry stays in the repo and
 * gets pushed with everything else, but never reaches the built site: the
 * index skips it and no page is generated for it, so there is no URL to find.
 *
 * During `astro dev` drafts do render, so unfinished text can be proofread in
 * its final layout. `isDev` is passed in rather than read from
 * `import.meta.env` here to keep the rule testable outside a Vite context —
 * callers hand over `import.meta.env.DEV`, which is false in every production
 * build, the GitHub Pages deploy included.
 */
export function isPublished(data: { draft?: boolean }, isDev = false): boolean {
  return !data.draft || isDev;
}
