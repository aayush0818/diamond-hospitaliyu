/**
 * Pure unified template view-model builder for all 34 Diamond Hospitality Events pages:
 * - /events (landing)
 * - 6 category pages (/events/:category)
 * - 27 individual occasion pages (/events/:category/:sub)
 *
 * Every Events page renders through one consistent 9-band editorial template
 * while preserving 100% of Diamond's approved IA, category/occasion order, copy,
 * photography keys, FAQs, Menu cross-links, and /contact prefill parameters.
 */

import {
  buildContactHref,
  destinationsPageContent,
  eventCategories,
  eventsLandingCopy,
  getAdjacentCategories,
  getAdjacentOccasions,
  type EventCategoryData,
  type EventFaqItem,
  type EventImageKey,
  type OccasionData,
} from "./events-data";
import {
  categoryMenuLinks,
  extractApprovedPullQuote,
  getOccasionVisualConfig,
} from "./events-visuals";

export interface TemplateBreadcrumb {
  label: string;
  to?: "/events" | "/events/$category";
  params?: { category: string };
}

export interface TemplateContactTarget {
  label: string;
  to: "/contact";
  search?: { event?: string; occasion?: string };
}

export interface TemplateNumberedItem {
  number: string;
  title: string;
  body: string;
}

export interface TemplateShowcaseTile {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  imageKey: EventImageKey;
  to?: "/events/$category" | "/events/$category/$sub" | "/menu";
  params?: { category: string; sub?: string };
  hash?: string;
}

export interface TemplateHighlightPillar {
  icon: "utensils" | "sparkles" | "clock" | "compass";
  title: string;
  body: string;
}

export interface TemplateNavLink {
  direction: "Previous" | "Next" | "Back to category";
  label: string;
  to: "/events" | "/events/$category" | "/events/$category/$sub";
  params?: { category: string; sub?: string };
}

export interface EventUnifiedTemplateData {
  breadcrumbs: readonly TemplateBreadcrumb[];
  /** Band 1: Overlapping two-photo split hero */
  hero: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    cta: TemplateContactTarget;
    backImageKey: EventImageKey;
    frontImageKey: EventImageKey;
  };
  /** Band 2: Two-column feature overview + 01/02/03 numbered editorial list */
  overview: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    items: readonly [TemplateNumberedItem, TemplateNumberedItem, TemplateNumberedItem];
  };
  /** Band 3: Warm paper editorial intro + staggered 3-photo gallery strip */
  showcase: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    linkLabel: string;
    linkTo: "/menu" | "/gallery" | "/diamond-experience";
    images: readonly [EventImageKey, EventImageKey, EventImageKey];
  };
  /** Band 4: Structured navigation / occasions / cuisines visual grid */
  directory: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    tiles: readonly TemplateShowcaseTile[];
    columns: 3 | 4;
  };
  /** Band 5: Centered warm paper enquiry statement */
  midCta: {
    eyebrow: string;
    headline: string;
    cta: TemplateContactTarget;
    secondaryLink?: { label: string; to: "/menu" | "/gallery" };
  };
  /** Band 6: Editorial photo left + overlapping charcoal statement box + narrative right */
  approach: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    imageKey: EventImageKey;
    overlayStatement: string;
  };
  /** Band 7: Left display heading + two architectural highlight pillars on right */
  highlights: {
    eyebrow: string;
    headline: string;
    pillars: readonly [TemplateHighlightPillar, TemplateHighlightPillar];
  };
  /** Band 8: FAQ accordion left + photo with two overlapping olive & charcoal fact blocks right */
  faq: {
    eyebrow: string;
    headline: string;
    items: readonly EventFaqItem[];
    imageKey: EventImageKey;
    factLeft: { label: string; value: string; caption: string };
    factRight: { label: string; value: string; caption: string };
  };
  /** Band 9: Asymmetric closing CTA left + full-bleed culinary photograph right */
  closing: {
    headline: string;
    body: string;
    cta: TemplateContactTarget;
    imageKey: EventImageKey;
  };
  /** Quiet traversal strip above SiteFooter */
  footerNav: readonly TemplateNavLink[];
}

