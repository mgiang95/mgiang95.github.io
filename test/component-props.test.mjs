/**
 * The props reader is the reference the auditor's M3 rule trusts. These
 * tests pin the source shapes it has to understand — and the traps (commas
 * and braces inside default strings, comments, aliases, rest elements) that
 * a naive split would get wrong.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { declaredProps, normalize } from "../scripts/component-props.mjs";

const astro = (frontmatter) => `---\n${frontmatter}\n---\n\n<div></div>\n`;

test("props: reads names, types, optionality and defaults from an Astro component", () => {
  const { shape, props } = declaredProps(
    "Demo.astro",
    astro(`
      interface Props {
        /** Visible text; required. */
        label: string;
        variant?: "primary" | "ghost";
        open?: boolean;
        items?: string[];
      }
      const { label, variant = "primary", open = false, items = [] } = Astro.props;
    `),
  );
  assert.equal(shape, "interface");
  assert.deepEqual(props, [
    { name: "label", type: "string", required: true, default: null },
    {
      name: "variant",
      type: '"primary" | "ghost"',
      required: false,
      default: '"primary"',
    },
    { name: "open", type: "boolean", required: false, default: "false" },
    { name: "items", type: "string[]", required: false, default: "[]" },
  ]);
});

test("props: a default string may contain commas, braces and quotes", () => {
  const { props } = declaredProps(
    "Demo.astro",
    astro(`
      interface Props {
        lead?: string;
        bleed?: boolean;
      }
      const {
        lead = "I'd say: hello, {world}; and more",
        bleed = true,
      } = Astro.props;
    `),
  );
  assert.equal(props[0].default, `"I'd say: hello, {world}; and more"`);
  assert.equal(props[1].default, "true");
});

test("props: renamed and rest elements keep the prop's own name", () => {
  const { props } = declaredProps(
    "Demo.astro",
    astro(`
      interface Props {
        as?: string;
        class?: string;
        [key: string]: unknown;
      }
      const { as: Tag = "div", class: className, ...rest } = Astro.props;
    `),
  );
  assert.deepEqual(props, [
    { name: "as", type: "string", required: false, default: '"div"' },
    { name: "class", type: "string", required: false, default: null },
  ]);
});

test("props: a union wrapped over several lines equals its one-line form", () => {
  const { props } = declaredProps(
    "Demo.astro",
    astro(`
      interface Props {
        level?:
          | "h2"
          | "h3"
          | "h4";
      }
      const { level } = Astro.props;
    `),
  );
  assert.equal(props[0].type, '"h2" | "h3" | "h4"');
  assert.equal(normalize('"h2" |  "h3"\n | "h4"'), '"h2" | "h3" | "h4"');
});

test("props: a local type alias is documented by its allowed values", () => {
  const { props } = declaredProps(
    "Demo.astro",
    astro(`
      type Kind = "note" | "project";
      interface Props {
        kind: Kind;
        entries: Entry[];
      }
      const { kind, entries } = Astro.props;
    `),
  );
  assert.equal(props[0].type, '"note" | "project"');
  assert.equal(props[1].type, "Entry[]", "non-alias names stay as written");
});

test("props: commented-out members and markup outside the frontmatter are ignored", () => {
  const { props } = declaredProps(
    "Demo.astro",
    `---
interface Props {
  // legacy?: string;
  /* removed?: number; */
  label: string;
}
const { label } = Astro.props;
---

<p>interface Props { fake: string; } don't read this</p>
`,
  );
  assert.deepEqual(
    props.map((prop) => prop.name),
    ["label"],
  );
});

test("props: reads a React island (defaults from the typed parameter)", () => {
  const { shape, props } = declaredProps(
    "Panel.tsx",
    `
      interface Props {
        variant?: "panel" | "strip";
        label?: string;
      }
      export default function Panel({ variant = "panel", label = "Theme" }: Props) {
        return null;
      }
    `,
  );
  assert.equal(shape, "interface");
  assert.deepEqual(
    props.map((prop) => [prop.name, prop.default]),
    [
      ["variant", '"panel"'],
      ["label", '"Theme"'],
    ],
  );
});

test("props: reads the public properties of a Lit element, not its state", () => {
  const { shape, props } = declaredProps(
    "Lens.ts",
    `
      export class Lens extends LitElement {
        static properties = {
          tiers: { type: Object },
          compact: { type: Boolean },
          active: { state: true },
        };
        declare tiers: TierLists;
        /** Icon trigger. */
        declare compact: boolean;
        declare active: boolean;
      }
    `,
  );
  assert.equal(shape, "lit");
  assert.deepEqual(props, [
    { name: "tiers", type: "TierLists" },
    { name: "compact", type: "boolean" },
  ]);
});

test("props: a component without a Props interface takes none", () => {
  assert.deepEqual(declaredProps("Badge.astro", astro(`// slot only`)), {
    shape: "none",
    props: [],
  });
});
