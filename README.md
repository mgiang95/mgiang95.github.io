# mgiang95.github.io

Portfolio of a Design System Engineer. The site itself is the case study:
live theming (hue slider, light/dark, density modes) on top of a real design
token pipeline. Full plan in [SPEC.md](SPEC.md), working rules in
[CLAUDE.md](CLAUDE.md).

Live at <https://mgiang95.github.io/>.

## Design system as data

The design system behind the site is documented at
<https://mgiang95.github.io/system> and published as data. The three files
below are generated on every build from the same sources as that page:

| File                                                                 | Content                                                                                                                                     |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [llms.txt](https://mgiang95.github.io/llms.txt)                      | Entry point for language models: what the site is, the complete component list, the token naming rule                                       |
| [components.json](https://mgiang95.github.io/system/components.json) | Every component with its variants, props (type, optionality, default), use cases, anti-patterns, keyboard behaviour and accessibility notes |
| [tokens.json](https://mgiang95.github.io/system/tokens.json)         | Every token once, with DTCG path, CSS custom property, tier, value and per-mode overrides                                                   |

The sources are the co-located [`*.metadata.json`](src/components) files and
the DTCG files in [`/tokens`](tokens). The component inventory is complete: a
component that is not in `components.json` does not exist in this system. The
case studies and notes under [`src/content`](src/content) are portfolio
content about other products, not components of it.

## Stack

- **Astro** (static output, React islands later for the theme panel)
- **Design tokens** in DTCG format under [`/tokens`](tokens) — three tiers:
  primitives → semantic → component
- **Style Dictionary** builds the tokens into CSS custom properties
  (`src/styles/tokens.css`, generated — never edit by hand)
- Vanilla CSS, BEM class names, OKLCH colors derived from a single `--hue`

## Commands

| Command           | Action                                       |
| ----------------- | -------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run tokens`  | Build `/tokens` → `src/styles/tokens.css`    |
| `npm run dev`     | Token build + dev server at `localhost:4321` |
| `npm run build`   | Token build + production build to `./dist/`  |
| `npm run preview` | Preview the production build locally         |

`npm install` also activates the pre-commit hook in [`.githooks`](.githooks): it
rebuilds the tokens and runs `npm run audit`, and blocks the commit on a
violation.

## Structure

```
/tokens            DTCG token JSON (primitives/, semantic/, component/)
/scripts           Token build (Style Dictionary)
/src/content       Content collections (projects, timeline, certifications, about)
/src/data          Small JSON data files (clients, books, contact, …)
/src/styles        Generated tokens.css + global styles
/src/components    Astro components (Button, Card, Badge, TimelineItem, docs components)
/src/lib           Build-time helpers (DTCG token flattening for /system)
/src/layouts       Base layout
/src/pages         index, projects, about, system
```
