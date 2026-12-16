import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildVenueEnquirySearch,
  countOtherLocations,
  EMPANELLED_VENUES,
  FIVE_STAR_HOTELS,
  INDIA_EVENT_CITIES,
  OTHER_LOCATION_GROUPS,
  PARTNERSHIP_REASONS,
  stepLightboxIndex,
} from "./venues-data.ts";

describe("venues-data: empanelled venues", () => {
  it("lists the exact four empanelled venues in the required order", () => {
    assert.deepEqual(
      EMPANELLED_VENUES.map((v) => v.name),
      [
        "Asian Banquets",
        "Adara Banquets",
        "Samarambh Lawn and Banquets",
        "Welcome Lawns & Banquet",
      ],
    );
  });

  it("provides four distinct real venue photographs for every empanelled partner", () => {
    const allPaths = new Set<string>();
    for (const venue of EMPANELLED_VENUES) {
      assert.equal(venue.gallery.length, 4, `${venue.name} should have 4 gallery images`);
      for (const img of venue.gallery) {
        assert.ok(
          img.src.startsWith("/images/venues/empanelled/"),
          `${img.id} should be a curated empanelled venue image`,
        );
        assert.equal(allPaths.has(img.src), false, `Duplicate gallery image: ${img.src}`);
        allPaths.add(img.src);
      }
    }
    assert.equal(allPaths.size, 16);
  });

  it("omits unconfirmed numerical capacities for Adara Banquets and Welcome Lawns", () => {
    const adara = EMPANELLED_VENUES.find((v) => v.id === "adara-banquets");
    const welcome = EMPANELLED_VENUES.find((v) => v.id === "welcome-lawns");
    assert.ok(adara && welcome);

    for (const fact of adara.facts) {
      assert.equal(
        /guest|pax|capacity/i.test(fact.label) && /\d/.test(fact.value),
        false,
        "Adara must not publish unconfirmed guest capacity numbers",
      );
    }
    for (const fact of welcome.facts) {
      assert.equal(
        /\d/.test(fact.value),
        false,
        "Welcome Lawns must not publish unconfirmed numerical capacity",
      );
    }
  });

  it("lists all five Samarambh spaces without exclusivity claims and omits Google reviews for Asian Banquets", () => {
    const samarambh = EMPANELLED_VENUES.find((v) => v.id === "samarambh-lawn");
    const asian = EMPANELLED_VENUES.find((v) => v.id === "asian-banquets");
    assert.ok(samarambh && asian);

    assert.deepEqual(
      samarambh.facts.map((f) => f.label),
      ["Grand Lawn", "Royal Lawn", "Banquet Hall 1", "Banquet Hall 2", "The Tent"],
    );
    assert.equal(/exclusive/i.test(samarambh.description), false);
    assert.equal(/review|rating|google/i.test(asian.description), false);
  });
});

describe("venues-data: why venue partnerships matter", () => {
  it("contains exactly five partnership reasons numbered 01 to 05", () => {
    assert.equal(PARTNERSHIP_REASONS.length, 5);
    assert.deepEqual(
      PARTNERSHIP_REASONS.map((r) => r.number),
      ["01", "02", "03", "04", "05"],
    );
  });
});

describe("venues-data: selected five-star hotel venues", () => {
  it("lists exactly three hotels with Westin Powai former Renaissance note and no JW Juhu branch claim", () => {
    assert.deepEqual(
      FIVE_STAR_HOTELS.map((h) => h.name),
      ["The Westin Mumbai Powai Lake", "Hotel Sahara Star", "JW Marriott Mumbai"],
    );

    const westin = FIVE_STAR_HOTELS[0];
    assert.ok(westin);
    assert.match(westin.formerNameNote ?? "", /Hotel Renaissance/i);

    const jw = FIVE_STAR_HOTELS[2];
    assert.ok(jw);
    const jwText = [
      jw.name,
      jw.locationLabel,
      jw.description,
      ...jw.highlights,
      jw.websiteUrl,
    ].join(" ");
    assert.equal(
      /juhu/i.test(jwText),
      false,
      "JW Marriott must not assert Juhu branch until confirmed",
    );
  });
});

describe("venues-data: other selected event locations", () => {
  it("has four groups totalling 25 venues, integrating NESCO and preserving Chitarkut Ground", () => {
    assert.equal(OTHER_LOCATION_GROUPS.length, 4);
    assert.equal(countOtherLocations(), 25);

    const allNames = OTHER_LOCATION_GROUPS.flatMap((g) => g.venues.map((v) => v.name));
    assert.ok(allNames.includes("Bombay Exhibition Centre, NESCO"));
    assert.ok(allNames.includes("Chitarkut Ground"));
    assert.equal(
      allNames.some((n) => /tulip star|jupiter banquet|renaissance/i.test(n)),
      false,
      "Excluded legacy venues must not appear in Other Event Locations",
    );
  });
});

describe("venues-data: Diamond across India & helpers", () => {
  it("lists the exact seven Indian event cities with valid coordinates", () => {
    assert.deepEqual(
      INDIA_EVENT_CITIES.map((c) => c.name),
      ["Delhi", "Jaipur", "Jodhpur", "Udaipur", "Indore", "Mumbai", "Bengaluru"],
    );
    for (const city of INDIA_EVENT_CITIES) {
      assert.ok(city.lat >= 8 && city.lat <= 37);
      assert.ok(city.lon >= 68 && city.lon <= 97);
    }
  });

  it("wraps lightbox navigation cleanly across boundaries", () => {
    assert.equal(stepLightboxIndex(0, -1, 4), 3);
    assert.equal(stepLightboxIndex(3, 1, 4), 0);
    assert.equal(stepLightboxIndex(1, 1, 4), 2);
    assert.equal(stepLightboxIndex(0, 1, 0), 0);
  });

  it("builds a clean /contact occasion prefill search object", () => {
    assert.deepEqual(buildVenueEnquirySearch("Asian Banquets"), {
      occasion: "Venue enquiry — Asian Banquets",
    });
  });
});