const FALLBACK_IMAGE_POOL: readonly EventImageKey[] = [
  "detail-featured",
  "detail-menu",
  "wedding-table",
  "wedding-chaat",
  "corporate-modern",
  "private-mediterranean",
  "largescale-wok",
  "wedding-dessert",
  "detail-drinks-2",
  "community-satvik",
  "detail-haveli",
  "detail-molecular",
];

/** Picks distinct image keys in order without repeating any key already in `used`. */
function pickDistinct(
  preferred: readonly EventImageKey[],
  count: number,
  exclude: readonly EventImageKey[] = [],
): EventImageKey[] {
  const result: EventImageKey[] = [];
  const blocked = new Set<EventImageKey>(exclude);

  for (const key of [...preferred, ...FALLBACK_IMAGE_POOL]) {
    if (result.length >= count) break;
    if (key === "detail-gem") continue;
    if (!blocked.has(key)) {
      blocked.add(key);
      result.push(key);
    }
  }
  return result;
}

/** Ensures two paragraphs are always returned cleanly from an array of 1+ approved strings. */
function pairParagraphs(
  list: readonly string[],
  fallbackSecond: string,
): readonly [string, string] {
  const first = list[0] ?? fallbackSecond;
  const second = list[1] ?? fallbackSecond;
  return [first, second];
}

const VERIFIED_HOUSE_FACTS = {
  factLeft: {
    label: "Heritage",
    value: "45+",
    caption: "Years of vegetarian catering & hospitality",
  },
  factRight: {
    label: "Craft",
    value: "100%",
    caption: "Vegetarian menus across Mumbai & destinations",
  },
} as const;

/**
 * 1. Events Landing Page (/events) mapped onto the unified 9-band template.
 */
export function buildEventsLandingTemplateProps(): EventUnifiedTemplateData {
  const [heroBack, heroFront] = pickDistinct(
    ["events-hero", "wedding-table", "detail-featured"],
    2,
  );
  const [strip1, strip2, strip3] = pickDistinct(
    ["grand-red-carpet-entry", "community-feast", "largescale-outdoor", "wedding-chaat"],
    3,
    [heroBack!],
  );
  const [approachImg, faqImg, closingImg] = pickDistinct(
    ["evening-crimson-candelabra", "detail-prep", "wedding-hall", "private-mediterranean"],
    3,
    [heroBack!, heroFront!],
  );

  return {
    breadcrumbs: [{ label: "Events" }],
    hero: {
      eyebrow: eventsLandingCopy.hero.eyebrow,
      headline: eventsLandingCopy.hero.headlineLines.join(" "),
      paragraphs: [
        eventsLandingCopy.hero.supportingParagraphs[0],
        eventsLandingCopy.hero.supportingParagraphs[1],
      ],
      cta: {
        label: "Plan your event",
        to: "/contact",
      },
      backImageKey: heroBack!,
      frontImageKey: heroFront!,
    },
    overview: {
      eyebrow: eventsLandingCopy.intro.eyebrow,
      headline: eventsLandingCopy.intro.headline,
      paragraphs: [eventsLandingCopy.intro.paragraphs[0], eventsLandingCopy.intro.paragraphs[2]],
      items: [
        {
          number: "01",
          title: eventsLandingCopy.pillars.items[0].label,
          body: eventsLandingCopy.pillars.items[0].body,
        },
        {
          number: "02",
          title: eventsLandingCopy.pillars.items[1].label,
          body: eventsLandingCopy.pillars.items[1].body,
        },
        {
          number: "03",
          title: eventsLandingCopy.pillars.items[2].label,
          body: eventsLandingCopy.pillars.items[2].body,
        },
      ],
    },
    showcase: {
      eyebrow: eventsLandingCopy.pillars.eyebrow,
      headline: eventsLandingCopy.pillars.headline,
      paragraphs: [eventsLandingCopy.pillars.intro[0], eventsLandingCopy.pillars.intro[1]],
      linkLabel: "Explore the Gallery",
      linkTo: "/gallery",
      images: [strip1!, strip2!, strip3!],
    },
    directory: {
      eyebrow: eventsLandingCopy.mosaic.eyebrow,
      headline: eventsLandingCopy.mosaic.headline,
      paragraphs: [eventsLandingCopy.mosaic.supporting, eventsLandingCopy.intro.paragraphs[1]],
      columns: 3,
      tiles: eventCategories.map((cat) => ({
        id: cat.slug,
        number: cat.number,
        title: cat.name,
        subtitle: cat.tileDescription,
        imageKey: cat.heroImageKey,
        to: "/events/$category" as const,
        params: { category: cat.slug },
      })),
    },
    midCta: {
      eyebrow: "PLAN WITH DIAMOND",
      headline: "Explore our menu or discuss the details of your gathering.",
      cta: {
        label: "Enquire now",
        to: "/contact",
      },
      secondaryLink: { label: "Explore the Menu", to: "/menu" },
    },
    approach: {
      eyebrow: eventsLandingCopy.experience.eyebrow,
      headline: eventsLandingCopy.experience.headline,
      paragraphs: [eventsLandingCopy.experience.body, eventsLandingCopy.pillars.items[1].body],
      imageKey: approachImg!,
      overlayStatement: "Every table shaped around the people around it.",
    },
    highlights: {
      eyebrow: "THE DIAMOND STANDARD",
      headline: "Thoughtful hospitality from kitchen to table.",
      pillars: [
        {
          icon: "utensils",
          title: eventsLandingCopy.pillars.items[0].headline,
          body: eventsLandingCopy.pillars.items[0].body,
        },
        {
          icon: "clock",
          title: eventsLandingCopy.pillars.items[1].headline,
          body: eventsLandingCopy.pillars.items[1].body,
        },
      ],
    },
    faq: {
      eyebrow: eventsLandingCopy.faq.eyebrow,
      headline: eventsLandingCopy.faq.headline,
      items: eventsLandingCopy.faq.items,
      imageKey: faqImg!,
      ...VERIFIED_HOUSE_FACTS,
    },
    closing: {
      headline: eventsLandingCopy.closing.headline,
      body: eventsLandingCopy.closing.body,
      cta: {
        label: eventsLandingCopy.closing.ctaLabel,
        to: "/contact",
      },
      imageKey: closingImg!,
    },
    footerNav: [
      {
        direction: "Next",
        label: "01. Weddings",
        to: "/events/$category",
        params: { category: "weddings" },
      },
    ],
  };
}

