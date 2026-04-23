import test from "node:test";
import assert from "node:assert/strict";
import { centsToAuddBaseUnits, formatAud } from "@/lib/money";

test("formats Australian dollars", () => {
  assert.equal(formatAud(1200), "A$12.00");
});

test("converts cents to token base units", () => {
  assert.equal(centsToAuddBaseUnits(1234, 6), "12340000");
});
