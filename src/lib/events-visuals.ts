/**
 * Pure visual-composition metadata for the Diamond Hospitality Events experience.
 * Keeps all editorial layout specs, conceptual timelines, menu cross-links and
 * occasion-specific visual variations decoupled from DOM/image imports so they
 * can be unit-tested with node:test and rendered cleanly during SSR.
 */

import type { EventCategorySlug, EventImageKey, OccasionData } from "./events-data";

export type OccasionHeroVariant =
  "split" | "full-bleed" | "dark-full" | "panoramic" | "asymmetric-two";

export type OccasionChapterLayout = "asymmetric-2-1" | "vertical-interlude" | "staggered-mosaic";

export interface JourneyStage {
  number: string;
  title: string;
  caption: string;
  imageKey?: EventImageKey;
  slug?: string;
}

export interface MenuConnectionLink {
  /** Must match an existing id in src/lib/menu-data.ts cuisineCollectionItems */
  cuisineId: string;
  title: string;
  note: string;
  imageKey: EventImageKey;
}

export interface OccasionVisualConfig {
  heroVariant: OccasionHeroVariant;
  /** Whether the hero uses a light Paper/Softwhite top zone so SiteHeader adapts contrast */
  heroTone: "light" | "dark";
  /** Optional secondary photo for asymmetric-two hero or visual breaks */
  secondaryHeroImageKey: EventImageKey;
  /** Optional override hero image so adjacent pages stay visually distinct */
  heroImageOverride?: EventImageKey;
  /** Distinct photography for each of the three consideration chapters */
  chapterImages: readonly [EventImageKey, EventImageKey, EventImageKey];
  chapterCaptions: readonly [string, string, string];
  chapterLayout: OccasionChapterLayout;
  /** Optional wide interlude image placed between vertical chapters (e.g. Haldi) */
  interludeImageKey?: EventImageKey;
  /** Conceptual journey sequence for Section 04 (The Event in Motion) */
  journeyOrientation: "horizontal" | "vertical";
  journeyEyebrow: string;
  journeyHeadline: string;
  journeySteps: readonly JourneyStage[];
  /** Include the architectural venue/crowd-flow diagram (Exhibitions & Town Halls) */
  hasVenueDiagram?: boolean;
  /** Editorial photo story collage: [large, portrait, food-detail] */
  photoStoryKeys: readonly [EventImageKey, EventImageKey, EventImageKey];
  /** Curated links to genuine existing cuisines on /menu */
  menuLinks: readonly MenuConnectionLink[];
  /** Which paragraph to draw the verbatim pull quote from */
  pullQuoteSource: "context" | "foodService";
}

export const MENU_CUISINE_LINKS: Record<string, MenuConnectionLink> = {
  "indian-classics": {
    cuisineId: "indian-classics",
    title: "Indian Classics",
    note: "Familiar regional preparations and heritage dishes shaped for shared tables.",
    imageKey: "wedding-thali",
  },
  "modern-indian": {
    cuisineId: "modern-indian",
    title: "Modern Indian",
    note: "Recognisable Indian flavours composed with contemporary presentation.",
    imageKey: "corporate-modern",
  },
  "jain-satvik": {
    cuisineId: "jain-satvik",
    title: "Jain & Satvik",
    note: "Dedicated dietary preparations planned thoughtfully alongside the main brief.",
    imageKey: "community-satvik",
  },
  european: {
    cuisineId: "european",
    title: "European",
    note: "Structured, composed plates and sharing tables suited to formal and daytime schedules.",
    imageKey: "corporate-italian",
  },
  oriental: {
    cuisineId: "oriental",
    title: "Oriental",
    note: "Aromatic live woks and crisp small plates built for lively, energetic rooms.",
    imageKey: "largescale-wok",
  },
  mediterranean: {
    cuisineId: "mediterranean",
    title: "Mediterranean",
    note: "Fresh herbs, dips, breads and vibrant bowls suited to conversational gatherings.",
    imageKey: "private-mediterranean",
  },
  "chaat-bazaar": {
    cuisineId: "chaat-bazaar",
    title: "Chaat Bazaar",
    note: "Interactive live counters finished freshly to order as guests mingle.",
    imageKey: "wedding-chaat",
  },
  desserts: {
    cuisineId: "desserts-and-more",
    title: "Desserts",
    note: "Traditional mithai and handcrafted finales that bring the table together.",
    imageKey: "wedding-dessert",
  },
  american: {
    cuisineId: "american",
    title: "American",
    note: "Hearty contemporary sharing plates for informal, high-energy gatherings.",
    imageKey: "detail-american",
  },
  "molecular-gastronomy": {
    cuisineId: "molecular-gastronomy",
    title: "Molecular Gastronomy",
    note: "Technique-led tasting moments suited to reveals, galas and evening receptions.",
    imageKey: "detail-molecular",
  },
};

export const categoryMenuLinks: Record<EventCategorySlug, readonly MenuConnectionLink[]> = {
  weddings: [
    MENU_CUISINE_LINKS["indian-classics"]!,
    MENU_CUISINE_LINKS["modern-indian"]!,
    MENU_CUISINE_LINKS["jain-satvik"]!,
  ],
  corporate: [
    MENU_CUISINE_LINKS["european"]!,
    MENU_CUISINE_LINKS["oriental"]!,
    MENU_CUISINE_LINKS["mediterranean"]!,
  ],
  private: [
    MENU_CUISINE_LINKS["indian-classics"]!,
    MENU_CUISINE_LINKS["chaat-bazaar"]!,
    MENU_CUISINE_LINKS["desserts"]!,
  ],
  community: [
    MENU_CUISINE_LINKS["indian-classics"]!,
    MENU_CUISINE_LINKS["jain-satvik"]!,
    MENU_CUISINE_LINKS["desserts"]!,
  ],
  "large-scale": [
    MENU_CUISINE_LINKS["indian-classics"]!,
    MENU_CUISINE_LINKS["european"]!,
    MENU_CUISINE_LINKS["chaat-bazaar"]!,
  ],
  destinations: [
    MENU_CUISINE_LINKS["indian-classics"]!,
    MENU_CUISINE_LINKS["modern-indian"]!,
    MENU_CUISINE_LINKS["mediterranean"]!,
  ],
};

