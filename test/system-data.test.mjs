/**
 * system-data.ts builds what the site publishes for machines: the component
 * inventory, the token index and llms.txt. Pinned against small fixtures for
 * the rules (one entry per token, overrides only where a mode differs, loud
 * failure on an unknown mode file) and against the real sources for the
 * promises the published files make (complete, every source path real).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildComponentIndex,
  buildLlmsTxt,
  buildTokenIndex,
  TOKEN_MODES,
} from "../src/lib/system-data.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = new URL("https://example.test");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

/** Recursively lists files below `dir`. */
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(path.join(dir, entry.name))
      : [path.join(dir, entry.name)],
  );

const color = (value, description) => ({
  $value: value,
  $type: "color",
  ...(description && { $description: description }),
});

const tokenFixture = [
  [
    "/tokens/primitives/color.tokens.json",
    {
      color: {
        neutral: { 50: color("oklch(98% 0 0)"), 900: color("oklch(20% 0 0)") },
      },
    },
  ],
  [
    "/tokens/semantic/color-light.tokens.json",
    {
      color: {
        text: { primary: color("{color.neutral.900}", "Body text.") },
        border: { default: color("{color.neutral.50}") },
      },
    },
  ],
  [
    "/tokens/semantic/color-dark.tokens.json",
    {
      color: {
        text: { primary: color("{color.neutral.50}", "Body text.") },
        // Same value as the default: not an override.
        border: { default: color("{color.neutral.50}") },
      },
    },
  ],
  [
    "/tokens/component/badge.tokens.json",
    { badge: { text: color("{color.text.primary}") } },
  ],
];

test("components: sorted, counted, with the source path their renderer implies", () => {
  const index = buildComponentIndex(
    [
      { name: "Lens", description: "c", renderer: "lit", props: [] },
      { name: "Button", description: "a", renderer: "astro", props: [] },
      { name: "Panel", description: "b", renderer: "react", props: [] },
    ],
    site,
  );
  assert.equal(index.count, 3);
  assert.equal(index.docs, "https://example.test/system");
  assert.deepEqual(
    index.components.map((c) => [c.name, c.source]),
    [
      ["Button", "src/components/Button.astro"],
      ["Lens", "src/components/Lens.ts"],
      ["Panel", "src/components/Panel.tsx"],
    ],
  );
  assert.deepEqual(index.components[0].props, [], "metadata passes through");
});

test("tokens: one entry per path, carrying both names and its tier", () => {
  const { tokens, count } = buildTokenIndex(tokenFixture);
  assert.equal(count, 5);
  assert.equal(new Set(tokens.map((t) => t.path)).size, tokens.length);
  assert.deepEqual(
    tokens.find((t) => t.path === "color.text.primary"),
    {
      path: "color.text.primary",
      cssVar: "--color-text-primary",
      tier: "semantic",
      type: "color",
      value: "{color.neutral.900}",
      description: "Body text.",
      overrides: { dark: "{color.neutral.50}" },
    },
  );
  assert.equal(tokens.find((t) => t.path === "badge.text").tier, "component");
  assert.equal(
    tokens.find((t) => t.path === "color.neutral.50").tier,
    "primitive",
  );
});

test("tokens: a mode value equal to the default is not an override", () => {
  const { tokens } = buildTokenIndex(tokenFixture);
  const border = tokens.find((t) => t.path === "color.border.default");
  assert.equal("overrides" in border, false);
});

test("tokens: the result does not depend on the order of the files", () => {
  assert.deepEqual(
    buildTokenIndex([...tokenFixture].reverse()),
    buildTokenIndex(tokenFixture),
  );
});

test("tokens: a mode file that is not registered fails loud", () => {
  const unknownMode = [
    "/tokens/semantic/color-sepia.tokens.json",
    { color: { text: { primary: color("{color.neutral.50}") } } },
  ];
  assert.throws(
    () => buildTokenIndex([...tokenFixture, unknownMode]),
    /color\.text\.primary is declared twice.*TOKEN_MODES/s,
  );
});

test("tokens: a mode value without a default fails loud", () => {
  const orphan = [
    "/tokens/semantic/space-tight.tokens.json",
    { space: { stack: { md: { $value: "{space.2}", $type: "dimension" } } } },
  ];
  assert.throws(
    () => buildTokenIndex([...tokenFixture, orphan]),
    /space\.stack\.md has a tight value but no default/,
  );
});

test("llms.txt: title, summary, complete component list and absolute links", () => {
  const text = buildLlmsTxt({
    site,
    components: ["Badge", "Button"],
    tokenCount: 5,
    projects: [
      { title: "Case A", path: "/projects/a", description: "About A." },
    ],
    notes: [{ title: "Note B", path: "/notes/b" }],
  });
  const lines = text.split("\n");
  assert.match(lines[0], /^# \S/, "starts with the H1");
  assert.match(lines[2], /^> \S/, "summary blockquote follows");
  assert.ok(text.includes("has 2 components"));
  assert.ok(text.includes("Badge, Button."));
  assert.ok(
    text.includes("- [Case A](https://example.test/projects/a): About A."),
  );
  assert.ok(text.includes("- [Note B](https://example.test/notes/b)\n"));
  for (const [, url] of text.matchAll(/\]\(([^)]+)\)/g)) {
    assert.match(url, /^https:\/\//, `link is absolute: ${url}`);
  }
  for (const file of ["components.json", "tokens.json"]) {
    assert.ok(text.includes(`https://example.test/system/${file}`));
  }
});

test("real project: the inventory covers every component and every source exists", () => {
  const dir = path.join(root, "src/components");
  const metas = readdirSync(dir)
    .filter((file) => file.endsWith(".metadata.json"))
    .map((file) => readJson(path.join(dir, file)));
  const { components, count } = buildComponentIndex(metas, site);
  assert.equal(count, metas.length);
  for (const component of components) {
    assert.ok(
      component.source && existsSync(path.join(root, component.source)),
      `${component.name}: source file ${component.source} exists`,
    );
  }
});

test("real project: every token file folds into one entry per token", () => {
  const dir = path.join(root, "tokens");
  const files = walk(dir).filter((file) => file.endsWith(".tokens.json"));
  const { tokens } = buildTokenIndex(files.map((f) => [f, readJson(f)]));

  const text = tokens.find((t) => t.path === "color.text.primary");
  assert.equal(text.cssVar, "--color-text-primary");
  assert.equal(text.tier, "semantic");
  assert.ok(text.overrides?.dark, "dark scheme overrides the text color");

  // Every registered mode file exists and actually overrides something.
  const used = new Set(tokens.flatMap((t) => Object.keys(t.overrides ?? {})));
  for (const [stem, { mode }] of Object.entries(TOKEN_MODES)) {
    assert.ok(
      files.some((f) => f.endsWith(`/${stem}.tokens.json`)),
      `${stem}.tokens.json exists`,
    );
    assert.ok(used.has(mode), `mode ${mode} overrides at least one token`);
  }
});
