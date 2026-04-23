import test from "node:test";
import assert from "node:assert/strict";
import { isValidSlug, slugify } from "@/lib/slug";

test("slugify normalizes product titles", () => {
  assert.equal(slugify(" Melbourne Creator Kit!! "), "melbourne-creator-kit");
});

test("isValidSlug rejects uppercase and repeated separators", () => {
  assert.equal(isValidSlug("melbourne-kit"), true);
  assert.equal(isValidSlug("Melbourne-Kit"), false);
  assert.equal(isValidSlug("melbourne--kit"), false);
});
