import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  HOME_EVENT_CITIES,
  HOME_GALLERY_SHOTS,
  HOME_SIGNATURE_OFFERINGS,
  HOME_VENUE_CATEGORIES,
} from "./home-data";

const rootDir = process.cwd();
const indexTsx = fs.readFileSync(path.join(rootDir, "src/routes/index.tsx"), "utf8");
const siteTsx = fs.readFileSync(path.join(rootDir, "src/components/site.tsx"), "utf8");

test("homepage gallery has 6 visually distinct official images that exist on disk", () => {
  assert.equal(HOME_GALLERY_SHOTS.length, 6);
  const paths = new Set(HOME_GALLERY_SHOTS.map((s) => s.image));
  assert.equal(paths.size, 6, "All 6 gallery photographs must be unique");

  for (const shot of HOME_GALLERY_SHOTS) {
    assert.equal(/shutterstock/i.test(shot.image), false);
    const diskPath = path.join(rootDir, "public", shot.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing gallery image on disk: ${shot.image}`);
  }
});

test("signature offerings contain the 6 confirmed entries and verified images", () => {
  assert.deepEqual(
    HOME_SIGNATURE_OFFERINGS.map((o) => o.title),
    [
      "Catering",
      "Venue Booking",
      "Tie-ups with 5-Star Hotels",
      "Artisan Mithai",
      "Tailored Menu",
      "Destination",
    ]
  );

  for (const item of HOME_SIGNATURE_OFFERINGS) {
    const diskPath = path.join(rootDir, "public", item.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing offering image on disk: ${item.image}`);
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
    const diskPath = path.join(rootDir, "public", cat.image.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing venue category image: ${cat.image}`);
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
