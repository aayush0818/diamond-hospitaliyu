import assert from "node:assert/strict";
import test from "node:test";
import {
  computeWrittenWordState,
  getEditorialIndexState,
  getEditorialPlateSlot,
  getOccasionSpreadVariant,
  SPLIT_NAV_LEFT_LINKS,
  SPLIT_NAV_RIGHT_LINKS,
  tokenizeManifestoParagraphs,
} from "./editorial-layouts";

test("split navigation has 4 + 3 distinct links including Diamond Sweets framing the centered logo", () => {
  assert.equal(SPLIT_NAV_LEFT_LINKS.length, 4);
  assert.equal(SPLIT_NAV_RIGHT_LINKS.length, 3);

  const allRoutes = [...SPLIT_NAV_LEFT_LINKS, ...SPLIT_NAV_RIGHT_LINKS].map((l) => l.to);
  assert.equal(new Set(allRoutes).size, 7);
  assert.equal(allRoutes.includes("/sweets"), true);
  assert.equal(
    SPLIT_NAV_LEFT_LINKS.find((l) => l.to === "/events")?.hasDropdown,
    true,
  );
});

test("occasion spread variants cycle through cinema-wide, portrait-left, and portrait-right", () => {
  assert.equal(getOccasionSpreadVariant(0), "cinema-wide");
  assert.equal(getOccasionSpreadVariant(1), "portrait-left");
  assert.equal(getOccasionSpreadVariant(2), "portrait-right");
  assert.equal(getOccasionSpreadVariant(3), "cinema-wide");
});

test("editorial plate slots alternate 7/5 and 5/7 asymmetric pairings and anchor lone trailing plates", () => {
  // Even 6-item list: 3 balanced asymmetric pairs
  assert.equal(getEditorialPlateSlot(0, 6).colSpanClass, "lg:col-span-7");
  assert.equal(getEditorialPlateSlot(1, 6).colSpanClass, "lg:col-span-5");
  assert.equal(getEditorialPlateSlot(2, 6).colSpanClass, "lg:col-span-5");
  assert.equal(getEditorialPlateSlot(3, 6).colSpanClass, "lg:col-span-7");

  // Odd 5-item list: last item becomes centered panoramic anchor
  const lastOdd = getEditorialPlateSlot(4, 5);
  assert.equal(lastOdd.colSpanClass, "lg:col-span-10 lg:col-start-2");
  assert.equal(lastOdd.aspectClass, "aspect-[16/9]");
});

test("editorial index state clamps bounds and formats zero-padded counters", () => {
  assert.deepEqual(getEditorialIndexState(0, 6), {
    index: 0,
    counterLabel: "01 / 06",
    progressPercent: 17,
  });
  assert.deepEqual(getEditorialIndexState(5, 6), {
    index: 5,
    counterLabel: "06 / 06",
    progressPercent: 100,
  });
  assert.deepEqual(getEditorialIndexState(-4, 6), {
    index: 0,
    counterLabel: "01 / 06",
    progressPercent: 17,
  });
  assert.deepEqual(getEditorialIndexState(99, 6), {
    index: 5,
    counterLabel: "06 / 06",
    progressPercent: 100,
  });
});

test("manifesto tokenizer assigns continuous global word indices across paragraphs", () => {
  const tokenized = tokenizeManifestoParagraphs([
    "Started in Matunga.",
    "Still run by the family.",
  ]);
  assert.equal(tokenized.length, 2);
  assert.deepEqual(
    tokenized[0]?.map((t) => [t.word, t.globalIndex]),
    [
      ["Started", 0],
      ["in", 1],
      ["Matunga.", 2],
    ],
  );
  assert.deepEqual(
    tokenized[1]?.map((t) => [t.word, t.globalIndex]),
    [
      ["Still", 3],
      ["run", 4],
      ["by", 5],
      ["the", 6],
      ["family.", 7],
    ],
  );
});

test("scroll-written word reveal progresses monotonically from 0 to 1 with active writing edge", () => {
  const total = 24;
  const startFirst = computeWrittenWordState(0, 0, total);
  const midFirst = computeWrittenWordState(0.5, 0, total);
  const midLast = computeWrittenWordState(0.5, total - 1, total);
  const endLast = computeWrittenWordState(1, total - 1, total);

  assert.equal(startFirst.reveal, 0);
  assert.equal(midFirst.reveal, 1);
  assert.equal(midLast.reveal, 0);
  assert.equal(endLast.reveal, 1);

  // Mid-scroll should have at least one word actively at the writing frontier
  const midStates = Array.from({ length: total }, (_, idx) =>
    computeWrittenWordState(0.42, idx, total),
  );
  assert.equal(
    midStates.some((s) => s.isWritingEdge),
    true,
  );
  // Monotonicity across word indices for a fixed scroll progress
  for (let i = 1; i < midStates.length; i++) {
    assert.ok(midStates[i - 1]!.reveal >= midStates[i]!.reveal);
  }
});
