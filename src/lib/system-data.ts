/**
 * Machine-readable views of the design system: the component inventory, the
 * token index and the llms.txt entry point that names them.
 *
 * Everything is derived from the sources the /system page renders from (the
 * co-located *.metadata.json, the DTCG files in /tokens) — nothing here is
 * authored a second time. Pure builders: the import.meta.glob and content
 * collection wiring lives in the endpoints under src/pages, so the logic
 * stays testable outside Vite. Build-time only.
 */
import { classifyTier, flattenTokens, type TokenTiers } from "./tokens.ts";

type DtcgTree = Parameters<typeof flattenTokens>[0];

/** Where the authored sources live, for readers who want the origin. */
export const REPOSITORY = "https://github.com/mgiang95/mgiang95.github.io";

/** Absolute URL of a site path. */
const at = (site: URL, pathname: string): string =>
  new URL(pathname, site).href;

/* -------------------------------------------------------------------- */
/* Components                                                             */
/* -------------------------------------------------------------------- */

/** The part of a component's metadata the inventory itself relies on. */
interface ComponentEntry {
  name: string;
  description: string;
  renderer: string;
}

/** Source file extension per renderer. */
const SOURCE_EXTENSION: Record<string, string> = {
  astro: "astro",
  react: "tsx",
  lit: "ts",
};

/**
 * The component inventory: every metadata file verbatim, plus the path of
 * the source it documents. Sorted by name, and complete by construction —
 * the auditor (M1) guarantees a metadata file per component, so a name that
 * is missing here does not exist in the system.
 */
export function buildComponentIndex<T extends ComponentEntry>(
  metas: readonly T[],
  site: URL,
) {
  const components = [...metas]
    .sort((a, b) => a.name.localeCompare(b.name, "en"))
    .map((meta) => {
      const extension = SOURCE_EXTENSION[meta.renderer];
      return {
        ...meta,
        ...(extension && {
          source: `src/components/${meta.name}.${extension}`,
        }),
      };
    });
  return {
    description:
      "Component inventory of the design system behind this site, generated from the co-located *.metadata.json files. The list is complete: a component that is not in it does not exist in this system. In props, type and default are written as in the source; an empty props or keyboard array means the component takes none.",
    docs: at(site, "/system"),
    repository: REPOSITORY,
    count: components.length,
    components,
  };
}

/* -------------------------------------------------------------------- */
/* Tokens                                                                 */
/* -------------------------------------------------------------------- */

/**
 * Semantic files that re-declare the default tokens for one mode, and how
 * that mode is switched on. Every other file holds defaults (light scheme,
 * normal density). Mirrors the outputs of scripts/build-tokens.mjs; a mode
 * file missing here surfaces as a redeclaration error in buildTokenIndex.
 */
export const TOKEN_MODES: Record<
  string,
  { mode: string; appliesWhen: string }
> = {
  "color-dark": {
    mode: "dark",
    appliesWhen:
      '[data-theme="dark"] on <html>, or the system preference when no theme is set',
  },
  "space-tight": {
    mode: "tight",
    appliesWhen: '[data-density="tight"] on <html>',
  },
  "space-comfy": {
    mode: "comfy",
    appliesWhen: '[data-density="comfy"] on <html>',
  },
  "space-print": {
    mode: "print",
    appliesWhen: "@media print, overriding the density attribute",
  },
};

export interface IndexedToken {
  /** DTCG dot path: the token's name in the source and in references. */
  path: string;
  /** CSS custom property: the name to write in CSS. */
  cssVar: string;
  tier: keyof TokenTiers;
  type: string;
  /** Default value (light scheme, normal density), references intact. */
  value: string;
  description?: string;
  /** Values that differ from the default, by mode. */
  overrides?: Record<string, string>;
}

/** File name without directory and `.tokens.json`. */
const fileStem = (filePath: string): string =>
  filePath
    .split("/")
    .pop()!
    .replace(/\.tokens\.json$/, "");

/**
 * One entry per token across all tiers, from [filePath, DTCG tree] entries.
 * Mode files fold into `overrides` on the default entry instead of
 * repeating the token, so a path appears exactly once.
 */
