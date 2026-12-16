import assert from "node:assert/strict";
import test from "node:test";
import {
  clampFlowProgress,
  computeSteppedSerpentineFraction,
  experienceDifferentiators,
  experienceDifferentiatorsIntro,
  experienceFlowIntro,
  experienceFlowStages,
  experienceHero,
  experienceSenseBands,
  experienceSensesIntro,
  experienceSixthSense,
  getAllExperienceMediaKeys,
  getDifferentiatorsForStage,
  getNextAccordionIndex,
  getSerpentineFlowState,
} from "./experience-data.ts";

test("preserves all exact approved Experience headlines and Sixth Sense identity", () => {
  assert.equal(experienceHero.headlineLines.join(" "), "The work behind the moment.");
  assert.equal(experienceFlowIntro.headlineLines.join(" "), "Six stages. One continuous service.");
  assert.equal(
    experienceDifferentiatorsIntro.headlineLines.join(" "),
    "The difference is in how the parts come together.",
  );
  assert.equal(
    experienceSensesIntro.headlineLines.join(" "),
    "An occasion is experienced, not just served.",
  );
  assert.equal(experienceSixthSense.hindi, "अंतर्बोध");
  assert.equal(experienceSixthSense.englishLabel, "THE DIAMOND INSTINCT");
  assert.equal(experienceSixthSense.headline, "Knowing what the moment needs.");
  assert.equal(experienceSixthSense.enquiryHeadline, "Every occasion begins with a conversation.");
});

test("defines exact 3-row serpentine flow order: Row 1 L->R, Row 2 R->L, Row 3 L->R", () => {
  assert.equal(experienceFlowStages.length, 6);
  const [s1, s2, s3, s4, s5, s6] = experienceFlowStages;

  // Row 1: left to right (01 < 02)
  assert.equal(s1!.row, 1);
  assert.equal(s2!.row, 1);
  assert.ok(s1!.nodeX < s2!.nodeX);

  // Row 2: right to left (03 > 04)
  assert.equal(s3!.row, 2);
  assert.equal(s4!.row, 2);
  assert.ok(s3!.nodeX > s4!.nodeX);

  // Row 3: left to right (05 < 06)
  assert.equal(s5!.row, 3);
  assert.equal(s6!.row, 3);
  assert.ok(s5!.nodeX < s6!.nodeX);

  // Path fractions strictly ascend from 01 to 06
  for (let i = 1; i < experienceFlowStages.length; i += 1) {
    assert.ok(experienceFlowStages[i]!.pathFraction > experienceFlowStages[i - 1]!.pathFraction);
  }
});

test("maps scroll progress cleanly to serpentine checkpoint activation and completion", () => {
  assert.equal(clampFlowProgress(-1), 0);
  assert.equal(clampFlowProgress(2), 1);

  assert.deepEqual(getSerpentineFlowState(0), { reachedCount: 1, activeIndex: 0, completed: false });
  assert.deepEqual(getSerpentineFlowState(0.24), {
    reachedCount: 2,
    activeIndex: 1,
    completed: false,
  });
  assert.deepEqual(getSerpentineFlowState(0.42), {
    reachedCount: 3,
    activeIndex: 2,
    completed: false,
  });
  assert.deepEqual(getSerpentineFlowState(0.59), {
    reachedCount: 4,
    activeIndex: 3,
    completed: false,
  });
  assert.deepEqual(getSerpentineFlowState(0.78), {
    reachedCount: 5,
    activeIndex: 4,
    completed: false,
  });
  assert.deepEqual(getSerpentineFlowState(1), {
    reachedCount: 6,
    activeIndex: 5,
    completed: true,
  });
});

test("defines 7 differentiators in strict chronological 01..07 order with keyboard navigation math", () => {
  assert.equal(experienceDifferentiators.length, 7);
  assert.deepEqual(
    experienceDifferentiators.map((d) => d.number),
    ["01", "02", "03", "04", "05", "06", "07"],
  );
  assert.equal(experienceDifferentiators[0]!.headline, "More than one way to reach the table.");

  assert.equal(getNextAccordionIndex(0, "ArrowDown", 7), 1);
  assert.equal(getNextAccordionIndex(6, "ArrowDown", 7), 0);
  assert.equal(getNextAccordionIndex(0, "ArrowUp", 7), 6);
  assert.equal(getNextAccordionIndex(3, "Home", 7), 0);
  assert.equal(getNextAccordionIndex(3, "End", 7), 6);
  assert.equal(getNextAccordionIndex(2, "Tab", 7), null);
});

test("defines 5 alternating sensory bands with exact Hindi Unicode and panel tones", () => {
  assert.equal(experienceSenseBands.length, 5);
  assert.deepEqual(
    experienceSenseBands.map((s) => s.hindi),
    ["दृष्टि", "ध्वनि", "सुगंध", "स्वाद", "स्पर्श"],
  );
  assert.deepEqual(
    experienceSenseBands.map((s) => s.imageSide),
    ["right", "left", "right", "left", "right"],
  );
  assert.deepEqual(
    experienceSenseBands.map((s) => s.panelTone),
    ["deep-charcoal", "ochre", "charcoal", "olive", "deep-charcoal"],
  );
});

test("uses 20 completely unique media keys with zero duplication across the entire page", () => {
  const keys = getAllExperienceMediaKeys();
  assert.equal(keys.length, 20);
  assert.equal(new Set(keys).size, 20);
});

test("computeSteppedSerpentineFraction glides monotonically and pauses cleanly at all 6 checkpoints", () => {
  assert.equal(computeSteppedSerpentineFraction(0).pathFraction, 0);
  assert.equal(computeSteppedSerpentineFraction(1).pathFraction, 1);

  const visitedDwells = new Set<number>();
  let prevFraction = -1;

  for (let step = 0; step <= 200; step += 1) {
    const raw = step / 200;
    const result = computeSteppedSerpentineFraction(raw);
    assert.ok(
      result.pathFraction >= prevFraction - 1e-9,
      `Expected monotonic pathFraction at raw=${raw}: got ${result.pathFraction} < ${prevFraction}`,
    );
    if (result.dwellingIndex !== null) {
      visitedDwells.add(result.dwellingIndex);
    }
    prevFraction = result.pathFraction;
  }

  assert.deepEqual([...visitedDwells].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5]);
});

test("integrates all 7 Diamond differentiators across the 6 flow stages without omissions", () => {
  const integratedIds = experienceFlowStages.flatMap((stage) =>
    getDifferentiatorsForStage(stage.id).map((item) => item.id),
  );
  assert.equal(integratedIds.length, 7);
  assert.equal(new Set(integratedIds).size, 7);

  const stageThreeItems = getDifferentiatorsForStage("the-table");
  assert.ok(stageThreeItems.some((item) => item.linkTo === "/menu"));
});