/**
 * Extracts a single verbatim sentence from already-approved editorial copy
 * for display pull quotes (never fabricating customer testimonials).
 */
export function extractApprovedPullQuote(paragraphs: readonly string[]): string {
  const joined = paragraphs.join(" ").trim();
  const sentences = joined
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 42 && s.length <= 165);
  return sentences[0] ?? paragraphs[0] ?? "";
}

export function getOccasionPullQuote(occasion: OccasionData, config: OccasionVisualConfig): string {
  const source =
    config.pullQuoteSource === "foodService"
      ? occasion.foodServiceParagraphs
      : occasion.contextParagraphs;
  return extractApprovedPullQuote(source);
}

/** Category-level bespoke editorial modules per Section 05 */
export const weddingJourneyDescriptors: Record<string, string> = {
  engagement: "First formal gathering of two families",
  mehendi: "Daytime warmth, music and lingering plates",
  haldi: "Bright rituals and light, fresh hospitality",
  sangeet: "Evening performances and lively food moments",
  "wedding-ceremony": "Composed service around sacred rituals",
  reception: "A grand evening table to close the celebration",
};

export const corporateProgrammeTimeline: readonly JourneyStage[] = [
  {
    number: "01",
    title: "Arrival",
    caption: "Welcome refreshments ready as guests register and orient themselves.",
  },
  {
    number: "02",
    title: "Programme",
    caption: "Quiet readiness behind the scenes while sessions or reveals hold focus.",
  },
  {
    number: "03",
    title: "Breaks",
    caption: "Crisp, accessible food service designed to keep schedules moving smoothly.",
  },
  {
    number: "04",
    title: "Meal",
    caption: "Balanced spreads built for conversation, dietary comfort and steady flow.",
  },
  {
    number: "05",
    title: "Continuation",
    caption: "Light closing hospitality or an evening transition as the day concludes.",
  },
];

export const privateHomeSequence: readonly (JourneyStage & { imageKey: EventImageKey })[] = [
  {
    number: "01",
    title: "The Space",
    caption:
      "Understanding the rooms, terrace, kitchen access and natural flow before deciding how food should be laid out.",
    imageKey: "private-home",
  },
  {
    number: "02",
    title: "The Food",
    caption:
      "Shaping a menu around familiar favourites, guests of different ages and the way people prefer to eat at home.",
    imageKey: "private-mediterranean",
  },
  {
    number: "03",
    title: "The Gathering",
    caption:
      "Service paced quietly around conversation so hosts remain present with their guests throughout.",
    imageKey: "private-main",
  },
];

export const privateMenuThemes = [
  {
    number: "01",
    title: "Familiar favourites",
    note: "Comforting dishes and regional classics people return to across generations.",
  },
  {
    number: "02",
    title: "A menu with variety",
    note: "Balanced courses, chaat counters and sharing spreads suited to varied tastes.",
  },
  {
    number: "03",
    title: "Food for the occasion",
    note: "Shaped around the time of day, setting and milestone being marked.",
  },
] as const;

export const communitySharedMealSequence: readonly (JourneyStage & {
  imageKey: EventImageKey;
})[] = [
  {
    number: "01",
    title: "Preparation",
    caption:
      "Respectful kitchen planning aligned with dietary traditions, timing and the scale of the gathering.",
    imageKey: "detail-prep",
  },
  {
    number: "02",
    title: "Serving",
    caption:
      "Clear, unhurried service rhythm that welcomes elders, families and large groups without crowding.",
    imageKey: "community-satvik",
  },
  {
    number: "03",
    title: "The Shared Table",
    caption:
      "Warm, consistent food from the first sitting to the last so everyone has an equal place at the table.",
    imageKey: "community-feast",
  },
];

export const largeScaleVenueFactors = [
  {
    id: "guest-movement",
    number: "01",
    label: "Guest movement",
    zone: "Circulation & Entry",
    summary:
      "How visitors enter, pause between attractions and gather during peaks determines where service should sit.",
  },
  {
    id: "service-points",
    number: "02",
    label: "Service points",
    zone: "Front-of-House Counters",
    summary:
      "Clear counter placement and readable flow prevent bottlenecks and keep food accessible across the site.",
  },
  {
    id: "preparation-areas",
    number: "03",
    label: "Preparation areas",
    zone: "Back-of-House Kitchen",
    summary:
      "Safe staging, power, water access and replenishment paths support freshness over long event hours.",
  },
  {
    id: "programme-timings",
    number: "04",
    label: "Programme timings",
    zone: "Schedule & Peaks",
    summary:
      "Intervals, match breaks, show times and exhibition rushes shape when service intensity rises.",
  },
] as const;

export const destinationPlanningPath: readonly JourneyStage[] = [
  {
    number: "01",
    title: "Location",
    caption:
      "Climate, travel distance and local surroundings shape what travels well and what feels natural to the destination.",
  },
  {
    number: "02",
    title: "Venue Facilities",
    caption:
      "Kitchen space, power, water and load-in conditions at the property guide the practical structure of the menu.",
  },
  {
    number: "03",
    title: "Preparation",
    caption:
      "Ingredients, culinary teams and mise en place are coordinated early so every function begins on schedule.",
  },
  {
    number: "04",
    title: "Service Plan",
    caption:
      "Multiple settings across a property—lawns, courtyards, terraces or halls—are sequenced around guest movement.",
  },
];

