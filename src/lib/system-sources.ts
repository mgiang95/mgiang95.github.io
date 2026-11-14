/**
 * The sources behind the machine-readable endpoints, globbed so a new
 * component or token file is published without being listed anywhere. Thin
 * Vite wrapper — the logic (and its tests) live in system-data.ts.
 * Build-time only.
 */
import type { flattenTokens } from "./tokens.ts";

type DtcgTree = Parameters<typeof flattenTokens>[0];

interface ComponentMetaFile {
  name: string;
  description: string;
  renderer: string;
}

const metadataModules = import.meta.glob<{ default: ComponentMetaFile }>(
  "../components/*.metadata.json",
  { eager: true },
);

const tokenModules = import.meta.glob<{ default: DtcgTree }>(
  "../../tokens/**/*.tokens.json",
  { eager: true },
);

/** Every component's metadata file, as authored. */
export function componentMetas(): ComponentMetaFile[] {
  return Object.values(metadataModules).map((mod) => mod.default);
}

/** Every token file as a [filePath, DTCG tree] entry. */
export function tokenFiles(): [string, DtcgTree][] {
  return Object.entries(tokenModules).map(([path, mod]) => [path, mod.default]);
}

/** JSON response for a statically generated endpoint. */
export function json(data: unknown): Response {
  return new Response(JSON.stringify(data, null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
