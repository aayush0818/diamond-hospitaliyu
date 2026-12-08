import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DRIVE_PHOTOS } from "./drive-highlights";
import {
  HOME_ABOUT_COPY,
  HOME_EVENTS_SECTION,
  HOME_GALLERY_SECTION,
  HOME_GALLERY_SHOTS,
  HOME_HERO_COPY,
  HOME_RANGE_ITEMS,
  HOME_RANGE_SECTION,
  HOME_SIGNATURE_OFFERINGS,
  HOME_VENUES_SECTION,
  HOME_VENUE_LOGOS,
} from "./home-data";

const rootDir = process.cwd();
const indexTsx = fs.readFileSync(path.join(rootDir, "src/routes/index.tsx"), "utf8");
const homeScenesTsx = fs.readFileSync(path.join(rootDir, "src/components/home-scenes.tsx"), "utf8");
const homeRefinementsTsx = fs.readFileSync(
  path.join(rootDir, "src/components/home-refinements.tsx"),
  "utf8",
);
const siteTsx = fs.readFileSync(path.join(rootDir, "src/components/site.tsx"), "utf8");
const galleryDataTs = fs.readFileSync(path.join(rootDir, "src/lib/gallery-data.ts"), "utf8");

function assertValidOfficialMedia(src: string, label: string) {
  assert.equal(/shutterstock/i.test(src), false, `ShutterStock forbidden in ${label}: ${src}`);
  if (src.startsWith("https://lh3.googleusercontent.com/d/")) {
    assert.ok(
      galleryDataTs.includes(src),
      `Drive URL in ${label} must exist in official gallery-data.ts: ${src}`,
    );
    return;
  }
  const diskPath = path.join(rootDir, "public", src.replace(/^\/+/, ""));
  assert.ok(fs.existsSync(diskPath), `Missing official image on disk for ${label}: ${src}`);
}

test("all curated DRIVE_PHOTOS exist in official Drive archive or local archive directory", () => {
  for (const [key, src] of Object.entries(DRIVE_PHOTOS)) {
    assertValidOfficialMedia(src, `DRIVE_PHOTOS.${key}`);
  }
});

test("homepage hero and about copy match the approved editorial wording", () => {
  assert.equal(HOME_HERO_COPY.headlineLines.join(" "), "Catering with a sense of occasion.");
  assert.equal(
    HOME_HERO_COPY.supporting,
    "45+ years of bringing exceptional food and thoughtful service to life's most meaningful celebrations.",
  );

  assert.equal(
    HOME_ABOUT_COPY.headlineLines.join(" "),
    "More than four decades of food and family.",
  );
  assert.equal(HOME_ABOUT_COPY.paragraphs.length, 3);
  assert.ok(HOME_ABOUT_COPY.paragraphs[0].includes("Matunga"));
  assert.equal(HOME_ABOUT_COPY.closingLine, "More than four decades later, the story continues.");
});

test("homepage range section contains all 10 culinary directions in order with verified official food media", () => {
  assert.equal(HOME_RANGE_SECTION.eyebrow, "03 / THE RANGE");
  assert.equal(HOME_RANGE_SECTION.headlineLines.join(" "), "Ten culinary directions. One table.");
  assert.equal(homeScenesTsx.includes("Nine kitchens"), false);

  assert.deepEqual(
    HOME_RANGE_ITEMS.map((item) => item.name),
    [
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
    ],
  );

  for (const item of HOME_RANGE_ITEMS) {
    assertValidOfficialMedia(item.image, `HOME_RANGE_ITEMS[${item.name}]`);
  }
});

test("homepage gallery section uses a clean 6-photo symmetrical grid without marquee or pause controls", () => {
  assert.equal(HOME_GALLERY_SECTION.eyebrow, "04 / GALLERY");
  assert.equal(HOME_GALLERY_SECTION.headline, "A glimpse of Diamond.");
  assert.equal(
    HOME_GALLERY_SECTION.supporting,
    "Food, settings and moments from the celebrations we bring together.",
  );
  assert.equal(HOME_GALLERY_SHOTS.length, 6);
  assert.deepEqual(
    HOME_GALLERY_SHOTS.map((shot) => shot.category),
    [
      "Weddings & Celebrations",
      "Evening Tablescapes",
      "Live Food Experiences",
      "Grand Receptions",
      "Hospitality & Service",
      "Food & Culinary Craft",
    ],
  );

  const uniqueImages = new Set(HOME_GALLERY_SHOTS.map((s) => s.image));
  assert.equal(uniqueImages.size, 6, "All 6 gallery photographs must be unique");

  for (const shot of HOME_GALLERY_SHOTS) {
    assertValidOfficialMedia(shot.image, `HOME_GALLERY_SHOTS[${shot.index}]`);
  }

  assert.equal(homeRefinementsTsx.includes("Pause motion"), false);
  assert.equal(homeRefinementsTsx.includes("Hover any frame to pause"), false);
  assert.equal(homeRefinementsTsx.includes("A little more to explore"), false);
});

