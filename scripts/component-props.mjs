/**
 * Declared props of a component, read from its source — the reference the
 * auditor's M3 rule holds the metadata `props` against, so the documented
 * API cannot drift from the real one.
 *
 * Three source shapes are understood:
 *   interface  Astro (.astro) and React (.tsx): `interface Props { … }`,
 *              defaults from the destructuring of `Astro.props` or of the
 *              function parameter typed `: Props`
 *   lit        Lit (.ts): the public entries of `static properties`
 *              (`state: true` is internal), typed by their `declare` fields.
 *              Optionality and defaults are not expressed in a form this
 *              reader can trust, so only names and types are reported
 *   none       neither present: the component takes no props
 *
 * A deliberately small reader, not a TypeScript parser. It understands the
 * shapes this layer is written in; anything it cannot read surfaces as an
 * M3 mismatch, never as a silent pass.
 */

const IDENTIFIER = "[A-Za-z_$][\\w$]*";

/** Collapses whitespace; drops the leading `|` of a union wrapped by Prettier. */
export const normalize = (text) =>
  text.replace(/\s+/g, " ").trim().replace(/^\| /, "");

/**
 * Two index-aligned views of the source: `code` with comments blanked out,
 * `structure` with string contents blanked out as well. Brackets and
 * separators are located on `structure`, values are sliced from `code` — a
 * brace or comma inside a default string can then never be mistaken for
 * syntax.
 */
function mask(source) {
  const blank = (text) => text.replace(/[^\n]/g, " ");
  let code = "";
  let structure = "";
  let i = 0;

  while (i < source.length) {
    const char = source[i];
    let end = i + 1;
    let kind = "code";

    if (source.startsWith("//", i)) {
      end = source.indexOf("\n", i);
      if (end === -1) end = source.length;
      kind = "comment";
    } else if (source.startsWith("/*", i)) {
      end = source.indexOf("*/", i + 2);
      end = end === -1 ? source.length : end + 2;
      kind = "comment";
    } else if (char === '"' || char === "'" || char === "`") {
      while (end < source.length && source[end] !== char) {
        end += source[end] === "\\" ? 2 : 1;
      }
      end = Math.min(end + 1, source.length);
      kind = "string";
    }

    const chunk = source.slice(i, end);
    code += kind === "comment" ? blank(chunk) : chunk;
    structure += kind === "code" ? chunk : blank(chunk);
    i = end;
  }
  return { code, structure };
}

/** Index of the bracket closing the one at `open`, or -1. */
function closing(structure, open) {
  let depth = 0;
  for (let i = open; i < structure.length; i++) {
    if ("{([".includes(structure[i])) depth++;
    else if ("})]".includes(structure[i]) && --depth === 0) return i;
  }
  return -1;
}

/** Index of the bracket opening the one at `close`, or -1. */
function opening(structure, close) {
  let depth = 0;
  for (let i = close; i >= 0; i--) {
    if ("})]".includes(structure[i])) depth++;
    else if ("{([".includes(structure[i]) && --depth === 0) return i;
  }
  return -1;
}

/** Pieces of `code` between `start` and `end`, cut at top-level separators. */
function splitTopLevel({ code, structure }, start, end, separator) {
  const parts = [];
  let depth = 0;
  let from = start;
  for (let i = start; i < end; i++) {
    const char = structure[i];
    if ("{([".includes(char)) depth++;
    else if ("})]".includes(char)) depth--;
    else if (char === separator && depth === 0) {
      parts.push(code.slice(from, i));
      from = i + 1;
    }
  }
  parts.push(code.slice(from, end));
  return parts.map((part) => part.trim()).filter(Boolean);
}

/**
 * Defaults by prop name, from the destructuring pattern that receives the
 * props: `const { … } = Astro.props` or `({ … }: Props)`.
 */
function defaultsOf(masked) {
  const tail = /\}\s*(?:=\s*Astro\.props\b|:\s*Props\s*\))/.exec(
    masked.structure,
  );
  if (!tail) return {};
  const open = opening(masked.structure, tail.index);
  if (open === -1) return {};

  const entry = new RegExp(
    // name, optional `: alias`, optional `= default`; `...rest` never matches.
    `^(${IDENTIFIER})\\s*(?::\\s*${IDENTIFIER})?\\s*(?:=\\s*([\\s\\S]+))?$`,
  );
  const defaults = {};
  for (const part of splitTopLevel(masked, open + 1, tail.index, ",")) {
    const m = part.match(entry);
    if (m?.[2] !== undefined) defaults[m[1]] = normalize(m[2]);
  }
  return defaults;
}

/** Props of an `interface Props { … }` block starting at `head`. */
function fromInterface(masked, head) {
  const open = head.index + head[0].length - 1;
  const close = closing(masked.structure, open);
  if (close === -1) return [];

  // A prop typed by a local alias (`type Kind = "a" | "b"`) is documented by
  // what the alias stands for: the allowed values, not the alias name.
  const resolve = (type) => {
    if (!new RegExp(`^${IDENTIFIER}$`).test(type)) return type;
    const alias = new RegExp(`\\btype\\s+${type}\\s*=\\s*([^;]+);`).exec(
      masked.code,
    );
    return alias ? normalize(alias[1]) : type;
  };

  const member = new RegExp(`^(${IDENTIFIER})(\\?)?\\s*:\\s*([\\s\\S]+)$`);
  const defaults = defaultsOf(masked);
  const props = [];
  for (const part of splitTopLevel(masked, open + 1, close, ";")) {
    const m = part.match(member);
    if (!m) continue; // index signatures are not named props
    props.push({
      name: m[1],
      type: resolve(normalize(m[3])),
      required: !m[2],
      default: defaults[m[1]] ?? null,
    });
  }
  return props;
}

/** Public reactive properties of a Lit element's `static properties`. */
function fromLit(masked, head) {
  const open = head.index + head[0].length - 1;
  const close = closing(masked.structure, open);
  if (close === -1) return [];

  const entry = new RegExp(`^(${IDENTIFIER})\\s*:\\s*\\{([\\s\\S]*)\\}$`);
  const props = [];
  for (const part of splitTopLevel(masked, open + 1, close, ",")) {
    const m = part.match(entry);
    if (!m || /\bstate\s*:\s*true\b/.test(m[2])) continue;
    const declared = new RegExp(`\\bdeclare\\s+${m[1]}\\s*:\\s*([^;]+);`).exec(
      masked.code,
    );
    props.push({ name: m[1], type: declared ? normalize(declared[1]) : "" });
  }
  return props;
}

/**
 * Reads the props a component declares.
 * @param {string} file   Source path; `.astro` limits the read to the frontmatter.
 * @param {string} source File contents.
 * @returns {{shape: "interface" | "lit" | "none", props: {name: string, type: string, required?: boolean, default?: string | null}[]}}
 */
export function declaredProps(file, source) {
  const script = file.endsWith(".astro")
    ? (source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "")
    : source;
  const masked = mask(script);

  const iface = /\binterface\s+Props\s*\{/.exec(masked.structure);
  if (iface) return { shape: "interface", props: fromInterface(masked, iface) };

  const lit = /\bstatic\s+properties\s*=\s*\{/.exec(masked.structure);
  if (lit) return { shape: "lit", props: fromLit(masked, lit) };

  return { shape: "none", props: [] };
}
