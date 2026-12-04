import test from "node:test";
import assert from "node:assert/strict";
import {
  destinationsPageContent,
  eventCategories,
  eventsLandingCopy,
  getAdjacentCategories,
  getAdjacentOccasions,
  getCategoryBySlug,
  getOccasionBySlug,
  resolveContactPrefill,
  resolveLegacyCategoryRedirect,
  resolveLegacySubRedirect,
} from "./events-data";
import { cuisineCollectionItems } from "./menu-data";
import {
  categoryMenuLinks,
  corporateProgrammeTimeline,
  destinationPlanningPath,
  getOccasionPullQuote,
  getOccasionVisualConfig,
  largeScaleVenueFactors,
  occasionVisualConfigs,
  weddingJourneyDescriptors,
} from "./events-visuals";
import { getAllEventsTemplateModels } from "./events-template-model";

test("all 6 categories exist in exact prescribed order with plural destinations slug", () => {
  assert.deepEqual(
    eventCategories.map((c) => [c.number, c.slug, c.name]),
    [
      ["01", "weddings", "Weddings"],
      ["02", "corporate", "Corporate"],
      ["03", "private", "Private"],
      ["04", "community", "Community"],
      ["05", "large-scale", "Large Scale"],
      ["06", "destinations", "Destinations"],
    ],
  );
});

test("Weddings occasions strictly preserve fixed order and exclude removed legacy occasions", () => {
  const weddings = getCategoryBySlug("weddings");
  assert.ok(weddings);
  assert.deepEqual(
    weddings.occasions.map((o) => [o.number, o.slug, o.title]),
    [
      ["01", "engagement", "Engagement"],
      ["02", "mehendi", "Mehendi"],
      ["03", "haldi", "Haldi"],
      ["04", "sangeet", "Sangeet"],
      ["05", "wedding-ceremony", "Wedding Ceremony"],
      ["06", "reception", "Reception"],
    ],
  );

  // Adjacent navigation follows Engagement -> Mehendi -> Haldi -> Sangeet -> Wedding Ceremony -> Reception
  assert.equal(getAdjacentOccasions("weddings", "engagement").prev, null);
  assert.equal(getAdjacentOccasions("weddings", "engagement").next?.slug, "mehendi");
  assert.equal(getAdjacentOccasions("weddings", "mehendi").prev?.slug, "engagement");
  assert.equal(getAdjacentOccasions("weddings", "mehendi").next?.slug, "haldi");
  assert.equal(getAdjacentOccasions("weddings", "reception").prev?.slug, "wedding-ceremony");
  assert.equal(getAdjacentOccasions("weddings", "reception").next, null);
});

test("all category occasion lists match exact slugs and counts (27 total individual occasion pages)", () => {
  const slugsByCategory = Object.fromEntries(
    eventCategories.map((c) => [c.slug, c.occasions.map((o) => o.slug)]),
  );

  assert.deepEqual(slugsByCategory, {
    weddings: ["engagement", "mehendi", "haldi", "sangeet", "wedding-ceremony", "reception"],
    corporate: [
      "product-launches",
      "brand-activations",
      "annual-meets",
      "award-nights",
      "conferences",
      "town-halls",
      "boardroom-dinners",
      "team-celebrations",
      "institutional-gatherings",
    ],
    private: ["birthdays", "anniversaries", "baby-showers", "family-gatherings", "house-parties"],
    community: ["religious-cultural-gatherings", "community-feasts", "festival-gatherings"],
    "large-scale": ["exhibitions", "sports-events", "concerts", "festivals"],
    destinations: [],
  });

  const totalOccasions = eventCategories.reduce((sum, c) => sum + c.occasions.length, 0);
  assert.equal(totalOccasions, 27);
});

test("every occasion has distinct context copy, 3 considerations, food & service narrative, and gallery", () => {
  for (const category of eventCategories) {
    assert.ok(category.faqs.length >= 4, `${category.slug} must have FAQs`);
    for (const occasion of category.occasions) {
      const lookup = getOccasionBySlug(category.slug, occasion.slug);
      assert.ok(lookup, `Missing lookup for ${category.slug}/${occasion.slug}`);
      assert.equal(occasion.considerations.length, 3);
      assert.ok(occasion.galleryKeys.length >= 3);
      assert.notEqual(
        occasion.contextParagraphs[0],
        category.introParagraphs[0],
        `Context copy must not repeat category intro on ${occasion.slug}`,
      );
    }
  }
  assert.equal(destinationsPageContent.planningBand.length, 5);
  assert.equal(destinationsPageContent.briefSection.modules.length, 4);
  assert.equal(eventsLandingCopy.pillars.items.length, 3);
});

test("legacy routes redirect accurately and unknown slugs return null", () => {
  assert.equal(resolveLegacyCategoryRedirect("destination"), "/events/destinations");
  assert.equal(resolveLegacyCategoryRedirect("weddings"), null);
  assert.equal(resolveLegacyCategoryRedirect("unknown"), null);

  assert.equal(resolveLegacySubRedirect("weddings", "vidaai"), "/events/weddings");
  assert.equal(resolveLegacySubRedirect("weddings", "post-wedding-brunch"), "/events/weddings");
  assert.equal(
    resolveLegacySubRedirect("large-scale", "institutional-gatherings"),
    "/events/corporate/institutional-gatherings",
  );
  assert.equal(
    resolveLegacySubRedirect("community", "religious-gatherings"),
    "/events/community/religious-cultural-gatherings",
  );
  assert.equal(resolveLegacySubRedirect("corporate", "seminars"), "/events/corporate");
  assert.equal(resolveLegacySubRedirect("weddings", "not-a-real-event"), null);
});

