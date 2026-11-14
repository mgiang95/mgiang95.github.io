/**
 * /system/components.json — the component inventory as data: every
 * co-located *.metadata.json in one file. Same source as the component docs
 * on /system, so the page and the file cannot disagree.
 */
import type { APIRoute } from "astro";
import { buildComponentIndex } from "../../lib/system-data.ts";
import { componentMetas, json } from "../../lib/system-sources.ts";

export const GET: APIRoute = ({ site, url }) =>
  json(buildComponentIndex(componentMetas(), site ?? new URL(url.origin)));