/**
 * 2. All 6 Category Pages (/events/:category) mapped onto the unified 9-band template.
 */
export function buildCategoryTemplateProps(category: EventCategoryData): EventUnifiedTemplateData {
  const contactTarget = buildContactHref(category.slug);
  const { prev, next } = getAdjacentCategories(category.slug);
  const isDestinations = category.slug === "destinations";

  const [heroBack, heroFront] = pickDistinct(
    [category.heroImageKey, category.featureImageKey, category.featureSecondaryImageKey],
    2,
  );
  const [strip1, strip2, strip3] = pickDistinct(
    [...category.galleryKeys, category.featureSecondaryImageKey, category.featureImageKey],
    3,
    [heroBack!],
  );
  const [approachImg, faqImg, closingImg] = pickDistinct(
    [
      category.featureImageKey,
      category.featureSecondaryImageKey,
      ...category.galleryKeys.slice(2),
      "detail-featured",
    ],
    3,
    [heroBack!, heroFront!],
  );

  // Band 2 numbered items: first 3 occasions or destination planning stages or menu links
  const overviewItems: readonly [TemplateNumberedItem, TemplateNumberedItem, TemplateNumberedItem] =
    isDestinations
      ? [
          {
            number: "01",
            title: destinationsPageContent.briefSection.modules[0]!.title,
            body: destinationsPageContent.briefSection.modules[0]!.body,
          },
          {
            number: "02",
            title: destinationsPageContent.briefSection.modules[1]!.title,
            body: destinationsPageContent.briefSection.modules[1]!.body,
          },
          {
            number: "03",
            title: destinationsPageContent.briefSection.modules[2]!.title,
            body: destinationsPageContent.briefSection.modules[2]!.body,
          },
        ]
      : category.occasions.length >= 3
        ? [
            {
              number: "01",
              title: category.occasions[0]!.title,
              body: category.occasions[0]!.categoryHeadline,
            },
            {
              number: "02",
              title: category.occasions[1]!.title,
              body: category.occasions[1]!.categoryHeadline,
            },
            {
              number: "03",
              title: category.occasions[2]!.title,
              body: category.occasions[2]!.categoryHeadline,
            },
          ]
        : [
            {
              number: "01",
              title: categoryMenuLinks[category.slug][0]!.title,
              body: categoryMenuLinks[category.slug][0]!.note,
            },
            {
              number: "02",
              title: categoryMenuLinks[category.slug][1]!.title,
              body: categoryMenuLinks[category.slug][1]!.note,
            },
            {
              number: "03",
              title: categoryMenuLinks[category.slug][2]!.title,
              body: categoryMenuLinks[category.slug][2]!.note,
            },
          ];

  // Band 4 directory tiles: all occasions in exact approved order (or 4 Destination brief modules)
  const directoryTiles: TemplateShowcaseTile[] = isDestinations
    ? destinationsPageContent.briefSection.modules.map((mod) => ({
        id: mod.number,
        number: mod.number,
        title: mod.title,
        subtitle: mod.body,
        imageKey: mod.imageKey,
      }))
    : category.occasions.map((occ) => {
        const visualCfg = getOccasionVisualConfig(category.slug, occ.slug);
        const tileImg =
          visualCfg.heroImageOverride && visualCfg.heroImageOverride !== "detail-gem"
            ? visualCfg.heroImageOverride
            : occ.heroImageKey;
        return {
          id: occ.slug,
          number: occ.number,
          title: occ.title,
          subtitle: occ.categoryHeadline,
          imageKey: tileImg,
          to: "/events/$category/$sub" as const,
          params: { category: category.slug, sub: occ.slug },
        };
      });

  const approachOverlay = isDestinations
    ? destinationsPageContent.locationSection.headline
    : extractApprovedPullQuote(category.featureParagraphs).slice(0, 74) || category.featureHeadline;

  const shortOverlay = approachOverlay.length > 68 ? category.featureHeadline : approachOverlay;

  const menuPillar = categoryMenuLinks[category.slug];

  return {
    breadcrumbs: [{ label: "Events", to: "/events" }, { label: category.name }],
    hero: {
      eyebrow: category.eyebrow,
      headline: category.heroLines.join(" "),
      paragraphs: pairParagraphs(
        [category.heroSupporting, category.introParagraphs[0] ?? category.tileDescription],
        category.tileDescription,
      ),
      cta: {
        label: category.closingCtaLabel,
        to: contactTarget.to,
        search: contactTarget.search,
      },
      backImageKey: heroBack!,
      frontImageKey: heroFront!,
    },
    overview: {
      eyebrow: category.introEyebrow,
      headline: category.introHeadline,
      paragraphs: pairParagraphs(category.introParagraphs, category.heroSupporting),
      items: overviewItems,
    },
    showcase: {
      eyebrow: category.featureEyebrow,
      headline: category.featureHeadline,
      paragraphs: pairParagraphs(category.featureParagraphs, category.tileDescription),
      linkLabel: "Explore the Menu",
      linkTo: "/menu",
      images: [strip1!, strip2!, strip3!],
    },
    directory: {
      eyebrow: isDestinations
        ? destinationsPageContent.briefSection.eyebrow
        : category.occasionsEyebrow,
      headline: isDestinations
        ? destinationsPageContent.briefSection.headline
        : category.occasionsHeadline,
      paragraphs: isDestinations
        ? [
            destinationsPageContent.locationSection.paragraphs[0],
            destinationsPageContent.locationSection.paragraphs[1],
          ]
        : [category.occasionsIntro, category.tileDescription],
      columns: isDestinations ? 4 : category.occasions.length === 4 ? 4 : 3,
      tiles: directoryTiles,
    },
    midCta: {
      eyebrow: "PLAN YOUR OCCASION",
      headline: `Explore our ${category.name.toLowerCase()} menu or discuss your event.`,
      cta: {
        label: "Enquire now",
        to: contactTarget.to,
        search: contactTarget.search,
      },
      secondaryLink: { label: "Explore the Menu", to: "/menu" },
    },
    approach: {
      eyebrow: isDestinations ? destinationsPageContent.beforeJourney.eyebrow : "WHY DIAMOND",
      headline: isDestinations
        ? destinationsPageContent.beforeJourney.headline
        : category.featureHeadline,
      paragraphs: isDestinations
        ? [
            destinationsPageContent.beforeJourney.paragraphs[0],
            destinationsPageContent.beforeJourney.paragraphs[1],
          ]
        : pairParagraphs(category.featureParagraphs, category.introParagraphs[0] ?? ""),
      imageKey: approachImg!,
      overlayStatement: shortOverlay,
    },
    highlights: {
      eyebrow: "CULINARY & SERVICE FOCUS",
      headline: `Shaped around every detail of ${category.name.toLowerCase()}.`,
      pillars: [
        {
          icon: "utensils",
          title: menuPillar[0]?.title ?? "Tailored Vegetarian Menus",
          body:
            menuPillar[0]?.note ??
            "Menus built around guest preferences, regional traditions and dietary care.",
        },
        {
          icon: "sparkles",
          title: menuPillar[1]?.title ?? "Composed Table Service",
          body:
            menuPillar[1]?.note ??
            "Service paced cleanly around the rhythm, room layout and timing of the event.",
        },
      ],
    },
    faq: {
      eyebrow: `${category.name.toUpperCase()} QUESTIONS`,
      headline: "Frequently Asked Questions",
      items: category.faqs,
      imageKey: faqImg!,
      ...VERIFIED_HOUSE_FACTS,
    },
    closing: {
      headline: category.closingHeadline,
      body: category.closingBody,
      cta: {
        label: category.closingCtaLabel,
        to: contactTarget.to,
        search: contactTarget.search,
      },
      imageKey: closingImg!,
    },
    footerNav: [
      {
        direction: "Previous",
        label: `${prev.number}. ${prev.name}`,
        to: "/events/$category",
        params: { category: prev.slug },
      },
      {
        direction: "Back to category",
        label: "All Events",
        to: "/events",
      },
      {
        direction: "Next",
        label: `${next.number}. ${next.name}`,
        to: "/events/$category",
        params: { category: next.slug },
      },
    ],
  };
}

