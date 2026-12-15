import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import {
  beginning,
  centralDDepth,
  centralDInterpolatedTransform,
  centralDPaths,
  centralDTransform,
  communityGatheringsGroup,
  communityMoments,
  communityOrganisations,
  expansion,
  familyNames,
  founderProfiles,
  fourDActive,
  fourDContinuousWeights,
  fourDIdeas,
  fourDPhase,
  fourDStage,
  houseTimeline,
  matunga,
} from "./house-story";
import { fourDs } from "./pages-content";

test("Legacy keeps the exact 11-milestone sequence including bridge years 1988, 1996, and 2005", () => {
  assert.deepEqual(
    houseTimeline.map((entry) => entry.date),
    [
      "1981",
      "1988",
      "1992",
      "1996",
      "2005",
      "2009",
      "2010 onwards",
      "2012",
      "2015",
      "2016",
      "Today",
    ],
  );
  assert.deepEqual(
    houseTimeline.filter((entry) => entry.tier === "major").map((entry) => entry.date),
    ["1981", "1992", "2009", "Today"],
  );
  assert.deepEqual(
    houseTimeline.filter((entry) => entry.tier === "narrative").map((entry) => entry.date),
    ["1988", "1996", "2005"],
  );
  assert.deepEqual(
    houseTimeline.filter((entry) => entry.tier === "venue").map((entry) => entry.date),
    ["2010 onwards", "2012", "2015", "2016"],
  );
});

test("Every Legacy milestone photograph is a verified official asset and historical milestones without photos carry archival/bridge notes", () => {
  const galleryDataTs = fs.readFileSync(
    path.join(process.cwd(), "src/lib/gallery-data.ts"),
    "utf8",
  );
  const withImages = houseTimeline.filter((entry) => entry.image);
  const withoutImages = houseTimeline.filter((entry) => !entry.image);
  assert.ok(
    withImages.length >= 6,
    `Expected >= 6 authentic photographs, got ${withImages.length}`,
  );
  for (const entry of withImages) {
    const src = entry.image!.src;
    if (src.startsWith("https://lh3.googleusercontent.com/d/")) {
      assert.ok(galleryDataTs.includes(src), `Drive URL missing from gallery-data.ts: ${src}`);
    } else {
      assert.ok(src.startsWith("/images/"), `Expected official /images/ path, got ${src}`);
      const filePath = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
      assert.ok(fs.existsSync(filePath), `Missing image asset on disk: ${filePath}`);
    }
  }
  for (const entry of withoutImages) {
    assert.ok(
      Boolean(entry.archivalNote || entry.bridgeNote),
      `Expected archivalNote or bridgeNote on typographic milestone ${entry.date}`,
    );
  }
  const gatheringSrc = communityGatheringsGroup.image.src;
  if (gatheringSrc.startsWith("https://lh3.googleusercontent.com/d/")) {
    assert.ok(
      galleryDataTs.includes(gatheringSrc),
      `Drive URL missing from gallery-data.ts: ${gatheringSrc}`,
    );
  } else {
    const gatheringImgPath = path.join(
      process.cwd(),
      "public",
      gatheringSrc.replace(/^\/+/, ""),
    );
    assert.ok(
      fs.existsSync(gatheringImgPath),
      `Missing Community gatherings photo: ${gatheringImgPath}`,
    );
  }
});

test("Approved founder profiles and House facts remain untouched", () => {
  assert.deepEqual(
    founderProfiles.map(({ name, designation }) => [name, designation]),
    [
      ["Rajesh Shah", "Founder"],
      ["Viral Shah", "Leadership"],
      ["Jimit Shah", "Leadership"],
    ],
  );
  assert.deepEqual(
    founderProfiles.map(({ portrait, biography, linkedin }) => [portrait, biography, linkedin]),
    [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ],
  );
  assert.equal(beginning.date, "1981");
  assert.equal("date" in matunga, false);
  assert.deepEqual(familyNames, ["Rajesh Shah", "Viral Shah", "Jimit Shah"]);
  assert.equal(expansion.length, 6);
});

