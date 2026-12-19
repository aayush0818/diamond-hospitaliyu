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
  FOUR_D_SPOTLIGHT_SCALE,
  fourDActive,
  fourDContinuousWeights,
  fourDIdeas,
  fourDPhase,
  fourDStage,
  houseEpochs,
  houseTimeline,
  matunga,
} from "./house-story";
import { fourDs } from "./pages-content";

test("Legacy condenses chronology into 4 curated Epochs with verified hospitality photography", () => {
  assert.equal(houseEpochs.length, 4);
  assert.deepEqual(
    houseEpochs.map((e) => [e.numeral, e.era]),
    [
      ["I", "1981"],
      ["II", "1992–2000s"],
      ["III", "2010s"],
      ["IV", "Today"],
    ],
  );
  assert.equal(houseTimeline.length, 4);

  const galleryDataTs = fs.readFileSync(
    path.join(process.cwd(), "src/lib/gallery-data.ts"),
    "utf8",
  );
  for (const epoch of houseEpochs) {
    const src = epoch.image.src;
    if (src.startsWith("https://lh3.googleusercontent.com/d/")) {
      assert.ok(galleryDataTs.includes(src), `Drive URL missing from gallery-data.ts: ${src}`);
    } else {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
      assert.ok(fs.existsSync(filePath), `Missing image asset on disk: ${filePath}`);
    }
    // Ensure corporate empty-chair / Sahara atrium / Samarambh / chef mask plates are removed
    assert.ok(!src.includes("sahara-star-atrium"), "Empty Sahara Star atrium must stay excluded");
    assert.ok(!src.includes("asian-01"), "Empty banquet chairs photo must stay excluded");
    assert.ok(!src.includes("adara-02"), "Stage setup photo must stay excluded");
  }

  const gatheringSrc = communityGatheringsGroup.image.src;
  assert.ok(
    galleryDataTs.includes(gatheringSrc),
    `Drive URL missing from gallery-data.ts: ${gatheringSrc}`,
  );
});

test("Stewardship founder profiles carry authentic titles & concise roles while keeping nullable media", () => {
  assert.deepEqual(
    founderProfiles.map(({ name, designation }) => [name, designation]),
    [
      ["Rajesh Shah", "Founding Custodian · Est. 1981"],
      ["Viral Shah", "Bespoke Gatherings & Operations"],
      ["Jimit Shah", "Culinary Innovation & Repertoire"],
    ],
  );
  for (const profile of founderProfiles) {
    assert.equal(profile.portrait, null);
    assert.equal(profile.linkedin, null);
    assert.ok(profile.biography && profile.biography.length > 20);
  }
  assert.equal(beginning.date, "1981");
  assert.equal("date" in matunga, false);
  assert.deepEqual(familyNames, ["Rajesh Shah", "Viral Shah", "Jimit Shah"]);
  assert.equal(expansion.length, 6);
});

test("Four Ds start composed, expand each central D to 2.35x at exact emblem center while outer dims to 12%", () => {
  assert.deepEqual(
    fourDIdeas.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(
    fourDs.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(centralDPaths, { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 });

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

  assert.deepEqual(fourDContinuousWeights(0), [0, 0, 0, 0]);
  assert.deepEqual(fourDContinuousWeights(1), [0, 0, 0, 0]);
  [0, 1, 2, 3].forEach((idx) => {
    const rest = centralDInterpolatedTransform(idx, 0, 0);
    assert.deepEqual(rest, { scale: 1, tx: 0, ty: 0, opacity: 1, highlight: 0 });
  });

  const midpoints = [0.195, 0.385, 0.575, 0.765];
  midpoints.forEach((p, active) => {
    const weights = fourDContinuousWeights(p);
    assert.equal(weights[active], 1);
    const maxWeight = Math.max(...weights);
    weights.forEach((w, idx) => {
      const t = centralDInterpolatedTransform(idx, w, maxWeight);
      if (idx === active) {
        assert.equal(t.scale, FOUR_D_SPOTLIGHT_SCALE);
        assert.ok(t.scale >= 2.2 && t.scale <= 2.5);
        assert.equal(t.opacity, 1);
        assert.ok(t.tx !== 0 || t.ty !== 0);
      } else {
        assert.equal(w, 0);
        assert.equal(t.scale, 1);
        assert.equal(t.tx, 0);
        assert.equal(t.ty, 0);
        assert.ok(Math.abs(t.opacity - 0.12) < 0.001);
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

  assert.equal(relief[0]?.figure, undefined);
  assert.equal(relief[1]?.figure, "25,000 meal boxes");
  assert.ok(relief[1]?.confirmationNote?.toLowerCase().includes("confirmation"));
  assert.equal(gatherings[0]?.figure, "Approx. 12,000 guests");
  assert.equal(gatherings[0]?.confirmationNote, undefined);
  assert.equal(gatherings[1]?.figure, "Approx. 45,000 attendance");
  assert.ok(gatherings[1]?.confirmationNote?.toLowerCase().includes("confirmation"));

  for (const m of communityMoments) {
    assert.ok(m.mobileYear.length > 0 && m.mobileCopy.length > 0);
  }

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