test("homepage events section uses approved Events wording and all 6 attached photographs exist on disk", () => {
  assert.equal(HOME_EVENTS_SECTION.eyebrow, "05 / EVENTS");
  assert.equal(HOME_EVENTS_SECTION.headline, "Every event has its own rhythm.");
  assert.ok(HOME_EVENTS_SECTION.supporting.includes("Weddings, corporate gatherings"));

  const attached = [
    "/assets/aistudio/image_3346f9b0.png",
    "/assets/aistudio/image_3a2fce4c.png",
    "/assets/aistudio/image_2037001d.png",
    "/assets/aistudio/image_2356fdc0.png",
    "/assets/aistudio/image_81b10f2d.png",
    "/assets/aistudio/image_9083eaa9.png",
  ];
  for (const asset of attached) {
    assert.ok(indexTsx.includes(asset), `Homepage must reference attached event image ${asset}`);
    const diskPath = path.join(rootDir, "public", asset.replace(/^\/+/, ""));
    assert.ok(fs.existsSync(diskPath), `Attached event image missing on disk: ${asset}`);
  }
});

test("signature offerings contain the 6 confirmed entries and verified official or venue images", () => {
  assert.deepEqual(
    HOME_SIGNATURE_OFFERINGS.map((o) => o.title),
    [
      "Catering",
      "Venue Booking",
      "Tie-ups with 5-Star Hotels",
      "Artisan Mithai",
      "Tailored Menu",
      "Destination",
    ],
  );

  for (const item of HOME_SIGNATURE_OFFERINGS) {
    assertValidOfficialMedia(item.image, `HOME_SIGNATURE_OFFERINGS[${item.title}]`);
  }
});

test("homepage venue logo carousel includes all 13 confirmed venues and valid local official logo assets", () => {
  assert.equal(HOME_VENUES_SECTION.eyebrow, "07 / VENUES");
  assert.equal(HOME_VENUES_SECTION.headline, "Places Diamond has worked.");
  assert.equal(HOME_VENUE_LOGOS.length, 13);

  const adara = HOME_VENUE_LOGOS.find((v) => v.id === "adara-banquets");
  assert.equal(adara?.sublabel, "ADARA BANQUETS");

  for (const venue of HOME_VENUE_LOGOS) {
    if (venue.logo) {
      const diskPath = path.join(rootDir, "public", venue.logo.replace(/^\/+/, ""));
      assert.ok(fs.existsSync(diskPath), `Missing venue logo file on disk: ${venue.logo}`);
    }
  }
});

test("old legacy upload/placeholder photography is replaced across homepage and core inner pages", () => {
  const files = [
    "src/routes/index.tsx",
    "src/routes/house.tsx",
    "src/routes/table.food-map.tsx",
    "src/lib/event-images.ts",
    "src/lib/experience-media.ts",
    "src/lib/venues-media.ts",
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    assert.equal(content.includes("diamond-upload-"), false, `Legacy upload still in ${rel}`);
    assert.equal(
      content.includes("diamond-philosophy-upload"),
      false,
      `Legacy upload still in ${rel}`,
    );
    assert.equal(content.includes("diamond-hall.jpg"), false, `Legacy hall stock still in ${rel}`);
    assert.equal(content.includes("diamond-hero.jpg"), false, `Legacy hero stock still in ${rel}`);
    assert.equal(content.includes("range-jain.jpg"), false, `Legacy range stock still in ${rel}`);
  }
});

test("homepage omits duplicate About Diamond and unverified testimonial placeholders", () => {
  assert.equal(indexTsx.includes("Four decades."), false);
  assert.equal(indexTsx.includes("Venue relationships pending confirmation"), false);
  assert.equal(indexTsx.includes("WHAT OUR"), false);
  assert.equal(indexTsx.includes("Google · not yet verified"), false);
  assert.equal(indexTsx.includes("TestimonialCarousel"), false);
});

test("global footer omits placeholder text, fake contact channels, and giant decorative wordmark", () => {
  assert.equal(siteTsx.includes("Contact channels pending confirmation"), false);
  assert.equal(siteTsx.includes("text-[clamp(5.2rem,15vw,15rem)]"), false);
  assert.ok(siteTsx.includes("Food, people and the details that bring them together."));
  assert.ok(siteTsx.includes("© 2026 Diamond Hospitality"));
});