export function buildTokenIndex(
  entries: ReadonlyArray<readonly [string, DtcgTree]>,
) {
  const byPath = new Map<string, IndexedToken>();
  const overrides: [mode: string, path: string, value: string][] = [];

  // Sorted so the output does not depend on glob order.
  for (const [filePath, tree] of [...entries].sort(([a], [b]) =>
    a.localeCompare(b, "en"),
  )) {
    const mode = TOKEN_MODES[fileStem(filePath)]?.mode;
    for (const token of flattenTokens(tree)) {
      if (mode) {
        overrides.push([mode, token.path, token.value]);
        continue;
      }
      if (byPath.has(token.path)) {
        throw new Error(
          `${token.path} is declared twice (again in ${filePath}). A file that re-declares tokens for a mode has to be listed in TOKEN_MODES.`,
        );
      }
      byPath.set(token.path, {
        path: token.path,
        cssVar: token.cssVar,
        tier: classifyTier(filePath),
        type: token.type,
        value: token.value,
        ...(token.description && { description: token.description }),
      });
    }
  }

  for (const [mode, path, value] of overrides) {
    const token = byPath.get(path);
    if (!token) {
      throw new Error(
        `${path} has a ${mode} value but no default to override.`,
      );
    }
    if (value !== token.value) (token.overrides ??= {})[mode] = value;
  }

  const tokens = [...byPath.values()];
  return {
    description:
      "Every design token of the system behind this site, generated from the DTCG source files. Each token is listed once, with both of its names.",
    naming: {
      path: "DTCG dot path, for example color.text.primary. The token's name in the token source and inside {references}.",
      cssVar:
        "CSS custom property, for example --color-text-primary. The name to write in CSS: the path with dots replaced by hyphens.",
    },
    tiers: {
      primitive: "Raw scales. Reference nothing. Not for use in components.",
      semantic:
        "Meaning (text, surface, spacing roles). Reference primitives only. The default choice in pages and components.",
      component:
        "One component's own decisions. Reference semantic tokens only. For use inside that component.",
    },
    modes: Object.fromEntries(
      Object.values(TOKEN_MODES).map(({ mode, appliesWhen }) => [
        mode,
        appliesWhen,
      ]),
    ),
    repository: `${REPOSITORY}/tree/main/tokens`,
    count: tokens.length,
    tokens,
  };
}

/* -------------------------------------------------------------------- */
/* llms.txt                                                               */
/* -------------------------------------------------------------------- */

export interface LlmsLink {
  title: string;
  /** Site path, e.g. "/projects/cookflow". */
  path: string;
  description?: string;
}

export interface LlmsInput {
  site: URL;
  /** Component names; the complete inventory. */
  components: readonly string[];
  tokenCount: number;
  projects: readonly LlmsLink[];
  notes: readonly LlmsLink[];
}

/**
 * The /llms.txt entry point (llmstxt.org layout: title, summary, free-form
 * detail, then link lists under H2). Its job is to say what on this site is
 * the design system and what is portfolio content — the two read alike to a
 * crawler — and to point at the data instead of the rendered pages.
 */
export function buildLlmsTxt({
  site,
  components,
  tokenCount,
  projects,
  notes,
}: LlmsInput): string {
  const link = ({ title, path, description }: LlmsLink): string =>
    `- [${title}](${at(site, path)})${description ? `: ${description}` : ""}`;

  return [
    "# Michael Giang, Design System Engineer",
    "",
    "> Portfolio site built on its own design system: a three-tier token pipeline, a small component layer documented as data, and an auditor that fails the build when either drifts. The design system is described under Design system below; case studies and notes are portfolio content about other products, not components of this system.",
    "",
    `The system has ${components.length} components. This list is complete, and a component that is not on it does not exist here: ${components.join(", ")}.`,
    "",
    "A token has two names. The DTCG path, for example color.text.primary, is its name in the token source. The CSS custom property, for example --color-text-primary, is the name to write in CSS: the path with dots replaced by hyphens.",
    "",
    "Components consume component-tier or semantic-tier tokens, never primitives. Semantic tokens are the default choice in pages.",
    "",
    "## Design system",
    "",
    link({
      title: "Component inventory (JSON)",
      path: "/system/components.json",
      description: `all ${components.length} components with description, variants, props (type, optionality, default), use cases, anti-patterns with the alternative to use instead, keyboard behaviour key by key, and accessibility notes`,
    }),
    link({
      title: "Token index (JSON)",
      path: "/system/tokens.json",
      description: `all ${tokenCount} tokens with DTCG path, CSS custom property, tier, type, value, description and per-mode overrides (dark, tight, comfy, print)`,
    }),
    link({
      title: "System documentation",
      path: "/system",
      description:
        "the same data rendered for people, with the token architecture, the decisions behind it and the audit rules",
    }),
    "",
    "## Case studies",
    "",
    ...projects.map(link),
    "",
    "## Notes",
    "",
    ...notes.map(link),
    "",
    "## Optional",
    "",
    link({ title: "About", path: "/about", description: "background and CV" }),
    `- [Source repository](${REPOSITORY}): tokens in /tokens, components and their metadata in /src/components, the auditor in /scripts`,
    "",
  ].join("\n");
}
