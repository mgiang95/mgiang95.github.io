/**
 * Automates the red-team check: runAudit must pass a clean fixture project
 * and must catch a deliberately broken one, rule by rule. This freezes the
 * manual "inject a violation and see if it's caught" test into CI forever.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runAudit } from "../scripts/audit-tokens.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

const fixtureConfig = (name) => ({
  tokensDir: path.join(here, "fixtures", name, "tokens"),
  generatedCss: path.join(here, "fixtures", name, "styles/tokens.css"),
  componentsDir: path.join(here, "fixtures", name, "components"),
  contentDir: path.join(here, "fixtures", name, "content"),
  appPaths: [],
  colorMathLib: path.join(here, "..", "src/lib/color-math.js"),
});

test("audit: clean fixture reports zero violations", async () => {
  const { violations, stats } = await runAudit(fixtureConfig("good"));
  assert.deepEqual(
    violations,
    [],
    `expected no violations, got:\n${JSON.stringify(violations, null, 2)}`,
  );
  assert.equal(stats.components, 1);
});

test("audit: broken fixture fires every rule at least once", async () => {
  const { violations } = await runAudit(fixtureConfig("bad"));
  const fired = new Set(violations.map((v) => v.rule));
  for (const rule of [
    "T1",
    "T3",
    "T4",
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "M1",
    "M2",
    "M3",
    "P1",
    "A1",
  ]) {
    assert.ok(fired.has(rule), `expected rule ${rule} to fire`);
  }
});

test("audit: each violation names its file and carries a message", async () => {
  const { violations } = await runAudit(fixtureConfig("bad"));
  assert.ok(violations.length > 0);
  for (const v of violations) {
    assert.ok(v.file && v.file.length > 0, "violation has a file");
    assert.ok(v.message && v.message.length > 0, "violation has a message");
  }
});

test("audit: the real project passes (invariants currently hold)", async () => {
  const config = (await import("../scripts/ds.config.mjs")).default;
  const cwd = process.cwd();
  process.chdir(path.join(here, ".."));
  try {
    const { violations } = await runAudit(config);
    assert.deepEqual(
      violations,
      [],
      `real project has violations:\n${JSON.stringify(violations, null, 2)}`,
    );
  } finally {
    process.chdir(cwd);
  }
});

test("audit: A1 ignores images inside fenced code blocks", async () => {
  const { violations } = await runAudit(fixtureConfig("good"));
  assert.deepEqual(
    violations.filter((v) => v.rule === "A1"),
    [],
    "an ![](...) example inside a code fence is markup, not an image",
  );
});

test("audit: A1 catches both markdown and raw <img> without alt", async () => {
  const { violations } = await runAudit(fixtureConfig("bad"));
  const a1 = violations.filter((v) => v.rule === "A1");
  assert.equal(a1.length, 2, JSON.stringify(a1, null, 2));
  assert.ok(a1.some((v) => v.message.includes("undescribed.png")));
  assert.ok(a1.some((v) => v.message.includes("<img>")));
});

test("audit: M3 reports every kind of drift between props and source", async () => {
  const { violations } = await runAudit(fixtureConfig("bad"));
  const m3 = violations.filter((v) => v.rule === "M3").map((v) => v.message);
  const expected = [
    `prop "dense" is declared`, // in the source, not documented
    `"props" documents "ghost"`, // documented, not in the source
    'prop "tone": type is `"calm" | "loud"` in the source',
    `prop "label" is required in the source, documented as optional`,
    'prop "size" has default `2` in the source, default `4` in the metadata',
  ];
  for (const part of expected) {
    assert.ok(
      m3.some((message) => message.includes(part)),
      `expected an M3 violation containing: ${part}\ngot:\n${m3.join("\n")}`,
    );
  }
  assert.equal(m3.length, expected.length, m3.join("\n"));
});

test("audit: M2 rejects reference fields in the wrong shape", async () => {
  const { violations } = await runAudit(fixtureConfig("bad"));
  const m2 = violations.filter((v) => v.rule === "M2").map((v) => v.message);
  assert.ok(
    m2.some((message) => message.startsWith(`"variants" must be`)),
    "variants given as plain strings",
  );
  assert.ok(
    m2.some((message) => message.startsWith(`"keyboard" must be`)),
    "keyboard missing",
  );
});