/**
 * Exact per-occasion visual configuration covering all 27 individual occasion pages
 * (Sections 06 and 07). Keys follow `<categorySlug>/<occasionSlug>`.
 */
export const occasionVisualConfigs: Record<string, OccasionVisualConfig> = {
  // ===== WEDDINGS (01 - 06) =====
  "weddings/engagement": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "wedding-table",
    heroImageOverride: "wedding-engagement-lounge",
    chapterImages: ["wedding-engagement-lounge", "private-sweets", "candlelit-silk-closeup"],
    chapterCaptions: [
      "Table composition for two families meeting formally",
      "Ornate gifting hampers welcoming guests into the celebration",
      "Candlelit silver chargers and folded linen composed for evening hospitality",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "How an engagement unfolds around the table.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Warm welcome drinks and light bites as both families greet one another.",
      },
      {
        number: "02",
        title: "Families come together",
        caption: "Formal moments and photographs paced without disrupting hospitality.",
      },
      {
        number: "03",
        title: "Celebration",
        caption: "A generous shared meal and sweets that linger with conversation.",
      },
    ],
    photoStoryKeys: ["wedding-engagement-lounge", "wedding-table", "editorial-sangeet-evening"],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "weddings/mehendi": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "diwan-lantern-table",
    heroImageOverride: "editorial-mehendi-hands",
    chapterImages: ["editorial-mehendi-hands", "wedding-chaat", "diwan-lantern-table"],
    chapterCaptions: [
      "Crisp street-inspired plates assembled fresh to order",
      "Chilled daytime beverages suited to sunlit afternoons",
      "Carved diwan lounge tables styled with brass lanterns, fruit and rose petals",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "A lively daytime rhythm built for lingering.",
    journeySteps: [
      {
        number: "01",
        title: "Guests arrive",
        caption: "Cool daytime refreshments as guests settle into the afternoon.",
      },
      {
        number: "02",
        title: "Ceremony and conversation",
        caption: "Easy-to-enjoy plates served around seating, music and henna artists.",
      },
      {
        number: "03",
        title: "Food and gathering",
        caption: "Interactive counters and comforting dishes guests revisit at leisure.",
      },
    ],
    photoStoryKeys: ["editorial-mehendi-hands", "diwan-lantern-table", "golden-cabana-lounge"],
    menuLinks: [
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "weddings/haldi": {
    heroVariant: "full-bleed",
    heroTone: "dark",
    secondaryHeroImageKey: "editorial-haldi-turmeric",
    heroImageOverride: "editorial-haldi-ceremony",
    chapterImages: ["editorial-haldi-ceremony", "detail-drinks-2", "daytime-orchid-table"],
    chapterCaptions: [
      "Sunlit pistachio satin tables styled with fresh green cymbidium orchids and gold chargers",
      "Airy daytime garden dining pavilion and silver chafing buffet tended by Diamond staff",
      "Wholesome traditional vegetarian preparations served cleanly for morning rituals",
    ],
    chapterLayout: "vertical-interlude",
    interludeImageKey: "daytime-orchid-table",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Unhurried morning hospitality around the ritual.",
    journeySteps: [
      {
        number: "01",
        title: "Gathering",
        caption: "Close family arrives to fresh morning refreshments and warm welcomes.",
      },
      {
        number: "02",
        title: "Rituals and photographs",
        caption: "Service stays uncluttered while the haldi ceremony takes centre stage.",
      },
      {
        number: "03",
        title: "Meal and celebration",
        caption: "A comforting, fresh daytime meal that brings everyone back to the table.",
      },
    ],
    photoStoryKeys: [
      "editorial-haldi-ceremony",
      "editorial-haldi-turmeric",
      "daytime-orchid-table",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["jain-satvik"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
    ],
    pullQuoteSource: "foodService",
  },
  "weddings/sangeet": {
    heroVariant: "dark-full",
    heroTone: "dark",
    secondaryHeroImageKey: "sangeet-diwan-lounge",
    heroImageOverride: "editorial-sangeet-evening",
    chapterImages: ["editorial-sangeet-evening", "largescale-wok", "wedding-sangeet-stage"],
    chapterCaptions: [
      "Plush lawn diwan lounges under a pleated gold canopy ready for guests between sets",
      "Crystal-chandeliered evening pavilion laid for formal dining",
      "Live high-flame cooking matching the evening's momentum",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Paced between stage moments and the dance floor.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "First-wave beverages and small bites greet guests before the stage opens.",
      },
      {
        number: "02",
        title: "Performances",
        caption: "Service stays attentive and unobtrusive while family performances unfold.",
      },
      {
        number: "03",
        title: "Breaks and food",
        caption: "Live counters and evening plates meet natural surges between acts.",
      },
      {
        number: "04",
        title: "Celebration continues",
        caption: "Sustained hospitality and desserts as the dance floor takes over.",
      },
    ],
    photoStoryKeys: ["editorial-sangeet-evening", "wedding-sangeet-stage", "sangeet-diwan-lounge"],
    menuLinks: [
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["oriental"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
    ],
    pullQuoteSource: "context",
  },
  "weddings/wedding-ceremony": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "daytime-mandap-ceremony",
    heroImageOverride: "editorial-wedding-ritual",
    chapterImages: ["editorial-wedding-ritual", "wedding-thali", "daytime-garden-pavilion"],
    chapterCaptions: [
      "Sunlit garden dining pavilion with hanging white orchid chandeliers ready for post-ceremony dining",
      "Traditional brass service honouring heritage flavours",
      "Dedicated Jain and Satvik options prepared with care",
    ],
    chapterLayout: "vertical-interlude",
    interludeImageKey: "daytime-garden-pavilion",
    journeyOrientation: "vertical",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "A composed cadence respecting every ritual.",
    journeySteps: [
      {
        number: "01",
        title: "Guest arrival",
        caption: "Gracious welcome refreshments as families gather and greet elders.",
      },
      {
        number: "02",
        title: "Ceremony",
        caption: "Quiet, thoughtful pacing aligned with sacred rituals and family timings.",
      },
      {
        number: "03",
        title: "Meal and hospitality",
        caption: "A dignified, generous wedding meal honouring tradition and preference.",
      },
    ],
    photoStoryKeys: [
      "editorial-wedding-ritual",
      "daytime-mandap-ceremony",
      "daytime-garden-pavilion",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["jain-satvik"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "weddings/reception": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "crimson-long-table",
    heroImageOverride: "grand-ballroom-reception",
    chapterImages: ["grand-ballroom-reception", "corporate-modern", "crimson-pavilion-chefs"],
    chapterCaptions: [
      "Grand indoor ballroom framed with crimson stage drapes, brass chandeliers and central dance floor",
      "Candlelit long burgundy head banquet table with rose candelabras and crystal stemware",
      "Uniformed Diamond Hospitality chefs tending the crimson evening banquet pavilion",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "From warm arrival to a lingering evening table.",
    journeySteps: [
      {
        number: "01",
        title: "Welcome",
        caption: "Composed arrival refreshments as guests enter the reception room.",
      },
      {
        number: "02",
        title: "Gathering",
        caption: "Conversation and greetings while guests move comfortably across the space.",
      },
      {
        number: "03",
        title: "Dinner and celebration",
        caption: "Full banquet dining and desserts bringing the wedding to a memorable close.",
      },
    ],
    photoStoryKeys: [
      "grand-ballroom-reception",
      "grand-red-carpet-entry",
      "evening-crimson-candelabra",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["european"]!,
    ],
    pullQuoteSource: "foodService",
  },

  // ===== CORPORATE (01 - 09) =====
  "corporate/product-launches": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "corporate-dining",
    heroImageOverride: "editorial-product-launch",
    chapterImages: ["editorial-product-launch", "asian-dimsum-counter", "corporate-dining"],
    chapterCaptions: [
      "Sleek outdoor Asian dim-sum and sushi counter aligned with a contemporary reveal",
      "Clean arrival refreshments ready ahead of the presentation",
      "Composed networking hospitality once the launch opens up",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Hospitality timed to the reveal.",
    journeySteps: [
      {
        number: "01",
        title: "Guest arrival",
        caption: "Composed welcome service as media, partners and clients arrive.",
      },
      {
        number: "02",
        title: "Product reveal",
        caption: "Zero disruption while the showcase and presentation hold full attention.",
      },
      {
        number: "03",
        title: "Interaction and networking",
        caption: "Refined, effortless plates that encourage conversation around the launch.",
      },
    ],
    photoStoryKeys: ["editorial-product-launch", "corporate-dining", "editorial-corporate-gala"],
    menuLinks: [
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["molecular-gastronomy"]!,
      MENU_CUISINE_LINKS["modern-indian"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/brand-activations": {
    heroVariant: "asymmetric-two",
    heroTone: "light",
    secondaryHeroImageKey: "editorial-exhibition-hall",
    heroImageOverride: "editorial-product-launch",
    chapterImages: ["editorial-product-launch", "corporate-drinks", "editorial-exhibition-hall"],
    chapterCaptions: [
      "Visually sharp live Asian tasting formats built for standing guests",
      "Ribbon-tied guest favour tins staged neatly for event takeaways",
      "Clean refreshment points supporting steady footfall",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Designed around visitor curiosity and movement.",
    journeySteps: [
      {
        number: "01",
        title: "Discovery",
        caption: "Inviting visual presentation that complements the brand environment.",
      },
      {
        number: "02",
        title: "Participation",
        caption: "Easy-to-hold portions that let visitors engage without juggling plates.",
      },
      {
        number: "03",
        title: "Food and engagement",
        caption: "Consistent quality maintained across continuous waves of guests.",
      },
    ],
    photoStoryKeys: ["editorial-product-launch", "editorial-exhibition-hall", "corporate-dining"],
    menuLinks: [
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["oriental"]!,
      MENU_CUISINE_LINKS["mediterranean"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/annual-meets": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "editorial-corporate-gala",
    heroImageOverride: "editorial-conference-stage",
    chapterImages: ["editorial-conference-stage", "corporate-italian", "editorial-corporate-gala"],
    chapterCaptions: [
      "Expansive draped banquet hall and buffet line serving full organisations smoothly",
      "Structured refreshment service between leadership addresses",
      "Meticulous front-of-house staging ahead of shared breaks",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Structured around a full organisation programme.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Smooth welcome hospitality as teams gather across locations.",
      },
      {
        number: "02",
        title: "Main programme",
        caption: "Quiet preparation behind the schedule while leadership sessions run.",
      },
      {
        number: "03",
        title: "Shared break",
        caption: "Efficient counter flow so everyone enjoys their meal without queuing delays.",
      },
      {
        number: "04",
        title: "Celebration or close",
        caption: "Warm evening hospitality or closing refreshments as the meet wraps.",
      },
    ],
    photoStoryKeys: [
      "editorial-conference-stage",
      "editorial-corporate-gala",
      "largescale-outdoor",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["oriental"]!,
    ],
    pullQuoteSource: "foodService",
  },
  "corporate/award-nights": {
    heroVariant: "dark-full",
    heroTone: "dark",
    secondaryHeroImageKey: "evening-crimson-candelabra",
    heroImageOverride: "editorial-corporate-gala",
    chapterImages: ["editorial-corporate-gala", "corporate-modern", "grand-red-carpet-entry"],
    chapterCaptions: [
      "Candlelit burgundy head banquet table with rose candelabras prepared before recognition begins",
      "Uniformed Diamond chefs standing ready behind the crimson buffet pavilion",
      "Formal crimson velvet dining tables paced cleanly around stage honours",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "An evening sequence paced around the stage.",
    journeySteps: [
      {
        number: "01",
        title: "Welcome",
        caption: "Composed arrival refreshments as nominees and guests take their seats.",
      },
      {
        number: "02",
        title: "Recognition programme",
        caption: "Attentive, quiet service timing that keeps focus on the awards.",
      },
      {
        number: "03",
        title: "Meal",
        caption: "A polished evening dinner served smoothly as the programme pauses.",
      },
      {
        number: "04",
        title: "Celebration",
        caption: "Desserts and closing hospitality as winners and teams celebrate.",
      },
    ],
    photoStoryKeys: [
      "editorial-corporate-gala",
      "grand-red-carpet-entry",
      "evening-crimson-candelabra",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/conferences": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "editorial-exhibition-hall",
    heroImageOverride: "editorial-conference-stage",
    chapterImages: ["editorial-conference-stage", "detail-menu", "editorial-exhibition-hall"],
    chapterCaptions: [
      "Bright daytime luncheon tables laid cleanly for multi-session delegates",
      "Organised front-of-house staging ahead of punctual break windows",
      "Crisp refreshment service keeping focus steady between panels",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Catering aligned to every conference interval.",
    journeySteps: [
      {
        number: "01",
        title: "Registration",
        caption: "Morning welcome beverages ready as delegates check in.",
      },
      {
        number: "02",
        title: "Sessions",
        caption: "Quiet kitchen replenishment while keynotes and panels are underway.",
      },
      {
        number: "03",
        title: "Refreshment breaks",
        caption: "Fast, uncluttered foyer service built for short scheduled windows.",
      },
      {
        number: "04",
        title: "Lunch",
        caption: "Fresh, well-paced midday dining across varied dietary preferences.",
      },
      {
        number: "05",
        title: "Sessions continue",
        caption: "Afternoon refreshments keeping energy steady until closing remarks.",
      },
    ],
    photoStoryKeys: ["editorial-conference-stage", "editorial-exhibition-hall", "detail-prep"],
    menuLinks: [
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["mediterranean"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/town-halls": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "editorial-conference-stage",
    heroImageOverride: "editorial-exhibition-hall",
    chapterImages: ["editorial-exhibition-hall", "corporate-drinks", "editorial-conference-stage"],
    chapterCaptions: [
      "Accessible counter layouts serving an entire organisation at once",
      "Prepared ahead of schedule for punctual shared breaks",
      "Simple, inclusive menus welcoming every department",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Collective hospitality built for shared breaks.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Efficient welcome service as teams gather in one room.",
      },
      {
        number: "02",
        title: "Main gathering",
        caption: "Counters staged cleanly for immediate service the moment talks pause.",
      },
      {
        number: "03",
        title: "Shared break",
        caption: "Clear movement lines so large groups dine together without friction.",
      },
      {
        number: "04",
        title: "Programme continues",
        caption: "Tidy reset keeping the venue composed for the closing session.",
      },
    ],
    hasVenueDiagram: true,
    photoStoryKeys: ["editorial-exhibition-hall", "editorial-conference-stage", "detail-prep"],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
    ],
    pullQuoteSource: "foodService",
  },
  "corporate/boardroom-dinners": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "candlelit-silk-closeup",
    heroImageOverride: "editorial-boardroom-dining",
    chapterImages: ["editorial-boardroom-dining", "corporate-modern", "candlelit-silk-closeup"],
    chapterCaptions: [
      "Measured silver chargers, crystal stemware and candlelight for quiet conversation",
      "Intimate round evening table dressed with warm lanterns and fresh citrus",
      "Composed twilight dining where discretion and pacing matter most",
    ],
    chapterLayout: "vertical-interlude",
    journeyOrientation: "vertical",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Quiet, measured service around one table.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Unobtrusive welcome refreshments as guests arrive.",
      },
      {
        number: "02",
        title: "Seating",
        caption: "Composed table settings prepared for focused, private discussion.",
      },
      {
        number: "03",
        title: "Dining",
        caption: "Thoughtfully paced courses attentive to dietary preferences.",
      },
      {
        number: "04",
        title: "Conversation",
        caption: "Refined closing bites and beverages without interrupting the room.",
      },
    ],
    photoStoryKeys: [
      "editorial-boardroom-dining",
      "candlelit-citrus-table",
      "editorial-institutional-hall",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["mediterranean"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/team-celebrations": {
    heroVariant: "asymmetric-two",
    heroTone: "light",
    secondaryHeroImageKey: "courtyard-cabana-lawn",
    heroImageOverride: "editorial-private-courtyard",
    chapterImages: ["editorial-private-courtyard", "largescale-wok", "courtyard-cabana-lawn"],
    chapterCaptions: [
      "Relaxed outdoor lounge seating encouraging informal conversation",
      "Live stations adding energy as the workday shifts to celebration",
      "Approachable desserts that give the team a shared finale",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Shifting the mood from workday to shared celebration.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Welcoming refreshments easing the transition out of working hours.",
      },
      {
        number: "02",
        title: "Gathering",
        caption: "Casual, sociable plates as colleagues mingle across teams.",
      },
      {
        number: "03",
        title: "Meal",
        caption: "Generous variety catering comfortably to diverse tastes.",
      },
      {
        number: "04",
        title: "Shared celebration",
        caption: "Sweets and lively closing moments that feel genuinely celebratory.",
      },
    ],
    photoStoryKeys: [
      "editorial-private-courtyard",
      "courtyard-cabana-lawn",
      "editorial-product-launch",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["oriental"]!,
      MENU_CUISINE_LINKS["american"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
    ],
    pullQuoteSource: "context",
  },
  "corporate/institutional-gatherings": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "gold-garden-banquet",
    heroImageOverride: "editorial-institutional-hall",
    chapterImages: ["editorial-institutional-hall", "wedding-thali", "gold-garden-banquet"],
    chapterCaptions: [
      "Abundant golden garden buffet layouts reflecting institutional poise",
      "Formal outdoor lawn seating with attentive bar and dining service",
      "Inclusive traditional and contemporary vegetarian spreads",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Orderly, gracious hospitality for formal institutions.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Courteous welcome service as guests and dignitaries arrive.",
      },
      {
        number: "02",
        title: "Programme",
        caption: "Measured pacing aligned with speeches, ceremonies or convocations.",
      },
      {
        number: "03",
        title: "Meal",
        caption: "Well-organised shared dining serving varied age groups comfortably.",
      },
      {
        number: "04",
        title: "Closing",
        caption: "Graceful wrap-up maintaining the decorum of the institution.",
      },
    ],
    photoStoryKeys: [
      "editorial-institutional-hall",
      "gold-garden-banquet",
      "editorial-corporate-gala",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["jain-satvik"]!,
    ],
    pullQuoteSource: "foodService",
  },

  // ===== PRIVATE (01 - 05) =====
  "private/birthdays": {
    heroVariant: "full-bleed",
    heroTone: "dark",
    secondaryHeroImageKey: "courtyard-cabana-lawn",
    heroImageOverride: "editorial-private-courtyard",
    chapterImages: ["editorial-private-courtyard", "private-sweets", "courtyard-cabana-lawn"],
    chapterCaptions: [
      "Warm evening lawn cabanas and fire-pit lounges built for milestone gatherings",
      "Thematic entrance styling setting a memorable celebration tone from arrival",
      "Celebration sweets and desserts anchoring the milestone",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Built around the warmth of a personal milestone.",
    journeySteps: [
      {
        number: "01",
        title: "Welcome",
        caption: "Inviting snacks and refreshments as friends and family arrive.",
      },
      {
        number: "02",
        title: "Celebration",
        caption: "Lively food moments paced around toasts, music and milestone traditions.",
      },
      {
        number: "03",
        title: "Shared meal",
        caption: "Comforting favourites and desserts that feel chosen for the host.",
      },
    ],
    photoStoryKeys: [
      "editorial-private-courtyard",
      "courtyard-cabana-lawn",
      "arabian-themed-entrance",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "private/anniversaries": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "candlelit-citrus-table",
    heroImageOverride: "editorial-boardroom-dining",
    chapterImages: ["editorial-boardroom-dining", "wedding-dessert", "poolside-lantern-detail"],
    chapterCaptions: [
      "Silver rose candelabra and crystal stemware styled for an intimate evening",
      "Rose-petal and glass-lantern walkways welcoming guests beside the water",
      "Finishing touches and sweet hampers honouring years shared together",
    ],
    chapterLayout: "vertical-interlude",
    journeyOrientation: "vertical",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "An unhurried evening centred on closeness.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Warm welcome drinks in an intimate, unhurried atmosphere.",
      },
      {
        number: "02",
        title: "Gathering",
        caption: "Close family and friends reconnecting before dinner.",
      },
      {
        number: "03",
        title: "Dining",
        caption: "A thoughtful, deeply personal meal paced for conversation.",
      },
      {
        number: "04",
        title: "Celebration",
        caption: "Sweets and quiet evening hospitality that lingers.",
      },
    ],
    photoStoryKeys: [
      "editorial-boardroom-dining",
      "candlelit-citrus-table",
      "evening-crimson-candelabra",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["modern-indian"]!,
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "private/baby-showers": {
    heroVariant: "asymmetric-two",
    heroTone: "light",
    secondaryHeroImageKey: "daytime-orchid-portrait",
    heroImageOverride: "daytime-garden-pavilion",
    chapterImages: ["daytime-garden-pavilion", "private-mediterranean", "daytime-orchid-table"],
    chapterCaptions: [
      "Pistachio satin tables tucked with fresh green orchids for a sunlit gathering",
      "Cascading white orchid chandeliers framing daytime buffet hospitality",
      "Thoughtful sweet hampers marking a joyful arrival",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Gentle daytime hosting with warmth at every step.",
    journeySteps: [
      {
        number: "01",
        title: "Welcome",
        caption: "Fresh daytime refreshments greeting guests into a bright space.",
      },
      {
        number: "02",
        title: "Gathering",
        caption: "Easy conversation, blessings and photographs without hurry.",
      },
      {
        number: "03",
        title: "Shared meal",
        caption: "Light, nourishing dishes and familiar favourites suited to daytime dining.",
      },
      {
        number: "04",
        title: "Celebration",
        caption: "Delicate sweets and warm farewells as the afternoon closes.",
      },
    ],
    photoStoryKeys: ["daytime-garden-pavilion", "daytime-orchid-table", "daytime-orchid-portrait"],
    menuLinks: [
      MENU_CUISINE_LINKS["mediterranean"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "foodService",
  },
  "private/family-gatherings": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "golden-cabana-lounge",
    heroImageOverride: "editorial-private-courtyard",
    chapterImages: ["editorial-private-courtyard", "wedding-thali", "golden-cabana-lounge"],
    chapterCaptions: [
      "Generous Indian dishes bridging three generations",
      "Regional comfort foods prepared with familiar care",
      "Traditional sweets shared long after the main course",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Unhurried tables where generations meet.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Familiar welcome snacks as relatives arrive across different times.",
      },
      {
        number: "02",
        title: "Gathering",
        caption: "Stories and laughter before everyone sits down together.",
      },
      {
        number: "03",
        title: "Shared meal",
        caption: "Comforting, inclusive food mindful of elders, children and dietary needs.",
      },
      {
        number: "04",
        title: "Time together",
        caption: "Sweets, warm drinks and unhurried hosting that lets the family stay present.",
      },
    ],
    photoStoryKeys: [
      "editorial-private-courtyard",
      "golden-cabana-lounge",
      "candlelit-citrus-table",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["jain-satvik"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "private/house-parties": {
    heroVariant: "full-bleed",
    heroTone: "dark",
    secondaryHeroImageKey: "poolside-orchid-table",
    heroImageOverride: "editorial-private-courtyard",
    chapterImages: ["editorial-private-courtyard", "private-mediterranean", "golden-cabana-lounge"],
    chapterCaptions: [
      "Intimate courtyard cabana lounge draped for unhurried evening hosting",
      "Poolside evening table glowing with orchids, citrus and turquoise candlelight",
      "Quiet, tidy service staging respecting the rhythm of a private residence",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Effortless hosting inside your own space.",
    journeySteps: [
      {
        number: "01",
        title: "Guests arrive",
        caption: "Ready-to-enjoy bites and chilled drinks as the evening opens.",
      },
      {
        number: "02",
        title: "Food and conversation",
        caption: "Thoughtfully spaced replenishment that fits naturally into home rooms.",
      },
      {
        number: "03",
        title: "Gathering continues",
        caption: "Warm comfort plates and desserts while the host stays with friends.",
      },
    ],
    photoStoryKeys: [
      "editorial-private-courtyard",
      "golden-cabana-lounge",
      "poolside-orchid-table",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["mediterranean"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["oriental"]!,
    ],
    pullQuoteSource: "foodService",
  },

  // ===== COMMUNITY (01 - 03) =====
  "community/religious-cultural-gatherings": {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "editorial-community-rangoli",
    heroImageOverride: "editorial-community-diwali",
    chapterImages: [
      "editorial-community-diwali",
      "community-satvik",
      "editorial-community-rangoli",
    ],
    chapterCaptions: [
      "Pure Satvik and traditional preparations handled with respect",
      "Familiar heritage flavours tailored to community customs",
      "Disciplined kitchen preparation honouring dietary guidelines",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Quiet, respectful hospitality around tradition.",
    journeySteps: [
      {
        number: "01",
        title: "Preparation",
        caption: "Thoughtful kitchen setup aligned with dietary practices and timings.",
      },
      {
        number: "02",
        title: "Gathering and rituals",
        caption: "Calm, unobtrusive readiness while prayers and cultural traditions unfold.",
      },
      {
        number: "03",
        title: "Shared meal",
        caption: "Warm, generous vegetarian dining welcoming every generation equally.",
      },
    ],
    photoStoryKeys: [
      "editorial-community-diwali",
      "editorial-community-rangoli",
      "community-feast",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["jain-satvik"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "community/community-feasts": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "detail-haveli",
    heroImageOverride: "community-feast",
    chapterImages: ["community-feast", "wedding-thali", "detail-haveli"],
    chapterCaptions: [
      "Steady kitchen preparation sustaining quality across sittings",
      "Generous brass and traditional service welcoming large groups",
      "Organised communal dining where everyone feels looked after",
    ],
    chapterLayout: "vertical-interlude",
    interludeImageKey: "community-main",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Consistency from the first sitting to the last.",
    journeySteps: [
      {
        number: "01",
        title: "Preparation",
        caption: "Coordinated kitchen workflows built for warmth and steady replenishment.",
      },
      {
        number: "02",
        title: "Serving",
        caption: "Clear, gracious service rhythm welcoming families and elders smoothly.",
      },
      {
        number: "03",
        title: "Shared meal",
        caption: "Abundant, familiar dishes served with equal care to every guest.",
      },
    ],
    photoStoryKeys: ["community-feast", "editorial-community-gate", "detail-haveli"],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["jain-satvik"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "context",
  },
  "community/festival-gatherings": {
    heroVariant: "full-bleed",
    heroTone: "dark",
    secondaryHeroImageKey: "editorial-community-diwali",
    heroImageOverride: "editorial-community-gate",
    chapterImages: ["editorial-community-gate", "largescale-street", "editorial-community-diwali"],
    chapterCaptions: [
      "Festive seasonal spreads honouring cultural celebrations",
      "Lively snack and chaat stations suited to joyful evenings",
      "Traditional mithai central to every festival table",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Warmth, rhythm and seasonal abundance.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Festive greetings and seasonal refreshments as families gather.",
      },
      {
        number: "02",
        title: "Celebration",
        caption: "Cultural music, dance and shared community moments across the venue.",
      },
      {
        number: "03",
        title: "Food and gathering",
        caption: "Generous festive food and mithai keeping the energy vibrant throughout.",
      },
    ],
    photoStoryKeys: ["editorial-community-gate", "editorial-community-diwali", "detail-haveli"],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["desserts"]!,
    ],
    pullQuoteSource: "foodService",
  },

  // ===== LARGE SCALE (01 - 04) =====
  "large-scale/exhibitions": {
    heroVariant: "panoramic",
    heroTone: "dark",
    secondaryHeroImageKey: "largescale-outdoor",
    heroImageOverride: "editorial-exhibition-hall",
    chapterImages: ["editorial-exhibition-hall", "corporate-italian", "largescale-outdoor"],
    chapterCaptions: [
      "Venue-aligned service zones designed for steady footfall",
      "Clean, practical food options built for busy exhibition hours",
      "Structured back-of-house staging maintaining consistency all day",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Hospitality built around a moving exhibition floor.",
    journeySteps: [
      {
        number: "01",
        title: "Visitor arrival",
        caption: "Accessible refreshment points welcoming exhibitors and early visitors.",
      },
      {
        number: "02",
        title: "Exhibition activity",
        caption: "Continuous readiness across varied peak waves during open hours.",
      },
      {
        number: "03",
        title: "Food break",
        caption: "Fast, well-organised service zones that minimise waiting time.",
      },
      {
        number: "04",
        title: "Return to event",
        caption: "Neat, sustained hospitality supporting afternoon meetings and displays.",
      },
    ],
    hasVenueDiagram: true,
    photoStoryKeys: [
      "editorial-exhibition-hall",
      "largescale-outdoor",
      "editorial-conference-stage",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["european"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
    ],
    pullQuoteSource: "context",
  },
  "large-scale/sports-events": {
    heroVariant: "full-bleed",
    heroTone: "dark",
    secondaryHeroImageKey: "largescale-outdoor",
    heroImageOverride: "editorial-sports-terrace",
    chapterImages: ["editorial-sports-terrace", "detail-american", "largescale-outdoor"],
    chapterCaptions: [
      "Practical, hearty plates ready for intense interval surges",
      "Hydrating, fast-moving refreshment service for open venues",
      "High-energy counter formats suited to spectators and teams",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Paced to the rhythm of play and intervals.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Quick pre-match refreshments as spectators and teams arrive.",
      },
      {
        number: "02",
        title: "Competition",
        caption: "Kitchens staged and timed precisely ahead of scheduled intervals.",
      },
      {
        number: "03",
        title: "Break",
        caption: "High-clarity counter flow serving peak demand swiftly and cleanly.",
      },
      {
        number: "04",
        title: "Event continues",
        caption: "Sustained hospitality through the closing rounds and presentations.",
      },
    ],
    photoStoryKeys: ["editorial-sports-terrace", "largescale-outdoor", "editorial-exhibition-hall"],
    menuLinks: [
      MENU_CUISINE_LINKS["american"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
    ],
    pullQuoteSource: "foodService",
  },
  "large-scale/concerts": {
    heroVariant: "dark-full",
    heroTone: "dark",
    secondaryHeroImageKey: "crimson-pavilion-chefs",
    heroImageOverride: "editorial-concert-night",
    chapterImages: ["editorial-concert-night", "largescale-wok", "crimson-pavilion-chefs"],
    chapterCaptions: [
      "Evening VIP hospitality pavilion tended by uniformed Diamond chefs behind the buffet",
      "Fast, aromatic live stations handling evening crowd waves",
      "Handheld street-food formats suited to standing venues",
    ],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Service timed around doors, sets and encores.",
    journeySteps: [
      {
        number: "01",
        title: "Guest arrival",
        caption: "Counters open early as audiences arrive and settle into the venue.",
      },
      {
        number: "02",
        title: "Pre-show gathering",
        caption: "Energetic food and beverage service building anticipation before the main set.",
      },
      {
        number: "03",
        title: "Service periods",
        caption: "Clean replenishment supporting intermissions and lounge guests.",
      },
      {
        number: "04",
        title: "Closing",
        caption: "Orderly late-evening wrap-up as crowds depart.",
      },
    ],
    photoStoryKeys: [
      "editorial-concert-night",
      "crimson-pavilion-chefs",
      "editorial-community-gate",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["oriental"]!,
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["american"]!,
    ],
    pullQuoteSource: "context",
  },
  "large-scale/festivals": {
    heroVariant: "asymmetric-two",
    heroTone: "light",
    secondaryHeroImageKey: "editorial-concert-night",
    heroImageOverride: "editorial-community-gate",
    chapterImages: ["editorial-community-gate", "wedding-chaat", "editorial-concert-night"],
    chapterCaptions: [
      "Vibrant food stalls matching an open-air festival atmosphere",
      "Live cooking counters adding energy and aroma across the grounds",
      "Diverse vegetarian favourites welcoming wide public audiences",
    ],
    chapterLayout: "staggered-mosaic",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "Sustained hospitality across open festival hours.",
    journeySteps: [
      {
        number: "01",
        title: "Arrival",
        caption: "Welcoming food zones positioned naturally along main festival walkways.",
      },
      {
        number: "02",
        title: "Activities and performances",
        caption: "Steady preparation keeping counters fresh throughout long schedules.",
      },
      {
        number: "03",
        title: "Food experiences",
        caption: "Varied flavours and accessible counters becoming part of the festival draw.",
      },
      {
        number: "04",
        title: "Gathering continues",
        caption: "Reliable service carrying cleanly from afternoon into evening crowds.",
      },
    ],
    photoStoryKeys: [
      "editorial-community-gate",
      "editorial-concert-night",
      "arabian-themed-entrance",
    ],
    menuLinks: [
      MENU_CUISINE_LINKS["chaat-bazaar"]!,
      MENU_CUISINE_LINKS["indian-classics"]!,
      MENU_CUISINE_LINKS["oriental"]!,
    ],
    pullQuoteSource: "foodService",
  },
};

export function getOccasionVisualConfig(
  categorySlug: EventCategorySlug,
  occasionSlug: string,
): OccasionVisualConfig {
  const key = `${categorySlug}/${occasionSlug}`;
  const found = occasionVisualConfigs[key];
  if (found) return found;
  return {
    heroVariant: "split",
    heroTone: "light",
    secondaryHeroImageKey: "detail-menu",
    chapterImages: ["detail-menu", "detail-featured", "detail-philosophy"],
    chapterCaptions: ["Food preparation", "Table presentation", "Attentive hospitality"],
    chapterLayout: "asymmetric-2-1",
    journeyOrientation: "horizontal",
    journeyEyebrow: "THE EVENT IN MOTION",
    journeyHeadline: "How hospitality moves with the occasion.",
    journeySteps: [
      { number: "01", title: "Arrival", caption: "Welcome hospitality as guests arrive." },
      { number: "02", title: "Gathering", caption: "Food paced around the central occasion." },
      { number: "03", title: "Shared table", caption: "A warm meal bringing everyone together." },
    ],
    photoStoryKeys: ["detail-menu", "detail-featured", "detail-philosophy"],
    menuLinks: categoryMenuLinks[categorySlug],
    pullQuoteSource: "context",
  };
}
