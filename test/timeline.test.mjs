/**
 * /about and /cv render the same stations from one collection, so the period
 * strings have to be produced identically — these lock the two cases that
 * would show up as a wrong employment date.
 * (Imported via Node's type stripping; see the test script.)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPeriod, formatMonth } from "../src/lib/timeline.ts";

test("formatPeriod: closed period renders both ends", () => {
  assert.equal(
    formatPeriod(new Date("2021-10-01"), new Date("2022-09-30")),
    "Oct 2021 – Sep 2022",
  );
});

test("formatPeriod: an open end reads as ongoing", () => {
  assert.equal(formatPeriod(new Date("2023-09-01"), null), "since Sep 2023");
});

test("formatPeriod: the first of a month stays in that month", () => {
  // Parsed as UTC midnight: formatting in local time west of UTC would pull
  // the date back into the previous month.
  assert.equal(formatPeriod(new Date("2020-10-01"), null), "since Oct 2020");
});

test("formatMonth: YYYY-MM renders as a short month and year", () => {
  assert.equal(formatMonth("2022-09"), "Sep 2022");
  assert.equal(formatMonth("2026-06"), "Jun 2026");
});
