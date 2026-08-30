// Content collection definitions (Astro v5 Content Layer).
// NOTE: Draft created in Phase 0 before the Astro project is scaffolded —
// type-checked and verified with the first `astro build` in Phase 1.
import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Case studies and smaller project entries.
 * `featured: true` = full case study with its own page,
 * `featured: false` = short "more projects" entry.
 * `related` links sibling cases from the same engagement (e.g. the two
 * WinCredit cases) — flat cross-reference, no hierarchy: nested sub-cases
 * proved undiscoverable, so every case lives on the top level.
 * `draft: true` marks harvested legacy copy that still needs editing (Phase 5).
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      /** Meta description of the case study page — keep it under ~160 chars. */
      description: z.string(),
      /**
       * Paragraph shown in the work index row. Longer than `description`,
       * which has to stay short enough for search snippets. Falls back to
       * `description` when unset.
       */
      summary: z.string().optional(),
      /**
       * Shorter title for the <title> tag only. The visible heading keeps the
       * full, narrative title; this exists because `{title} | Michael Giang`
       * has to survive a search result listing, which cuts around 60
       * characters. Omit it whenever the real title already fits.
       */
      seoTitle: z.string().optional(),
      period: z.string(),
      role: z.string(),
      client: z.string().optional(),
      /**
       * Carrier of the engagement when the client was not the employer —
       * consultancy mandates, agency work. Rendered as a quiet second line
       * under the client name, so `externalUrl` keeps linking the client alone.
       */
      clientVia: z.string().optional(),
      externalUrl: z.string().url().optional(),
      keywords: z.array(z.string()),
      heroImage: image().optional(),
      /** Optional screenshot strip, rendered as a scroll-snap Gallery. */
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .optional(),
      featured: z.boolean().default(false),
      order: z.number(),
      related: reference("projects").optional(),
      achievements: z.array(z.string()).optional(),
      /**
       * Prose note above the case body, in the same highlighted box as
       * `achievements` but without heading or bullets. For cases where the
       * point to make up front is a reason, not a list of results — the two
       * can appear together.
       */
      foreword: z.string().optional(),
      draft: z.boolean().default(false),
      /**
       * Marks the entry as language-edited with AI assistance and renders the
       * AiDisclaimer note under the body. A flag, not a text: the wording
       * lives in the component, so the same claim appears on every entry.
       */
      aiAssisted: z.boolean().default(false),
    }),
});

/** CV timeline entries ("changelog"), work and education. */
const timeline = defineCollection({
  loader: glob({ pattern: "**/*.yaml", base: "./src/content/timeline" }),
  schema: z.object({
    /** Changelog framing: semver label shown in the CV timeline. */
    version: z.string(),
    order: z.number(),
    type: z.enum(["work", "education"]),
    title: z.string(),
    institution: z.string(),
    location: z.string(),
    country: z.enum(["sui", "aut", "ger", "usa", "sko"]),
    dateStart: z.date(),
    dateEnd: z.date().nullable(),
    note: z.string().optional(),
    /** Data lines (grade, focus) — rendered as quiet mono lines, not bullets. */
    facts: z.array(z.string()).default([]),
    // Markdown strings; may contain internal links to /projects/[slug]
    highlights: z.array(z.string()),
    /**
     * Client engagements inside one employment. A consultancy posting is one
     * job and several mandates, and flattening them into `highlights` loses
     * both the client and the period — the reader cannot tell which project
     * ran when. The entry's own `highlights` stay for the work done for the
     * employer itself.
     */
    mandates: z
      .array(
        z.object({
          client: z.string(),
          dateStart: z.date(),
          dateEnd: z.date().nullable().default(null),
          highlights: z.array(z.string()).default([]),
        }),
      )
      .default([]),
  }),
});

/** Certifications, scholarships and awards. */
const certifications = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/certifications" }),
  schema: z.object({
    type: z.enum(["certification", "scholarship", "award"]),
    title: z.string(),
    issuer: z.string(),
    date: z.string(), // YYYY-MM
    url: z.string().url().optional(),
    description: z.string().optional(),
  }),
});

/** Notes — worked-out findings from building design systems. */
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      /**
       * Shorter title for the <title> tag only. The visible heading keeps the
       * full, narrative title; this exists because `{title} | Michael Giang`
       * has to survive a search result listing, which cuts around 60
       * characters. Omit it whenever the real title already fits.
       */
      seoTitle: z.string().optional(),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      /**
       * Optional lead image above the body. Optional on purpose: a note is a
       * text first, and most of them have nothing to show. Omit the whole
       * object and the entry opens on its headline.
       *
       * `alt` has no default. An image the reader cannot see is either worth
       * describing or decorative, and only the author knows which — an empty
       * string is the explicit way to say "decorative", not a shortcut for
       * "not written yet". Body images carry the same rule, enforced by the
       * A1 audit (see scripts/audit-tokens.mjs).
       */
      hero: z
        .object({
          image: image(),
          alt: z.string(),
          caption: z.string().optional(),
        })
        .optional(),
      /**
       * Marks the entry as language-edited with AI assistance and renders the
       * AiDisclaimer note under the body. A flag, not a text: the wording
       * lives in the component, so the same claim appears on every entry.
       */
      aiAssisted: z.boolean().default(false),
    }),
});

/**
 * Reading log — an ongoing collection, maintained like the notes: one JSON
 * file per book. `year` (when read) is the shelf grouping on /about;
 * `cover` is optional — books without one get a generated typographic cover.
 */
const books = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/books" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      author: z.string(),
      year: z.number().int(),
      cover: image().optional(),
      takeaway: z.string().optional(),
    }),
});

/** Prose snippets about the person (intro/bio). */
const about = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/about" }),
  schema: () =>
    z.object({
      name: z.string(),
      draft: z.boolean().default(false),
    }),
});

export const collections = {
  projects,
  timeline,
  certifications,
  about,
  notes,
  books,
};
