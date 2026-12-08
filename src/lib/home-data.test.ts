import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DRIVE_PHOTOS } from "./drive-highlights";
import {
  HOME_EVENT_CITIES,
  HOME_GALLERY_SHOTS,
  HOME_SIGNATURE_OFFERINGS,
  HOME_VENUE_CATEGORIES,
} from "./home-data";

const rootDir = process.cwd();
const indexTsx = fs.readFileSync(path.join(rootDir, "src/routes/index.tsx"), "utf8");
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

test("homepage moving gallery has 14 visually distinct official Drive photographs across 2 balanced rows", () => {
  assert.equal(HOME_GALLERY_SHOTS.length, 14);
  const paths = new Set(HOME_GALLERY_SHOTS.map((s) => s.image));
  assert.equal(paths.size, 14, "All 14 moving gallery photographs must be unique");

  const row1 = HOME_GALLERY_SHOTS.filter((s) => s.row === 1);
  const row2 = HOME_GALLERY_SHOTS.filter((s) => s.row === 2);
  assert.equal(row1.length, 7);
  assert.equal(row2.length, 7);

  for (const shot of HOME_GALLERY_SHOTS) {
    assertValidOfficialMedia(shot.image, `HOME_GALLERY_SHOTS[${shot.index}]`);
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

test("venue & destination showcase displays exact confirmed venues and 7 cities", () => {
  assert.equal(HOME_VENUE_CATEGORIES.length, 3);
  const [empanelled, hotels, beyond] = HOME_VENUE_CATEGORIES;

  assert.deepEqual(empanelled?.locations, [
    "Asian Banquets, Bhandup West",
    "Adara Banquets, The Thane Club, Thane",
    "Samarambh Lawn and Banquets, Ovala",
    "Welcome Lawns & Banquet, Owala",
  ]);
  assert.deepEqual(hotels?.locations, [
    "The Westin Mumbai Powai Lake",
    "Hotel Sahara Star",
    "JW Marriott Mumbai",
  ]);
  assert.deepEqual(beyond?.locations, [
    "Bombay Exhibition Centre, NESCO",
    "NSCI, Worli",
    "Royal Western India Turf Club, Mahalaxmi",
    "Parsi Gymkhana",
    "Andheri Sports Complex",
    "Aamby Valley City, Lonavala",
    "Suraj Water Park",
    "Shangrila Resort",
    "Aayush Resort",
  ]);
  assert.deepEqual(HOME_EVENT_CITIES, [
    "Delhi",
    "Jaipur",
    "Jodhpur",
    "Udaipur",
    "Indore",
    "Mumbai",
    "Bengaluru",
  ]);

  for (const cat of HOME_VENUE_CATEGORIES) {
    assertValidOfficialMedia(cat.image, `HOME_VENUE_CATEGORIES[${cat.id}]`);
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

test("homepage omits duplicate About Diamond, hotel logo marquee, and unverified testimonial placeholders", () => {
  assert.equal(indexTsx.includes("Four decades."), false);
  assert.equal(indexTsx.includes("Venue relationships pending confirmation"), false);
  assert.equal(indexTsx.includes("WHAT OUR"), false);
  assert.equal(indexTsx.includes("Google · not yet verified"), false);
  assert.equal(indexTsx.includes("venue-marquee"), false);
  assert.equal(indexTsx.includes("TestimonialCarousel"), false);
});

test("global footer omits placeholder text, fake contact channels, and giant decorative wordmark", () => {
  assert.equal(siteTsx.includes("Contact channels pending confirmation"), false);
  assert.equal(siteTsx.includes("text-[clamp(5.2rem,15vw,15rem)]"), false);
  assert.ok(siteTsx.includes("Food, people and the details that bring them together."));
  assert.ok(siteTsx.includes("© 2026 Diamond Hospitality"));
});
