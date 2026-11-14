/**
 * /llms.txt — entry point for language models (llmstxt.org): what this site
 * is, which part of it is the design system, and where its data lives.
 * Generated, so the component list and the page lists follow the sources.
 */
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { isPublished } from "../lib/notes";
import { buildLlmsTxt, buildTokenIndex } from "../lib/system-data.ts";
import { componentMetas, tokenFiles } from "../lib/system-sources.ts";

export const GET: APIRoute = async ({ site, url }) => {
  const projects = (await getCollection("projects")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const notes = (
    await getCollection("notes", ({ data }) =>
      isPublished(data, import.meta.env.DEV),
    )
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const text = buildLlmsTxt({
    site: site ?? new URL(url.origin),
    components: componentMetas()
      .map((meta) => meta.name)
      .sort((a, b) => a.localeCompare(b, "en")),
    tokenCount: buildTokenIndex(tokenFiles()).count,
    projects: projects.map((entry) => ({
      title: entry.data.title,
      path: `/projects/${entry.id}`,
      description: entry.data.description,
    })),
    notes: notes.map((entry) => ({
      title: entry.data.title,
      path: `/notes/${entry.id}`,
      description: entry.data.description,
    })),
  });

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
