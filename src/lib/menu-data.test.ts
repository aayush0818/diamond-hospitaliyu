import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  cuisineCollectionItems,
  cuisineSectionCopy,
  getAdjacentThemeIds,
  menuHeroCopy,
  onePlateCopy,
  thematicMenuItems,
  thematicSectionCopy,
} from "./menu-data.ts";
import { menuEventMedia, menuFoodMedia, menuMedia } from "./menu-media.ts";
import {
  getActivePlateStageIndex,
  getPlateTimelineState,
  getProgressForPlateStage,
  PLATE_STAGES,
} from "./plate-animation.ts";

const PUBLIC_ROOT = path.resolve(process.cwd(), "public");

test("Menu Hero and section headings match editorial brief specifications", () => {
  assert.equal(menuHeroCopy.eyebrow, "DIAMOND / THE MENU");
  assert.equal(menuHeroCopy.headline, "A world of flavours. Countless ways to celebrate.");
  assert.equal(cuisineSectionCopy.eyebrow, "01 / THE CUISINE COLLECTION");
  assert.equal(cuisineSectionCopy.headline, "A World of Flavours");
  assert.equal(thematicSectionCopy.eyebrow, "02 / THEMATIC EXPERIENCES");
  assert.equal(thematicSectionCopy.headline, "Step into a world of its own.");
  assert.equal(onePlateCopy.eyebrow, "03 / BEHIND EVERY PLATE");
  assert.equal(onePlateCopy.headline, "One plate. Many hands.");
  assert.equal(
    onePlateCopy.closingLine,
    "Every finished plate carries the discipline of the entire kitchen.",
  );

  const menuRouteSrc = fs.readFileSync(path.resolve(process.cwd(), "src/routes/menu.tsx"), "utf8");
  const cuisinesPos = menuRouteSrc.indexOf("<CuisineCollectionSection");
  const thematicPos = menuRouteSrc.indexOf("<ThematicMenusSection");
  assert.ok(
    cuisinesPos > 0 && thematicPos > cuisinesPos,
    "CuisineCollectionSection must render before ThematicMenusSection on /menu",
  );
});

test("Thematic Experiences lists all 11 required themes in exact order", () => {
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
  assert.equal(thematicMenuItems.length, 11);
  assert.deepEqual(
    thematicMenuItems.map((t) => t.title),
    expectedTitles,
  );

  // Every theme must either have a verified official event photograph (NOT from /food/)
  // OR an explicit editorial typographic plate — never an empty placeholder or food cover.
  for (const theme of thematicMenuItems) {
    if (theme.eventImageKey) {
      const asset = menuEventMedia[theme.eventImageKey];
      assert.ok(asset, `Missing event asset for ${theme.title}`);
      assert.ok(
        !asset.src.includes("/official/food/"),
        `Theme ${theme.title} must not use a food close-up as its primary cover: ${asset.src}`,
      );
    } else {
      assert.ok(
        theme.editorialPlate,
        `Theme ${theme.title} without official event photography must define an editorialPlate`,
      );
    }
  }
});

test("Cuisine Collection contains all 10 required categories with unique food imagery", () => {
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
    "Desserts and more",
  ];
  assert.equal(cuisineCollectionItems.length, 10);
  assert.deepEqual(
    cuisineCollectionItems.map((c) => c.title),
    expectedCuisines,
  );

  const usedSrcs = new Set<string>();
  for (const cuisine of cuisineCollectionItems) {
    const asset = menuFoodMedia[cuisine.imageKey];
    assert.ok(asset, `Missing food asset for ${cuisine.title}`);
    assert.ok(
      asset.src.includes("/official/food/") ||
        asset.src.startsWith("https://lh3.googleusercontent.com/d/"),
      `Cuisine ${cuisine.title} must use official food photography: ${asset.src}`,
    );
    assert.ok(
      !usedSrcs.has(asset.src),
      `Duplicate cuisine image detected for ${cuisine.title}: ${asset.src}`,
    );
    usedSrcs.add(asset.src);
  }
});

