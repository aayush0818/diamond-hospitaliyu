import fs from "node:fs";
import path from "node:path";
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
import { eventMedia } from "./event-images";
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
import { getAllOccasionTemplateModels } from "./events-template-model";
import { CATEGORY_EDITORIAL_CONFIG } from "./events-editorial-media";
import { SUB_EVENT_DRIVE_MEDIA } from "./sub-event-food-items";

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

test("sub-event template builds valid, photo-deduplicated models for all 27 individual occasion pages", () => {
  const models = getAllOccasionTemplateModels();
  assert.equal(models.length, 27);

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

    // Band 2: Occasion in Context has 3 numbered items (01/02/03), each with its own distinct photo
    assert.equal(data.overview.items.length, 3, `${route} must have 3 numbered overview items`);
    assert.deepEqual(
      data.overview.items.map((item) => item.number),
      ["01", "02", "03"],
      `${route} overview items must be numbered 01/02/03`,
    );
    assert.equal(
      new Set(data.overview.items.map((item) => item.imageKey)).size,
      3,
      `${route} overview items (Gathering, Menu, Rhythm) must have 3 distinct photos`,
    );

    // Band 3: Single consolidated Diamond Kitchen food section with 3 cuisine tiles
    assert.equal(data.foodSection.linkTo, "/menu");
    assert.equal(
      data.foodSection.tiles.length,
      3,
      `${route} consolidated food section must have 3 cuisine tiles`,
    );

    // Band 4: Dedicated Event Atmosphere photo gallery with 3 distinct images, none matching hero back
    assert.equal(
      new Set(data.eventGallery.images).size,
      3,
      `${route} event gallery must have 3 distinct images`,
    );
    assert.ok(
      !data.eventGallery.images.includes(data.hero.backImageKey),
      `${route} event gallery should not duplicate the hero backdrop`,
    );

    assert.ok(data.faq.items.length >= 4, `${route} must have at least 4 FAQ items`);
    assert.equal(data.highlights.pillars.length, 2, `${route} must have 2 highlight pillars`);
    assert.equal(data.closing.cta.to, "/contact", `${route} closing CTA must link to /contact`);

    const allUsedImages = [
      data.hero.backImageKey,
      data.hero.frontImageKey,
      ...data.overview.items.map((i) => i.imageKey),
      ...data.foodSection.tiles.map((t) => t.imageKey),
      ...data.eventGallery.images,
      data.approach.imageKey,
      data.faq.imageKey,
      data.closing.imageKey,
    ];
    assert.ok(
      !allUsedImages.includes("detail-gem"),
      `${route} must never render the 3D detail-gem image`,
    );
  }
});

test("all local editorial event photographs referenced by eventMedia exist on disk", () => {
  const editorialEntries = Object.entries(eventMedia).filter(([key]) =>
    key.startsWith("editorial-"),
  );
  assert.equal(editorialEntries.length, 20);

  for (const [key, asset] of editorialEntries) {
    assert.ok(
      asset.src.startsWith("/images/events-editorial/"),
      `${key} must live under /images/events-editorial/`,
    );
    const fullPath = path.resolve(process.cwd(), "public", asset.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(fullPath), `Missing file on disk for ${key}: ${fullPath}`);
    assert.ok(fs.statSync(fullPath).size > 10_000, `Editorial photo too small for ${key}`);
  }
});

test("all 27 sub-events have curated Drive backdrops, 6 distinct signature food items, and category occasion photos", () => {
  for (const category of eventCategories) {
    const editorialCfg = CATEGORY_EDITORIAL_CONFIG[category.slug];
    assert.ok(
      editorialCfg.heroBackdropPhoto.src.length > 0,
      `Missing heroBackdropPhoto for ${category.slug}`,
    );

    for (const occasion of category.occasions) {
      const key = `${category.slug}/${occasion.slug}`;
      assert.ok(
        editorialCfg.occasionPhotos[occasion.slug]?.src,
        `Missing category occasion photo for ${key}`,
      );
      assert.ok(
        editorialCfg.occasionBadges[occasion.slug],
        `Missing category occasion badge for ${key}`,
      );

      const driveEntry = SUB_EVENT_DRIVE_MEDIA[key];
      assert.ok(driveEntry, `Missing SUB_EVENT_DRIVE_MEDIA entry for ${key}`);
      const backdropSrc = driveEntry.heroBackdrop.src;
      const isDriveBackdrop = backdropSrc.startsWith("https://lh3.googleusercontent.com/");
      const isUploadedBackdrop = backdropSrc.startsWith("/assets/aistudio/");
      assert.ok(
        isDriveBackdrop || isUploadedBackdrop,
        `${key} hero backdrop should use verified Google Drive or uploaded asset`,
      );
      if (isUploadedBackdrop) {
        const fullBackdropPath = path.resolve(
          process.cwd(),
          "public",
          backdropSrc.replace(/^\//, ""),
        );
        assert.ok(
          fs.existsSync(fullBackdropPath),
          `Missing local hero backdrop on disk for ${key}: ${backdropSrc}`,
        );
      }
      assert.equal(driveEntry.signatureDishes.length, 6, `${key} must have 6 signature food items`);
      assert.equal(
        new Set(driveEntry.signatureDishes.map((d) => d.id)).size,
        6,
        `${key} signature food items must be 6 distinct dishes`,
      );
      assert.equal(
        new Set(driveEntry.driveAtmosphere.map((f) => f.src)).size,
        3,
        `${key} must have 3 distinct Drive atmosphere frames`,
      );

      for (const dish of driveEntry.signatureDishes) {
        if (dish.src.startsWith("/")) {
          const fullPath = path.resolve(process.cwd(), "public", dish.src.replace(/^\//, ""));
          assert.ok(
            fs.existsSync(fullPath),
            `Missing local food image on disk for ${key}: ${dish.src}`,
          );
        }
      }
    }
  }
});
