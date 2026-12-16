/**
 * Pure sub-event template view-model builder for Diamond Hospitality's
 * 27 individual occasion pages (/events/:category/:sub).
 */

import {
  buildContactHref,
  eventCategories,
  getAdjacentOccasions,
  type EventCategoryData,
  type EventFaqItem,
  type EventImageKey,
  type OccasionData,
} from "./events-data";
import { getOccasionVisualConfig } from "./events-visuals";

export interface TemplateBreadcrumb {
  label: string;
  to?: "/events" | "/events/$category" | undefined;
  params?: { category: string } | undefined;
}

export interface TemplateContactTarget {
  label: string;
  to: "/contact";
  search?: { event?: string | undefined; occasion?: string | undefined } | undefined;
}

export interface TemplateNumberedItem {
  number: string;
  title: string;
  body: string;
  imageKey: EventImageKey;
  caption?: string | undefined;
}

export interface TemplateShowcaseTile {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  imageKey: EventImageKey;
  to?: "/events/$category" | "/events/$category/$sub" | "/menu" | undefined;
  params?: { category: string; sub?: string | undefined } | undefined;
  hash?: string | undefined;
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
  params?: { category: string; sub?: string | undefined } | undefined;
}

export interface EventUnifiedTemplateData {
  breadcrumbs: readonly TemplateBreadcrumb[];
  hero: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    cta: TemplateContactTarget;
    backImageKey: EventImageKey;
    frontImageKey: EventImageKey;
  };
  overview: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    items: readonly [TemplateNumberedItem, TemplateNumberedItem, TemplateNumberedItem];
  };
  foodSection: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    linkLabel: string;
    linkTo: "/menu";
    tiles: readonly TemplateShowcaseTile[];
  };
  eventGallery: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    linkLabel: string;
    linkTo: "/gallery";
    images: readonly [EventImageKey, EventImageKey, EventImageKey];
  };
  midCta: {
    eyebrow: string;
    headline: string;
    cta: TemplateContactTarget;
    secondaryLink?: { label: string; to: "/menu" | "/gallery" } | undefined;
  };
  approach: {
    eyebrow: string;
    headline: string;
    paragraphs: readonly [string, string];
    imageKey: EventImageKey;
    overlayStatement: string;
  };
  highlights: {
    eyebrow: string;
    headline: string;
    pillars: readonly [TemplateHighlightPillar, TemplateHighlightPillar];
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: readonly EventFaqItem[];
    imageKey: EventImageKey;
    factLeft: { label: string; value: string; caption: string };
    factRight: { label: string; value: string; caption: string };
  };
  closing: {
    headline: string;
    body: string;
    cta: TemplateContactTarget;
    imageKey: EventImageKey;
  };
  footerNav: readonly TemplateNavLink[];
}

export interface DishSliceResult<T> {
  readonly initial: readonly T[];
  readonly overflow: readonly T[];
  readonly hasOverflow: boolean;
}

/**
 * Pure helper splitting an occasion's curated dish set into an initial calmer
 * slice (default 3) plus optional overflow revealed on user disclosure.
 */
export function splitSubEventDishes<T>(dishes: readonly T[], initialCount = 3): DishSliceResult<T> {
  const safeCount = Math.max(0, initialCount);
  const initial = dishes.slice(0, safeCount);
  const overflow = dishes.slice(safeCount);
  return {
    initial,
    overflow,
    hasOverflow: overflow.length > 0,
  };
}

const EVENT_SCENE_FALLBACK_POOL: readonly EventImageKey[] = [
  "editorial-sangeet-evening",
  "editorial-corporate-gala",
  "editorial-private-courtyard",
  "editorial-community-diwali",
  "editorial-destination-udaipur",
  "wedding-hall",
  "wedding-table",
  "gold-garden-banquet",
  "evening-crimson-candelabra",
  "courtyard-cabana-lawn",
  "daytime-garden-pavilion",
  "corporate-dining",
];

const CULINARY_FALLBACK_POOL: readonly EventImageKey[] = [
  "detail-featured",
  "detail-menu",
  "wedding-chaat",
  "corporate-modern",
  "private-mediterranean",
  "largescale-wok",
  "wedding-dessert",
  "detail-drinks-2",
  "community-satvik",
  "detail-haveli",
  "detail-molecular",
  "detail-prep",
];