test("Every referenced /menu media asset is either an existing public/ file or verified Google Drive URL", () => {
  const gallerySource = fs.readFileSync(
    path.resolve(process.cwd(), "src/lib/gallery-data.ts"),
    "utf8",
  );
  for (const [key, asset] of Object.entries(menuMedia)) {
    if (asset.src.startsWith("https://lh3.googleusercontent.com/d/")) {
      assert.ok(
        gallerySource.includes(asset.src),
        `Drive asset "${key}" is not present in verified gallery-data.ts: ${asset.src}`,
      );
      continue;
    }
    const rel = asset.src.replace(/^\//, "");
    const abs = path.join(PUBLIC_ROOT, rel);
    assert.ok(fs.existsSync(abs), `Media asset "${key}" missing on disk at ${abs}`);
  }
});

test("Adjacent theme navigation wraps cleanly across all 11 themes", () => {
  const first = getAdjacentThemeIds("temples-of-india");
  assert.deepEqual(first, { prevId: "cherry-blossom", nextId: "victorian" });
  const last = getAdjacentThemeIds("cherry-blossom");
  assert.deepEqual(last, { prevId: "seoul-to-soul", nextId: "temples-of-india" });
  assert.equal(getAdjacentThemeIds("unknown-id"), null);
});

test("One Plate, Many Hands defines exact 6 continuous stages", () => {
  assert.equal(PLATE_STAGES.length, 6);
  assert.deepEqual(
    PLATE_STAGES.map((s) => `${s.number} ${s.label}`),
    [
      "01 EMPTY PLATE",
      "02 FIRST HAND",
      "03 SECOND HAND",
      "04 THIRD HAND",
      "05 ADDITIONAL HANDS",
      "06 COMPLETED PLATE",
    ],
  );
  assert.deepEqual(
    PLATE_STAGES.map((s) => s.caption),
    [
      "It starts with an empty plate.",
      "The first hand sets the foundation.",
      "Another hand brings the next element.",
      "Different skills find their place.",
      "Every detail adds to the whole.",
      "One finished plate. Many hands behind it.",
    ],
  );
});

test("getPlateTimelineState enforces continuous, reversible plating physics invariants", () => {
  // Stage 1: Start of sequence must be a completely empty plate with zero hands visible.
  const start = getPlateTimelineState(0);
  assert.equal(start.activeStageIndex, 0);
  assert.equal(start.visibleHandsCount, 0);
  assert.equal(start.placedElementsCount, 0);

  // Stage 2..5: Each intermediate stage brings active chef hands over the plate & builds layers monotonically.
  let prevPlaced = 0;
  for (let stageIdx = 1; stageIdx <= 4; stageIdx++) {
    const targetP = getProgressForPlateStage(stageIdx);
    const state = getPlateTimelineState(targetP);
    assert.equal(state.activeStageIndex, stageIdx, `Expected stage ${stageIdx} at p=${targetP}`);
    assert.ok(
      state.visibleHandsCount >= 1,
      `Expected at least one chef hand visible during stage ${stageIdx}`,
    );
    assert.ok(
      state.placedElementsCount >= prevPlaced,
      `Placed elements should increase monotonically through stage ${stageIdx}`,
    );
    prevPlaced = state.placedElementsCount;
  }

  // Stage 6: End of sequence has ALL hands withdrawn cleanly and ALL culinary elements fully settled.
  const end = getPlateTimelineState(1);
  assert.equal(end.activeStageIndex, 5);
  assert.equal(end.visibleHandsCount, 0);
  assert.equal(end.placedElementsCount, 9);
  for (const [name, val] of Object.entries(end.dishElements)) {
    assert.equal(val, 1, `Dish element "${name}" must be fully settled (1) at completion`);
  }
  assert.equal(end.closingOpacity, 1);

  // Reversibility check: scrubbing forward and back to the same progress produces identical state.
  const forwardMid = getPlateTimelineState(0.58);
  const backwardMid = getPlateTimelineState(0.58);
  assert.deepEqual(forwardMid, backwardMid);

  // Clamping & NaN safety.
  assert.equal(getActivePlateStageIndex(-5), 0);
  assert.equal(getActivePlateStageIndex(99), 5);
  assert.equal(getPlateTimelineState(Number.NaN).activeStageIndex, 0);
});
