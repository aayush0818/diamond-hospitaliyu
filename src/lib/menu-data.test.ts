import test from "node:test";
import assert from "node:assert/strict";
import {
  cuisineCollectionItems,
  cuisineSectionCopy,
  getAdjacentThemeIds,
  getPlatingStageState,
  getProgressForStage,
  menuClosingCopy,
  menuHeroCopy,
  onePlateCopy,
  platingStages,
  thematicMenuItems,
  thematicSectionCopy,
} from "./menu-data";

test("all 11 thematic experiences match exact titles, descriptors, and zero legacy labels", () => {
  assert.equal(thematicMenuItems.length, 11);
  const expectedTitles = [
    "Temples of India",
    "Victorian",
    "Global Street Fusion",
    "Indian Street Carnival",
    "Silk Route",
    "Havelis of Rajasthan",
    "Royal India",
    "Around the World",
    "Gujarat ni Rasoi",
    "Seoul to Soul",
    "Cherry Blossom",
  ];
  assert.deepEqual(
    thematicMenuItems.map((item) => item.title),
    expectedTitles,
  );

  const forbiddenLegacy = [
    "Temple India",
    "Victorian / Indian Street",
    "Colourful Fusion",
    "Great Gatsby",
    "Halloween",
  ];
  for (const item of thematicMenuItems) {
    assert.ok(!forbiddenLegacy.includes(item.title), `Legacy theme found: ${item.title}`);
    assert.equal(item.descriptor, item.descriptor.toUpperCase());
    assert.ok(item.description.length > 30);
    assert.ok(item.tableNotes.length >= 3);
  }
});

test("all 10 cuisine categories and section copy match specification exactly", () => {
  assert.equal(cuisineCollectionItems.length, 10);
  const expectedCuisines = [
    "Indian Classics",
    "European",
    "Oriental",
    "American",
    "Mediterranean",
    "Molecular Gastronomy",
    "Modern Indian",
    "Chaat Bazaar",
    "Jain & Satvik",
    "Desserts",
  ];
  assert.deepEqual(
    cuisineCollectionItems.map((item) => item.title),
    expectedCuisines,
  );
  assert.equal(cuisineSectionCopy.eyebrow, "FROM THE MENU");
  assert.equal(cuisineSectionCopy.headline, "Ten ways into the Diamond kitchen.");
  assert.equal(cuisineSectionCopy.subline, "A selection of ten. And plenty more beyond them.");
  assert.equal(cuisineSectionCopy.closingLabel, "TEN SELECTIONS. NO FIXED LIMITS.");
});

test("hero, thematic, one plate, and closing copy match art direction brief", () => {
  assert.equal(menuHeroCopy.eyebrow, "THE DIAMOND MENU");
  assert.equal(menuHeroCopy.headline, "Come to the table.");
  assert.equal(menuHeroCopy.scrollLabel, "EXPLORE THE MENU");
  assert.equal(thematicSectionCopy.eyebrow, "THEMATIC EXPERIENCES");
  assert.equal(thematicSectionCopy.headline, "Give the occasion a point of view.");
  assert.equal(onePlateCopy.eyebrow, "BEHIND EVERY PLATE");
  assert.equal(onePlateCopy.headline, "One plate. Many hands.");
  assert.equal(
    onePlateCopy.closingLine,
    "The finished plate is the work of many hands. The pleasure of it is shared by everyone at the table.",
  );
  assert.equal(menuClosingCopy.eyebrow, "YOUR OCCASION, YOUR MENU");
  assert.equal(menuClosingCopy.headline, "Let's make room at the table.");
  assert.equal(menuClosingCopy.primaryCta.label, "PLAN YOUR EVENT");
  assert.equal(menuClosingCopy.primaryCta.to, "/contact");
  assert.equal(menuClosingCopy.secondaryCta.label, "Explore the Diamond experience");
  assert.equal(menuClosingCopy.secondaryCta.to, "/diamond-experience");
});

test("plating stage progression has exact 5 stages, monotonic state, and zero blank frames", () => {
  assert.deepEqual(
    platingStages.map((s) => s.title),
    [
      "Mise en place",
      "The first layer",
      "Building flavour",
      "The finishing touch",
      "Ready for the table",
    ],
  );

  const before = getPlatingStageState(-0.4);
  assert.equal(before.clampedProgress, 0);
  assert.equal(before.activeIndex, 0);
  assert.equal(before.layerOpacities[0], 1);
  assert.equal(before.layerMasks[0], 1);
  assert.equal(before.layerOpacities[4], 0);

  const after = getPlatingStageState(1.6);
  assert.equal(after.clampedProgress, 1);
  assert.equal(after.activeIndex, 4);
  assert.equal(after.layerOpacities[4], 1);
  assert.equal(after.layerMasks[4], 1);
  assert.equal(after.closingOpacity, 1);

  let prevIndex = 0;
  for (let step = 0; step <= 20; step++) {
    const p = step / 20;
    const state = getPlatingStageState(p);
    assert.ok(state.activeIndex >= prevIndex, `Stage regressed at p=${p}`);
    prevIndex = state.activeIndex;
    assert.equal(state.layerOpacities[0], 1);
  }

  for (let i = 0; i < platingStages.length; i++) {
    const targetProgress = getProgressForStage(i);
    assert.equal(getPlatingStageState(targetProgress).activeIndex, i);
  }
});

test("adjacent theme lookup wraps cleanly around boundaries", () => {
  assert.deepEqual(getAdjacentThemeIds("temples-of-india"), {
    prevId: "cherry-blossom",
    nextId: "victorian",
  });
  assert.deepEqual(getAdjacentThemeIds("cherry-blossom"), {
    prevId: "seoul-to-soul",
    nextId: "temples-of-india",
  });
  assert.equal(getAdjacentThemeIds("missing"), null);
});