/**
 * 3. All 27 Individual Occasion Pages (/events/:category/:sub) mapped onto the unified 9-band template.
 */
export function buildOccasionTemplateProps(
  category: EventCategoryData,
  occasion: OccasionData,
): EventUnifiedTemplateData {
  const visualConfig = getOccasionVisualConfig(category.slug, occasion.slug);
  const contactTarget = buildContactHref(category.slug, occasion.slug);
  const { prev, next } = getAdjacentOccasions(category, occasion.slug);

  const primaryHeroKey =
    visualConfig.heroImageOverride && visualConfig.heroImageOverride !== "detail-gem"
      ? visualConfig.heroImageOverride
      : occasion.heroImageKey;

  const [heroBack, heroFront] = pickDistinct(
    [primaryHeroKey, visualConfig.secondaryHeroImageKey, occasion.featureImageKey],
    2,
  );
  const [strip1, strip2, strip3] = pickDistinct(
    [...visualConfig.chapterImages, ...occasion.galleryKeys, occasion.featureImageKey],
    3,
    [heroBack!],
  );
  const [approachImg, faqImg, closingImg] = pickDistinct(
    [...visualConfig.photoStoryKeys, occasion.featureImageKey, ...occasion.galleryKeys],
    3,
    [heroBack!, heroFront!],
  );

  // Band 4 displays verified Menu cuisines for this occasion linking directly to /menu#cuisine-collection
  const cuisineTiles: TemplateShowcaseTile[] = visualConfig.menuLinks.map((link, idx) => ({
    id: link.cuisineId,
    number: String(idx + 1).padStart(2, "0"),
    title: link.title,
    subtitle: link.note,
    imageKey: link.imageKey,
    to: "/menu" as const,
    hash: "cuisine-collection",
  }));

  const footerNav: TemplateNavLink[] = [];
  if (prev) {
    footerNav.push({
      direction: "Previous",
      label: `${prev.number}. ${prev.title}`,
      to: "/events/$category/$sub",
      params: { category: category.slug, sub: prev.slug },
    });
  }
  footerNav.push({
    direction: "Back to category",
    label: category.name,
    to: "/events/$category",
    params: { category: category.slug },
  });
  if (next) {
    footerNav.push({
      direction: "Next",
      label: `${next.number}. ${next.title}`,
      to: "/events/$category/$sub",
      params: { category: category.slug, sub: next.slug },
    });
  }

  return {
    breadcrumbs: [
      { label: "Events", to: "/events" },
      { label: category.name, to: "/events/$category", params: { category: category.slug } },
      { label: occasion.title },
    ],
    hero: {
      eyebrow: `${category.name.toUpperCase()} / ${occasion.number} · ${occasion.title.toUpperCase()}`,
      headline: occasion.heroHeadline,
      paragraphs: [occasion.heroParagraphs[0], occasion.heroParagraphs[1]],
      cta: {
        label: `Plan your ${occasion.title}`,
        to: contactTarget.to,
        search: contactTarget.search,
      },
      backImageKey: heroBack!,
      frontImageKey: heroFront!,
    },
    overview: {
      eyebrow: occasion.contextEyebrow,
      headline: occasion.contextHeadline,
      paragraphs: [occasion.contextParagraphs[0], occasion.contextParagraphs[1]],
      items: [
        {
          number: "01",
          title: occasion.considerations[0].title,
          body: occasion.considerations[0].body,
        },
        {
          number: "02",
          title: occasion.considerations[1].title,
          body: occasion.considerations[1].body,
        },
        {
          number: "03",
          title: occasion.considerations[2].title,
          body: occasion.considerations[2].body,
        },
      ],
    },
    showcase: {
      eyebrow: "FOOD & SERVICE",
      headline: occasion.foodServiceHeadline,
      paragraphs: [occasion.foodServiceParagraphs[0], occasion.foodServiceParagraphs[1]],
      linkLabel: "Explore the Menu",
      linkTo: "/menu",
      images: [strip1!, strip2!, strip3!],
    },
    directory: {
      eyebrow: "FROM THE DIAMOND KITCHEN",
      headline: `Culinary directions suited to ${occasion.title}.`,
      paragraphs: [
        "Every menu is shaped around your guest profile, setting and preferences rather than fixed packages.",
        "Explore starting points from the Diamond kitchen that pair naturally with this occasion.",
      ],
      columns: 3,
      tiles: cuisineTiles,
    },
    midCta: {
      eyebrow: "PLAN YOUR OCCASION",
      headline: `Explore our ${occasion.title.toLowerCase()} menu or discuss the details.`,
      cta: {
        label: "Enquire now",
        to: contactTarget.to,
        search: contactTarget.search,
      },
      secondaryLink: { label: "Explore the Menu", to: "/menu" },
    },
    approach: {
      eyebrow: visualConfig.journeyEyebrow,
      headline: visualConfig.journeyHeadline,
      paragraphs: [occasion.foodServiceParagraphs[0], occasion.contextParagraphs[1]],
      imageKey: approachImg!,
      overlayStatement: occasion.categoryHeadline,
    },
    highlights: {
      eyebrow: "WHAT SHAPES THE TABLE",
      headline: `Making your ${occasion.title.toLowerCase()} effortless for guests.`,
      pillars: [
        {
          icon: "utensils",
          title: occasion.considerations[0].title,
          body: occasion.considerations[0].body,
        },
        {
          icon: "clock",
          title: occasion.considerations[2].title,
          body: occasion.considerations[2].body,
        },
      ],
    },
    faq: {
      eyebrow: `${category.name.toUpperCase()} QUESTIONS`,
      headline: "Frequently Asked Questions",
      items: category.faqs,
      imageKey: faqImg!,
      ...VERIFIED_HOUSE_FACTS,
    },
    closing: {
      headline: occasion.closingLine,
      body: `Share your date, venue and approximate guest count for ${occasion.title.toLowerCase()}. We will shape a conversation around the food, pacing and service that fit the gathering.`,
      cta: {
        label: `Plan your ${occasion.title}`,
        to: contactTarget.to,
        search: contactTarget.search,
      },
      imageKey: closingImg!,
    },
    footerNav,
  };
}

/** Helper to enumerate all 34 template props for automated test validation. */
export function getAllEventsTemplateModels(): { route: string; data: EventUnifiedTemplateData }[] {
  const out: { route: string; data: EventUnifiedTemplateData }[] = [
    { route: "/events", data: buildEventsLandingTemplateProps() },
  ];
  for (const cat of eventCategories) {
    out.push({ route: `/events/${cat.slug}`, data: buildCategoryTemplateProps(cat) });
    for (const occ of cat.occasions) {
      out.push({
        route: `/events/${cat.slug}/${occ.slug}`,
        data: buildOccasionTemplateProps(cat, occ),
      });
    }
  }
  return out;
}