test("Four Ds start composed, emerge each central D sequentially on scroll, and settle back whole", () => {
  assert.deepEqual(
    fourDIdeas.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(
    fourDs.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(centralDPaths, { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 });

  // 6-phase scroll sequence: intro -> 0 -> 1 -> 2 -> 3 -> resolved
  assert.deepEqual([0.02, 0.2, 0.38, 0.58, 0.76, 0.94].map(fourDPhase), [
    "intro",
    0,
    1,
    2,
    3,
    "resolved",
  ]);
  assert.deepEqual(
    [0, 0.35, 0.6, 0.85, 1, 0.6, 0.35, 0].map(fourDActive),
    [0, 1, 2, 3, 3, 2, 1, 0],
  );
  assert.deepEqual([0.18, 0.38, 0.58, 0.76, 0.94].map(fourDStage), [0, 1, 2, 3, 4]);

  // Composed start & composed end both have all 4 weights at 0 and full resting opacity 1
  assert.deepEqual(fourDContinuousWeights(0), [0, 0, 0, 0]);
  assert.deepEqual(fourDContinuousWeights(1), [0, 0, 0, 0]);
  [0, 1, 2, 3].forEach((idx) => {
    const rest = centralDInterpolatedTransform(idx, 0, 0);
    assert.deepEqual(rest, { scale: 1, tx: 0, ty: 0, opacity: 1, highlight: 0 });
  });

  // At each D's midpoint, only that D reaches weight 1.0 (scale 1.32, non-zero offset) while others stay subdued (~0.36)
  const midpoints = [0.195, 0.385, 0.575, 0.765];
  midpoints.forEach((p, active) => {
    const weights = fourDContinuousWeights(p);
    assert.equal(weights[active], 1);
    const maxWeight = Math.max(...weights);
    weights.forEach((w, idx) => {
      const t = centralDInterpolatedTransform(idx, w, maxWeight);
      if (idx === active) {
        assert.equal(t.scale, 1.32);
        assert.equal(t.opacity, 1);
        assert.ok(t.tx !== 0 || t.ty !== 0);
      } else {
        assert.equal(w, 0);
        assert.equal(t.scale, 1);
        assert.equal(t.tx, 0);
        assert.equal(t.ty, 0);
        assert.ok(t.opacity > 0.3 && t.opacity < 0.45);
      }
    });
  });

  for (let active = 0; active < 4; active++) {
    assert.deepEqual(
      [0, 1, 2, 3].map((i) => centralDDepth(i, active)),
      [0, 1, 2, 3].map((i) => (i === active ? 0.16 : 0)),
    );
    const resolved = centralDTransform(active, 4);
    assert.deepEqual(resolved, { scale: 1, tx: 0, ty: 0, highlighted: true, resolved: true });
  }
});

test("Community & CSR strictly separates relief from gatherings, flags unconfirmed figures, and keeps all 9 exact organisations", () => {
  assert.equal(communityMoments.length, 4);
  const relief = communityMoments.filter((m) => m.group === "relief");
  const gatherings = communityMoments.filter((m) => m.group === "gathering");
  assert.deepEqual(
    relief.map((m) => m.title),
    ["Kutch Earthquake Relief", "Mumbai Police — Ganpati Visarjan"],
  );
  assert.deepEqual(
    gatherings.map((m) => m.title),
    ["Varshitap Parna", "Bal Rajeshwar Mandir Centenary"],
  );

  // Kutch has no unverified count; Mumbai Police 25,000 & Bal Rajeshwar ~45,000 are explicitly flagged for confirmation
  assert.equal(relief[0]?.figure, undefined);
  assert.equal(relief[1]?.figure, "25,000 meal boxes");
  assert.ok(relief[1]?.confirmationNote?.toLowerCase().includes("confirmation"));
  assert.equal(gatherings[0]?.figure, "Approx. 12,000 guests");
  assert.equal(gatherings[0]?.confirmationNote, undefined);
  assert.equal(gatherings[1]?.figure, "Approx. 45,000 attendance");
  assert.ok(gatherings[1]?.confirmationNote?.toLowerCase().includes("confirmation"));

  assert.equal(communityOrganisations.length, 9);
  assert.deepEqual(
    communityOrganisations.map((o) => [o.index, o.name, o.location]),
    [
      ["01", "Gogari Samaj", "Mumbai / Mulund"],
      ["02", "Lohana Samaj", "Mulund"],
      ["03", "Wagad Samaj", "Thane"],
      ["04", "Lions Club", "Mulund"],
      ["05", "Sorath Visa Shrimali Jain Samaj", null],
      ["06", "Jain Social Group", "Matunga"],
      ["07", "Ekta Group", "Mulund"],
      ["08", "Jain Social Group", "Mulund"],
      ["09", "Shreyaskar Ghoghari Parivar", "Mulund"],
    ],
  );
});