test("contact prefill resolves category, occasion, and singular destination gracefully", () => {
  const eng = resolveContactPrefill({
    event: "weddings",
    occasion: "engagement",
  });
  assert.equal(eng.eventType, "Wedding");
  assert.equal(eng.categoryName, "Weddings");
  assert.equal(eng.occasionTitle, "Engagement");
  assert.match(eng.prefilledNotes, /Engagement/);

  const dest = resolveContactPrefill({ event: "destinations" });
  assert.equal(dest.eventType, "Destination event");
  assert.equal(dest.categoryName, "Destinations");
  assert.equal(dest.occasionTitle, null);

  const legacyDest = resolveContactPrefill({ event: "destination" });
  assert.equal(legacyDest.eventType, "Destination event");

  const empty = resolveContactPrefill({});
  assert.equal(empty.eventType, "");
});

test("adjacent categories wrap cleanly across all 6 categories", () => {
  assert.equal(getAdjacentCategories("weddings").prev.slug, "destinations");
  assert.equal(getAdjacentCategories("weddings").next.slug, "corporate");
  assert.equal(getAdjacentCategories("destinations").prev.slug, "large-scale");
  assert.equal(getAdjacentCategories("destinations").next.slug, "weddings");
});

test("every one of the 27 occasions has an explicit visual config, verbatim pull quote, journey stages, and valid Menu cuisine links", () => {
  const validCuisineIds = new Set(cuisineCollectionItems.map((c) => c.id));

  for (const category of eventCategories) {
    for (const link of categoryMenuLinks[category.slug]) {
      assert.ok(
        validCuisineIds.has(link.cuisineId),
        `Invalid category menu link ${link.cuisineId} on ${category.slug}`,
      );
    }

    for (const occasion of category.occasions) {
      const key = `${category.slug}/${occasion.slug}`;
      assert.ok(occasionVisualConfigs[key], `Missing explicit visual config for ${key}`);
      const cfg = getOccasionVisualConfig(category.slug, occasion.slug);
      assert.ok(cfg.journeySteps.length >= 3, `${key} must have at least 3 journey steps`);
      assert.equal(cfg.chapterImages.length, 3);
      assert.equal(cfg.photoStoryKeys.length, 3);
      assert.equal(cfg.menuLinks.length, 3);

      for (const link of cfg.menuLinks) {
        assert.ok(
          validCuisineIds.has(link.cuisineId),
          `Invalid occasion menu link ${link.cuisineId} on ${key}`,
        );
      }

      const quote = getOccasionPullQuote(occasion, cfg);
      assert.ok(quote.length >= 25, `Pull quote too short for ${key}`);
      const combinedCopy = [...occasion.contextParagraphs, ...occasion.foodServiceParagraphs].join(
        " ",
      );
      assert.ok(
        combinedCopy.includes(quote),
        `Pull quote on ${key} must be verbatim from approved copy`,
      );
    }
  }

  assert.equal(Object.keys(weddingJourneyDescriptors).length, 6);
  assert.equal(corporateProgrammeTimeline.length, 5);
  assert.equal(largeScaleVenueFactors.length, 4);
  assert.equal(destinationPlanningPath.length, 4);
});

test("unified template builds valid, photo-deduplicated 9-band models for all 34 Events pages", () => {
  const models = getAllEventsTemplateModels();
  assert.equal(models.length, 34);

  for (const { route, data } of models) {
    assert.ok(data.hero.headline.trim().length > 0, `${route} missing hero headline`);
    assert.ok(data.hero.paragraphs[0].trim().length > 0, `${route} missing hero copy 1`);
    assert.ok(data.hero.paragraphs[1].trim().length > 0, `${route} missing hero copy 2`);
    assert.equal(data.hero.cta.to, "/contact", `${route} hero CTA must link to /contact`);
    assert.notEqual(
      data.hero.backImageKey,
      data.hero.frontImageKey,
      `${route} hero back and front images must be distinct`,
    );

    assert.equal(data.overview.items.length, 3, `${route} must have 3 numbered overview items`);
    assert.deepEqual(
      data.overview.items.map((item) => item.number),
      ["01", "02", "03"],
      `${route} overview items must be numbered 01/02/03`,
    );

    assert.equal(
      new Set(data.showcase.images).size,
      3,
      `${route} showcase strip must have 3 distinct images`,
    );

    assert.ok(data.directory.tiles.length >= 3, `${route} directory must have at least 3 tiles`);
    assert.ok(data.faq.items.length >= 4, `${route} must have at least 4 FAQ items`);
    assert.equal(data.highlights.pillars.length, 2, `${route} must have 2 highlight pillars`);
    assert.equal(data.closing.cta.to, "/contact", `${route} closing CTA must link to /contact`);

    const allUsedImages = [
      data.hero.backImageKey,
      data.hero.frontImageKey,
      ...data.showcase.images,
      ...data.directory.tiles.map((t) => t.imageKey),
      data.approach.imageKey,
      data.faq.imageKey,
      data.closing.imageKey,
    ];
    assert.ok(
      !allUsedImages.includes("detail-gem"),
      `${route} must never render the 3D detail-gem image`,
    );
  }

  const landing = models.find((m) => m.route === "/events");
  assert.ok(landing);
  assert.deepEqual(
    landing.data.directory.tiles.map((t) => t.id),
    ["weddings", "corporate", "private", "community", "large-scale", "destinations"],
  );

  const weddings = models.find((m) => m.route === "/events/weddings");
  assert.ok(weddings);
  assert.deepEqual(
    weddings.data.directory.tiles.map((t) => t.id),
    ["engagement", "mehendi", "haldi", "sangeet", "wedding-ceremony", "reception"],
  );
});
