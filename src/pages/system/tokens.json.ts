/**
 * /system/tokens.json — every design token once, with both of its names
 * (DTCG path and CSS custom property), its tier and its per-mode overrides.
 * Generated from the DTCG files in /tokens.
 */
import type { APIRoute } from "astro";
import { buildTokenIndex } from "../../lib/system-data.ts";
import { json, tokenFiles } from "../../lib/system-sources.ts";

export const GET: APIRoute = () => json(buildTokenIndex(tokenFiles()));