function pickDistinct(
  preferred: readonly EventImageKey[],
  count: number,
  exclude: readonly EventImageKey[] = [],
  fallbackPool: readonly EventImageKey[] = EVENT_SCENE_FALLBACK_POOL,
): EventImageKey[] {
  const result: EventImageKey[] = [];
  const blocked = new Set<EventImageKey>(exclude);

  for (const key of [...preferred, ...fallbackPool]) {
    if (result.length >= count) break;
    if (key === "detail-gem") continue;
    if (!blocked.has(key)) {
      blocked.add(key);
      result.push(key);
    }
  }
  return result;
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

export function buildOccasionTemplateProps(
  category: EventCategoryData,
  occasion: OccasionData,
): EventUnifiedTemplateData {
  const visualConfig = getOccasionVisualConfig(category.slug, occasion.slug);
  const contactTarget = buildContactHref(category.slug, occasion.slug);
  const { prev, next } = getAdjacentOccasions(category.slug, occasion.slug);

  const primaryHeroKey =
    visualConfig.heroImageOverride && visualConfig.heroImageOverride !== "detail-gem"
      ? visualConfig.heroImageOverride
      : occasion.heroImageKey;

  const [heroBack, heroFront] = pickDistinct(
    [primaryHeroKey, visualConfig.secondaryHeroImageKey, occasion.featureImageKey],
    2,
  );

  const [ctxImg1, ctxImg2, ctxImg3] = pickDistinct(
    [...visualConfig.chapterImages, occasion.featureImageKey, ...occasion.galleryKeys],
    3,
    [],
    CULINARY_FALLBACK_POOL,
  );

  const [gallery1, gallery2, gallery3] = pickDistinct(
    [...visualConfig.photoStoryKeys, ...occasion.galleryKeys, occasion.heroImageKey],
    3,
    [heroBack!],
    EVENT_SCENE_FALLBACK_POOL,
  );

  const [approachImg, faqImg, closingImg] = pickDistinct(
    [
      occasion.featureImageKey,
      ...occasion.galleryKeys,
      ...visualConfig.photoStoryKeys,
      "detail-prep",
      "detail-menu",
    ],
    3,
    [heroBack!, heroFront!, gallery1!],
    CULINARY_FALLBACK_POOL,
  );

  const cuisineTiles: TemplateShowcaseTile[] = visualConfig.menuLinks.map((link, idx) => ({
    id: link.cuisineId,
    number: String(idx + 1).padStart(2, "0"),
    title: link.title,
    subtitle: link.note,
    imageKey: link.imageKey,
    to: "/menu" as const,
    hash: "cuisine-collection",
  }));

  const journeyStep1 = visualConfig.journeySteps[0];
  const journeyStep2 = visualConfig.journeySteps[1] ?? visualConfig.journeySteps[0];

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
          imageKey: ctxImg1!,
          caption: visualConfig.chapterCaptions[0],
        },
        {
          number: "02",
          title: occasion.considerations[1].title,
          body: occasion.considerations[1].body,
          imageKey: ctxImg2!,
          caption: visualConfig.chapterCaptions[1],
        },
        {
          number: "03",
          title: occasion.considerations[2].title,
          body: occasion.considerations[2].body,
          imageKey: ctxImg3!,
          caption: visualConfig.chapterCaptions[2],
        },
      ],
    },
    foodSection: {
      eyebrow: "FROM THE DIAMOND KITCHEN",
      headline: occasion.foodServiceHeadline,
      paragraphs: [occasion.foodServiceParagraphs[0], occasion.foodServiceParagraphs[1]],
      linkLabel: "Explore the full Menu",
      linkTo: "/menu",
      tiles: cuisineTiles,
    },
    eventGallery: {
      eyebrow: "MOMENTS FROM THE OCCASION",
      headline: `Inside the atmosphere of ${occasion.title}.`,
      paragraphs: [
        `Lighting, spatial pacing and table craft come together to give ${occasion.title.toLowerCase()} its distinct sense of occasion.`,
        "Select any frame below to view the setting, hospitality rhythm and visual mood up close.",
      ],
      linkLabel: "Explore the Gallery",
      linkTo: "/gallery",
      images: [gallery1!, gallery2!, gallery3!],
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
      eyebrow: "HOW THE EVENING UNFOLDS",
      headline: `Shaped around the pace of ${occasion.title.toLowerCase()}.`,
      pillars: [
        {
          icon: "utensils",
          title: journeyStep1
            ? `${journeyStep1.number}. ${journeyStep1.title}`
            : "Arrival & Opening",
          body:
            journeyStep1?.caption ??
            "First impressions, welcome refreshments and initial service paced cleanly as guests arrive.",
        },
        {
          icon: "clock",
          title: journeyStep2
            ? `${journeyStep2.number}. ${journeyStep2.title}`
            : "Main Table & Service Flow",
          body:
            journeyStep2?.caption ??
            "Main dining, live counters and table replenishment choreographed smoothly around the occasion.",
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

export function getAllOccasionTemplateModels(): {
  route: string;
  data: EventUnifiedTemplateData;
}[] {
  const out: { route: string; data: EventUnifiedTemplateData }[] = [];
  for (const cat of eventCategories) {
    for (const occ of cat.occasions) {
      out.push({
        route: `/events/${cat.slug}/${occ.slug}`,
        data: buildOccasionTemplateProps(cat, occ),
      });
    }
  }
  return out;
}
