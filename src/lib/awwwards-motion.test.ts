import test from "node:test";
import assert from "node:assert/strict";
import {
  computeMagneticOffset,
  EDITORIAL_MENU_DESTINATIONS,
  getRouteCurtainLabel,
  splitEditorialLines,
} from "./awwwards-motion";

test("computeMagneticOffset clamps pointer pull cleanly within bounds", () => {
  const rect = { left: 100, top: 100, width: 200, height: 50 };
  // Center produces zero offset
  assert.deepEqual(computeMagneticOffset(200, 125, rect), { x: 0, y: 0 });
  // Mild offset scales by strength
  assert.deepEqual(computeMagneticOffset(220, 135, rect, 0.25, 10), { x: 5, y: 2.5 });
  // Far pointer clamps to maxOffsetPx
  assert.deepEqual(computeMagneticOffset(800, -400, rect, 0.25, 8), { x: 8, y: -8 });
  // Degenerate box returns zero
  assert.deepEqual(computeMagneticOffset(50, 50, { left: 0, top: 0, width: 0, height: 50 }), {
    x: 0,
    y: 0,
  });
});

test("splitEditorialLines balances headlines and avoids tiny trailing orphan words", () => {
  assert.deepEqual(splitEditorialLines("Short title", 26), ["Short title"]);
  assert.deepEqual(splitEditorialLines("Line one\nLine two", 26), ["Line one", "Line two"]);

  const balanced = splitEditorialLines("Every occasion shaped around the table.", 24);
  assert.ok(balanced.length >= 2);
  const lastLineWords = balanced[balanced.length - 1]!.split(" ");
  assert.ok(lastLineWords.length >= 2, `Expected balanced last line, got "${balanced.join(" / ")}"`);
});

test("getRouteCurtainLabel resolves crisp human-readable chapter names", () => {
  assert.equal(getRouteCurtainLabel("/"), "Diamond Hospitality");
  assert.equal(getRouteCurtainLabel("/events"), "Events");
  assert.equal(getRouteCurtainLabel("/events/weddings"), "Weddings");
  assert.equal(getRouteCurtainLabel("/events/weddings/wedding-ceremony"), "Wedding Ceremony");
  assert.equal(getRouteCurtainLabel("/diamond-experience"), "The Experience");
  assert.equal(getRouteCurtainLabel("/sweets"), "Diamond Sweets");
});

test("EDITORIAL_MENU_DESTINATIONS provides ordered chapters with preview assets", () => {
  assert.equal(EDITORIAL_MENU_DESTINATIONS.length, 7);
  EDITORIAL_MENU_DESTINATIONS.forEach((item, idx) => {
    assert.equal(item.number, String(idx + 1).padStart(2, "0"));
    assert.ok(item.previewImage.startsWith("/"));
    assert.ok(item.caption.length > 10);
  });
});
