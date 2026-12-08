import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import {
  beginning,
  centralDDepth,
  centralDPaths,
  centralDTransform,
  communityMoments,
  communityOrganisations,
  expansion,
  familyNames,
  founderProfiles,
  fourDActive,
  fourDIdeas,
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

test("Every Legacy milestone photograph is a verified official asset", () => {
  const galleryDataTs = fs.readFileSync(
    path.join(process.cwd(), "src/lib/gallery-data.ts"),
    "utf8",
  );
  const withImages = houseTimeline.filter((entry) => entry.image);
  assert.ok(withImages.length >= 9);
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

test("Four Ds preserve exact concepts and animate only the active central D before resolving whole", () => {
  assert.deepEqual(
    fourDIdeas.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(
    fourDs.map((d) => d.name),
    ["Dish", "Detail", "Diversity", "Devotion"],
  );
  assert.deepEqual(centralDPaths, { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 });
  assert.deepEqual(
    [0, 0.35, 0.6, 0.85, 1, 0.6, 0.35, 0].map(fourDActive),
    [0, 1, 2, 3, 3, 2, 1, 0],
  );
  assert.deepEqual([0.05, 0.3, 0.55, 0.75, 0.92].map(fourDStage), [0, 1, 2, 3, 4]);

  for (let active = 0; active < 4; active++) {
    assert.deepEqual(
      [0, 1, 2, 3].map((i) => centralDDepth(i, active)),
      [0, 1, 2, 3].map((i) => (i === active ? 0.16 : 0)),
    );
    const transforms = [0, 1, 2, 3].map((i) => centralDTransform(i, active));
    transforms.forEach((t, idx) => {
      if (idx === active) {
        assert.equal(t.scale, 1.32);
        assert.equal(t.highlighted, true);
        assert.equal(t.resolved, false);
        assert.ok(t.tx !== 0 || t.ty !== 0);
      } else {
        assert.equal(t.scale, 1);
        assert.equal(t.tx, 0);
        assert.equal(t.ty, 0);
        assert.equal(t.highlighted, false);
      }
    });
  }

  // Final resolution returns all 4 Ds to resting positions together
  [0, 1, 2, 3].forEach((idx) => {
    const resolved = centralDTransform(idx, 4);
    assert.deepEqual(resolved, { scale: 1, tx: 0, ty: 0, highlighted: true, resolved: true });
  });
});

test("Community & Contribution includes all 4 exact moments and all 9 exact organisations", () => {
  assert.equal(communityMoments.length, 4);
  assert.equal(communityMoments[0]?.category, "Relief Support / Kutch");
  assert.equal(communityMoments[0]?.callout, undefined);
  assert.equal(communityMoments[1]?.callout, "25,000 Meal Boxes");
  assert.equal(communityMoments[2]?.callout, "12,000 Guests");
  assert.equal(communityMoments[3]?.callout, "100 Years of Bal Rajeshwar Mandir");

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
