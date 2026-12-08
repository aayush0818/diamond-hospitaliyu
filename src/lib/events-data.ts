/**
 * Pure data and routing helpers for the Diamond Hospitality Events experience.
 * Kept free of DOM and binary image imports so it runs cleanly in SSR and node:test.
 */

export type EventCategorySlug =
  "weddings" | "corporate" | "private" | "community" | "large-scale" | "destinations";

export type EventImageKey =
  | "events-hero"
  | "wedding-main"
  | "wedding-hall"
  | "wedding-table"
  | "wedding-chaat"
  | "wedding-dessert"
  | "wedding-thali"
  | "wedding-engagement-lounge"
  | "wedding-sangeet-stage"
  | "wedding-royal-stage"
  | "wedding-royal-stage-portrait"
  | "wedding-royal-buffet"
  | "evening-crimson-candelabra"
  | "grand-red-carpet-entry"
  | "sangeet-diwan-lounge"
  | "golden-cabana-lounge"
  | "gold-garden-banquet"
  | "asian-dimsum-counter"
  | "arabian-themed-entrance"
  | "poolside-lantern-detail"
  | "candlelit-citrus-table"
  | "poolside-orchid-table"
  | "diwan-lantern-table"
  | "candlelit-silk-closeup"
  | "courtyard-cabana-lawn"
  | "victorian-dining-tables"
  | "victorian-candelabra-portrait"
  | "crimson-pavilion-chefs"
  | "crimson-long-table"
  | "crimson-pavilion-portrait"
  | "daytime-mandap-ceremony"
  | "daytime-orchid-table"
  | "daytime-orchid-portrait"
  | "daytime-garden-pavilion"
  | "grand-ballroom-reception"
  | "guest-favour-hampers"
  | "corporate-main"
  | "corporate-dining"
  | "corporate-modern"
  | "corporate-drinks"
  | "corporate-italian"
  | "private-main"
  | "private-home"
  | "private-sweets"
  | "private-mediterranean"
  | "private-gift"
  | "community-main"
  | "community-feast"
  | "community-satvik"
  | "community-regional"
  | "largescale-main"
  | "largescale-outdoor"
  | "largescale-wok"
  | "largescale-street"
  | "destination-main"
  | "destination-setting"
  | "detail-philosophy"
  | "detail-featured"
  | "detail-menu"
  | "detail-drinks-2"
  | "detail-gem"
  | "detail-prep"
  | "detail-molecular"
  | "detail-american"
  | "detail-haveli"
  | "detail-wok-alt"
  | "editorial-sangeet-evening"
  | "editorial-haldi-ceremony"
  | "editorial-haldi-turmeric"
  | "editorial-mehendi-hands"
  | "editorial-wedding-ritual"
  | "editorial-corporate-gala"
  | "editorial-product-launch"
  | "editorial-conference-stage"
  | "editorial-boardroom-dining"
  | "editorial-institutional-hall"
  | "editorial-private-courtyard"
  | "editorial-community-diwali"
  | "editorial-community-rangoli"
  | "editorial-community-gate"
  | "editorial-exhibition-hall"
  | "editorial-sports-terrace"
  | "editorial-concert-night"
  | "editorial-destination-udaipur"
  | "editorial-destination-jaipur"
  | "editorial-destination-lakepalace";

export interface EventFaqItem {
  question: string;
  answer: string;
}

export interface OccasionConsideration {
  title: string;
  body: string;
}

export interface OccasionData {
  slug: string;
  number: string;
  title: string;
  /** Short editorial subtitle used on the parent category page */
  categoryHeadline: string;
  /** 60-100 word introduction shown on the parent category page */
  categoryDescription: string;
  /** Individual occasion page hero headline */
  heroHeadline: string;
  /** Two hero introduction paragraphs on the individual occasion page */
  heroParagraphs: readonly [string, string];
  /** Distinct "Occasion in Context" narrative (never repeating the category intro) */
  contextEyebrow: string;
  contextHeadline: string;
  contextParagraphs: readonly [string, string];
  /** Three event-specific food experience considerations */
  considerations: readonly [OccasionConsideration, OccasionConsideration, OccasionConsideration];
  /** Dedicated Food and Service planning narrative */
  foodServiceHeadline: string;
  foodServiceParagraphs: readonly [string, string];
  /** Bespoke closing line for the occasion CTA */
  closingLine: string;
  /** Primary hero image key */
  heroImageKey: EventImageKey;
  /** Secondary food/service editorial image key */
  featureImageKey: EventImageKey;
  /** Curated 3-4 gallery image keys */
  galleryKeys: readonly EventImageKey[];
}

export interface EventCategoryData {
  slug: EventCategorySlug;
  number: string;
  name: string;
  /** Tile summary displayed on /events mosaic */
  tileDescription: string;
  /** Hero eyebrow on /events/:category */
  eyebrow: string;
  /** Hero headline lines (desktop & mobile) */
  heroLines: readonly string[];
  heroMobileLines: readonly string[];
  heroSupporting: string;
  /** Primary image key for landing tile & category hero */
  heroImageKey: EventImageKey;
  /** Two-column category introduction */
  introEyebrow: string;
  introHeadline: string;
  introParagraphs: readonly string[];
  /** Sub-events section header (unused on destinations) */
  occasionsEyebrow: string;
  occasionsHeadline: string;
  occasionsIntro: string;
  /** Category-specific food & service consideration band */
  featureEyebrow: string;
  featureHeadline: string;
  featureParagraphs: readonly string[];
  featureImageKey: EventImageKey;
  featureSecondaryImageKey: EventImageKey;
  /** Visual styling personality so no two category pages feel identical */
  featureTone: "charcoal" | "linen" | "softwhite" | "paper";
  /** Curated category gallery image keys */
  galleryKeys: readonly EventImageKey[];
  /** Category-specific FAQs */
  faqs: readonly EventFaqItem[];
  /** Closing CTA copy */
  closingEyebrow: string;
  closingHeadline: string;
  closingBody: string;
  closingCtaLabel: string;
  /** Exact ordered list of individual occasions (empty for destinations) */
  occasions: readonly OccasionData[];
}

export interface DestinationBandItem {
  id: string;
  label: string;
  summary: string;
  detail: string;
}

export interface DestinationModuleItem {
  number: string;
  title: string;
  body: string;
  imageKey: EventImageKey;
}

export const eventsLandingCopy = {
  hero: {
    eyebrow: "DIAMOND EVENTS",
    headlineLines: ["Every occasion has its own way", "of bringing people together."],
    mobileHeadlineLines: ["Every occasion has", "its own way of", "bringing people", "together."],
    supportingParagraphs: [
      "A wedding unfolds across days. A boardroom dinner asks for a different kind of attention. A family gathering has its own familiar rhythm.",
      "Different occasions call for different food, different service and a different understanding of the people around the table. We bring that thought to every gathering we are part of.",
    ],
    ctaLabel: "Explore the occasions",
    imageKey: "events-hero" as EventImageKey,
  },
  intro: {
    eyebrow: "THE OCCASION COMES FIRST",
    headline: "No two gatherings ask for the same thing.",
    paragraphs: [
      "The food at an event is never separate from the event itself. It is part of the welcome, the pauses between moments, the conversations that run longer than expected and the celebrations that bring everyone into the same room.",
      "A wedding, a corporate gathering and a family celebration may all bring people around a table, but what works for each can be very different.",
      "At Diamond, we look at the occasion first. The people, the setting, the timing and the food all have a part to play in shaping the experience.",
    ],
  },
  mosaic: {
    eyebrow: "FIND YOUR OCCASION",
    headline: "Six settings. Countless ways to gather.",
    supporting:
      "From the rituals of a wedding to the energy of a public celebration, explore the different occasions Diamond caters.",
  },
  pillars: {
    eyebrow: "BEYOND THE INVITATION",
    headline: "The best gatherings have a lot happening behind them.",
    intro: [
      "A finished table is only one part of an event. Before guests arrive, choices have been made about what will be served, when it will appear, how people will move through the space and how the food will fit the occasion.",
      "We bring these considerations into the catering conversation from the beginning.",
    ],
    items: [
      {
        number: "01",
        label: "THE MENU",
        headline: "Food that fits the gathering.",
        body: "The menu should feel appropriate to the people, the occasion and the way the event will unfold. Familiar dishes, new flavours, traditional preferences and dietary requirements all deserve consideration.",
        primaryImageKey: "detail-menu" as EventImageKey,
        secondaryImageKey: "detail-featured" as EventImageKey,
      },
      {
        number: "02",
        label: "THE RHYTHM",
        headline: "Service that understands the occasion.",
        body: "The pace of a wedding is different from that of a conference or a family lunch. Food service should be considered around the moments that matter, rather than treated as an interruption.",
        primaryImageKey: "wedding-chaat" as EventImageKey,
        secondaryImageKey: "detail-drinks-2" as EventImageKey,
      },
      {
        number: "03",
        label: "THE SETTING",
        headline: "A different room changes the experience.",
        body: "The venue, the guest movement, the arrangement of tables and the available preparation space all influence how catering should be approached.",
        primaryImageKey: "wedding-hall" as EventImageKey,
        secondaryImageKey: "detail-philosophy" as EventImageKey,
      },
    ],
  },
  experience: {
    eyebrow: "THE DIAMOND EXPERIENCE",
    headline: "A little more thought goes into every table.",
    body: "From the first menu conversation to the moment food is served, every occasion brings its own details. Our approach starts with understanding those details and building the food experience around them.",
    ctaLabel: "Discover the Diamond approach",
    primaryImageKey: "wedding-table" as EventImageKey,
    secondaryImageKey: "wedding-dessert" as EventImageKey,
  },
  gallery: {
    eyebrow: "A LOOK AT DIAMOND EVENTS",
    headline: "Different occasions. Different stories.",
    body: "A glimpse of the tables, food, people and settings that make each event its own.",
    ctaLabel: "Explore the gallery",
    imageKeys: [
      "wedding-main",
      "detail-menu",
      "corporate-main",
      "wedding-chaat",
      "private-main",
      "community-main",
    ] as readonly EventImageKey[],
  },
  faq: {
    eyebrow: "COMMON QUESTIONS",
    headline: "A few things worth knowing.",
    items: [
      {
        question: "What types of events does Diamond cater?",
        answer:
          "Diamond caters weddings, corporate gatherings, private celebrations, community occasions, large-scale events and destination events. Each occasion is approached according to its guest profile, setting, menu requirements and service needs.",
      },
      {
        question: "Can menus be customised for an occasion?",
        answer:
          "Yes. Menu discussions can take the occasion, cuisine preferences, guest profile, dietary requirements and service format into account. The final menu is shaped around the brief.",
      },
      {
        question: "Can Diamond cater at a venue chosen by us?",
        answer:
          "Venue and preparation conditions can differ from one location to another. Share the venue details during the enquiry so the catering requirements can be discussed properly.",
      },
      {
        question: "How do we begin planning the food for an event?",
        answer:
          "Start with the event date, location, approximate guest count and type of occasion. The Diamond team can then understand the requirements and discuss the next steps.",
      },
    ] as readonly EventFaqItem[],
  },
  closing: {
    eyebrow: "LET'S BEGIN",
    headline: "Tell us what you're bringing people together for.",
    body: "Share a little about the occasion. We'll take it from there and start a conversation around the food, the people and the experience you have in mind.",
    ctaLabel: "Plan your event",
  },
} as const;

export const destinationsPageContent = {
  locationSection: {
    eyebrow: "LOCATION & LOGISTICS",
    headline: "The location changes the plan.",
    paragraphs: [
      "A familiar menu may need to be approached differently when the kitchen, ingredients, equipment and service areas are somewhere else.",
      "The starting point is a detailed conversation about the venue, the event schedule, expected guests, preparation facilities and what the host wants the experience to feel like.",
    ],
    imageKey: "destination-setting" as EventImageKey,
  },
  planningBand: [
    {
      id: "location",
      label: "LOCATION",
      summary:
        "Distance, travel windows and local access shape the preparation plan from the first conversation.",
      detail:
        "Understanding where the gathering takes place helps determine how ingredients, kitchen teams and service schedules are coordinated well before guests arrive.",
    },
    {
      id: "venue",
      label: "VENUE",
      summary:
        "Every destination venue carries its own layout, kitchen infrastructure and serving guidelines.",
      detail:
        "Reviewing back-of-house facilities, electrical and water access, and guest flow routes early ensures the service setup belongs naturally to the property.",
    },
    {
      id: "menu",
      label: "MENU",
      summary:
        "Menus are shaped so every dish can be cooked freshly and served at its best on site.",
      detail:
        "Rather than forcing an unsuitable format onto a remote kitchen, the menu balances regional familiarity, guest preferences and what the venue's preparation setup supports.",
    },
    {
      id: "preparation",
      label: "PREPARATION",
      summary:
        "Clear separation between advance work and on-site cooking protects flavour and consistency.",
      detail:
        "The team maps what is sourced locally, what travels with the culinary crew and how multi-function prep timelines stay calm across the itinerary.",
    },
    {
      id: "service",
      label: "SERVICE",
      summary:
        "Destination gatherings often span multiple meals, each with a different pace and guest mood.",
      detail:
        "From relaxed welcome lunches to evening celebrations, staffing plans and serving formats adapt to how guests actually spend their time away from home.",
    },
  ] as readonly DestinationBandItem[],
  briefSection: {
    eyebrow: "WHAT TRAVELS WITH THE BRIEF",
    headline: "Four considerations behind every destination table.",
    modules: [
      {
        number: "01",
        title: "The menu",
        body: "Food that suits the occasion and can be prepared appropriately within the destination's available facilities.",
        imageKey: "detail-menu",
      },
      {
        number: "02",
        title: "The preparation",
        body: "A clear understanding of what is available at the site, what needs to be arranged and how preparation can be organised.",
        imageKey: "detail-philosophy",
      },
      {
        number: "03",
        title: "The people",
        body: "An understanding of staffing requirements, guest expectations and the service schedule.",
        imageKey: "wedding-chaat",
      },
      {
        number: "04",
        title: "The setting",
        body: "The venue, access, layout, climate, timing and other location-specific requirements that influence the catering plan.",
        imageKey: "destination-main",
      },
    ] as readonly DestinationModuleItem[],
  },
  beforeJourney: {
    eyebrow: "BEFORE THE JOURNEY",
    headline: "The work begins long before the event date.",
    paragraphs: [
      "Destination catering needs an early understanding of the practical details. The location, access, venue facilities, guest count, event schedule and menu preferences should all be discussed before the service plan is finalised.",
      "This helps identify what can be prepared at the destination, what needs to be transported and what arrangements may be required on site.",
    ],
    checklist: [
      {
        number: "01",
        title: "Venue & kitchen assessment",
        note: "Confirm available cooking spaces, storage, utilities and venue catering rules.",
      },
      {
        number: "02",
        title: "Multi-function schedule",
        note: "Map every meal window, arrival refreshment and evening celebration across the itinerary.",
      },
      {
        number: "03",
        title: "Guest profile & dietary map",
        note: "Account for family traditions, Jain or Satvik requirements and varied age groups early.",
      },
      {
        number: "04",
        title: "Menu & format alignment",
        note: "Select dishes and serving styles suited to the climate, setting and on-site kitchen setup.",
      },
      {
        number: "05",
        title: "Service & staffing rhythm",
        note: "Coordinate crew timing, service points and room flow around the venue layout.",
      },
    ],
    imageKey: "largescale-outdoor" as EventImageKey,
  },
} as const;

/**
 * The six approved Event Categories in exact prescribed order:
 * 01 Weddings, 02 Corporate, 03 Private, 04 Community, 05 Large Scale, 06 Destinations.
 */
export const eventCategories: readonly EventCategoryData[] = [
  /* =========================================================================
   * 01. WEDDINGS (Exact fixed order: Engagement -> Mehendi -> Haldi -> Sangeet -> Wedding Ceremony -> Reception)
   * ========================================================================= */
  {
    slug: "weddings",
    number: "01",
    name: "Weddings",
    tileDescription:
      "From the first celebration to the reception, every moment has its own atmosphere, traditions and place at the table.",
    eyebrow: "EVENTS / WEDDINGS",
    heroLines: ["A wedding unfolds", "one celebration at a time."],
    heroMobileLines: ["A wedding unfolds", "one celebration", "at a time."],
    heroSupporting:
      "Six gatherings, each with its own rituals, energy and place at the table — planned individually while feeling part of one shared celebration.",
    heroImageKey: "wedding-main",
    introEyebrow: "THE WEDDING JOURNEY",
    introHeadline: "Different rituals ask for different tables.",
    introParagraphs: [
      "A wedding is rarely just one day. It is a series of gatherings, each with its own rituals, personalities and atmosphere. There is the excitement of an engagement, the colour of the pre-wedding celebrations, the energy of the sangeet, the meaning of the ceremony and the evening when everyone comes together for the reception.",
      "Food plays a different role in each of these moments. Some gatherings call for movement and informal eating. Others are centred around family traditions, a formal meal or a carefully timed celebration.",
      "At Diamond, we approach wedding catering by understanding the sequence of celebrations, the people attending and the experience each occasion calls for.",
    ],
    occasionsEyebrow: "THE WEDDING CHAPTERS",
    occasionsHeadline: "Six moments. One unfolding celebration.",
    occasionsIntro:
      "Every part of a wedding deserves its own thought. Explore the celebrations that lead up to the wedding and the gathering that follows.",
    featureEyebrow: "MENU ARCHITECTURE",
    featureHeadline: "One wedding. Several different menus.",
    featureParagraphs: [
      "The food that works for a haldi may not be what the reception calls for. Guest profiles, venue settings, regional traditions, dietary preferences and the format of each gathering all influence the menu.",
      "Diamond's wedding menu conversation looks at each celebration individually while keeping the wider wedding journey in mind.",
    ],
    featureImageKey: "wedding-thali",
    featureSecondaryImageKey: "wedding-dessert",
    featureTone: "charcoal",
    galleryKeys: [
      "wedding-royal-stage",
      "wedding-table",
      "wedding-sangeet-stage",
      "wedding-hall",
      "wedding-royal-buffet",
    ],
    faqs: [
      {
        question: "Can different menus be created for different wedding functions?",
        answer:
          "Yes. Wedding celebrations usually involve distinct functions with different moods, times of day and guest profiles. Each menu can be planned around the specific gathering so the food feels varied across the wedding journey rather than repetitive.",
      },
      {
        question: "Can the menu reflect regional or family food traditions?",
        answer:
          "Family customs and regional flavours are often central to how a wedding feels. During the menu discussion, we look at the culinary traditions important to both families alongside any contemporary or global selections you want to include.",
      },
      {
        question: "Can Jain, Satvik and other dietary preferences be considered?",
        answer:
          "Yes. Dietary preferences — including Jain, Satvik and other family requirements — are discussed from the start so they are integrated thoughtfully into the menu rather than treated as an afterthought.",
      },
      {
        question: "Can the food service be planned around the ceremony and programme?",
        answer:
          "Yes. We review the timing of rituals, performances, photographs and guest arrivals so that welcome refreshments, live counters and main meals support the flow of each function without interrupting key moments.",
      },
      {
        question: "How do we begin planning catering for the entire wedding?",
        answer:
          "Share your tentative dates, the functions you are planning, the venue locations and approximate guest counts for each gathering. From there, the Diamond team can begin shaping a clear menu and service conversation.",
      },
    ],
    closingEyebrow: "WEDDING ENQUIRIES",
    closingHeadline: "Let's shape the table for every celebration.",
    closingBody:
      "Share your wedding dates, the functions you have in mind and the people you are welcoming. We'll begin with the occasion and build the food conversation from there.",
    closingCtaLabel: "Plan your wedding catering",
    occasions: [
      {
        slug: "engagement",
        number: "01",
        title: "Engagement",
        categoryHeadline: "A first celebration for the promise ahead.",
        categoryDescription:
          "An engagement brings two families and their circles together. The gathering often sits somewhere between a formal celebration and a personal family occasion. The food should give guests space to meet, talk and enjoy the moment without making the celebration feel overly structured.",
        heroHeadline: "The beginning deserves a table of its own.",
        heroParagraphs: [
          "An engagement is the first gathering in a shared journey. Two families meet, friends come together and a promise becomes a reason to celebrate.",
          "The catering should feel personal to the couple while giving guests a welcoming setting to meet and enjoy the occasion.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Where two circles meet for the first time.",
        contextParagraphs: [
          "Unlike larger functions later in the wedding calendar, an engagement often brings together people who are getting to know one another. Conversation moves steadily across small groups, photographs happen between introductions, and the ceremony itself anchors the room.",
          "Food plays a quiet hosting role here. Thoughtful welcome service helps break the ice, while a well-paced meal gives families a shared table to settle into once the formalities conclude.",
        ],
        considerations: [
          {
            title: "The gathering",
            body: "The guest profile, venue and style of celebration influence how formal or relaxed the experience should feel.",
          },
          {
            title: "The menu",
            body: "A thoughtfully balanced selection can bring together familiar favourites and new flavours, with food that works for the way guests will gather and interact.",
          },
          {
            title: "The rhythm",
            body: "Welcome service, the central engagement moments and the meal should be considered together so that food complements the celebration.",
          },
        ],
        foodServiceHeadline: "Balancing warmth, conversation and ceremony.",
        foodServiceParagraphs: [
          "Planning an engagement menu starts with understanding the venue and the tone of the gathering — whether it is an afternoon tea and ring ceremony, an intimate family lunch or an evening celebration.",
          "Attention goes into welcoming refreshments that are comfortable to enjoy while mingling, followed by a menu that respects both families' food preferences and dietary considerations without feeling rushed.",
        ],
        closingLine: "A new chapter, with everyone who matters around the table.",
        heroImageKey: "wedding-engagement-lounge",
        featureImageKey: "wedding-table",
        galleryKeys: [
          "wedding-engagement-lounge",
          "wedding-table",
          "wedding-dessert",
          "wedding-main",
        ],
      },
      {
        slug: "mehendi",
        number: "02",
        title: "Mehendi",
        categoryHeadline: "Colour, conversation and a little more freedom.",
        categoryDescription:
          "Mehendi celebrations have a lively, social character. Guests move between conversations, photographs, music and the ceremony itself. The menu can reflect that relaxed energy through approachable dishes, smaller bites and food experiences that are easy to enjoy throughout the gathering.",
        heroHeadline: "Colour in the room. Conversation around the table.",
        heroParagraphs: [
          "A mehendi celebration has an easy, social energy. Friends and family move between the ceremony, music, photographs and conversations, often staying together for hours.",
          "The catering should suit that movement, with food that is enjoyable without requiring the entire gathering to stop and sit down at once.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Designed for movement, music and long afternoons.",
        contextParagraphs: [
          "Guests at a mehendi rarely arrive together or eat at a single sitting. Some are seated while mehendi is applied, others are circulating between seating clusters, and music keeps the mood buoyant well into the evening.",
          "Because the celebration stays fluid, food works best when it is expressive, approachable and accessible across extended hours — inviting guests to eat comfortably whenever they pause.",
        ],
        considerations: [
          {
            title: "A relaxed format",
            body: "The menu can be planned for a gathering where guests are moving between activities and conversations.",
          },
          {
            title: "Food with personality",
            body: "Colourful, familiar and playful food choices can complement the atmosphere without making the menu feel disconnected from the occasion.",
          },
          {
            title: "Timing around the ceremony",
            body: "The flow of the mehendi, the duration of the gathering and the guest arrival pattern should inform when and how food is served.",
          },
        ],
        foodServiceHeadline: "Keeping pace with an unhurried celebration.",
        foodServiceParagraphs: [
          "For a mehendi, practical details make a noticeable difference: bite-sized items that are easy to handle, refreshing drinks suited to the time of day, and fresh preparations that stay vibrant across a multi-hour window.",
          "We look at how the seating is arranged, where guests naturally gather and how service teams can reach people comfortably without crowding the space.",
        ],
        closingLine: "A celebration that should feel as lively as it looks.",
        heroImageKey: "wedding-chaat",
        featureImageKey: "largescale-street",
        galleryKeys: ["wedding-chaat", "largescale-street", "detail-drinks-2", "wedding-main"],
      },
      {
        slug: "haldi",
        number: "03",
        title: "Haldi",
        categoryHeadline: "A daytime celebration with its own warmth.",
        categoryDescription:
          "Haldi is shaped by rituals, family, photographs and a colourful atmosphere. The catering should complement the daytime setting and make food easy to enjoy around the ceremony. Menus can be planned with freshness, familiar favourites and the timings of the occasion in mind.",
        heroHeadline: "A bright day, made for gathering close.",
        heroParagraphs: [
          "Haldi is shaped by family rituals, photographs, colour and the anticipation of the wedding. It is often a more intimate daytime celebration, with its own pace and a setting that feels different from the evening events that follow.",
          "Food should be considered around the ceremony, the time of day and the way guests will spend the gathering.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Morning light, close family and unhurried warmth.",
        contextParagraphs: [
          "Haldi gatherings tend to feel close-knit and joyfully informal, often held outdoors or in sunlit courtyards during morning or midday hours. Family members move between the ritual area, candid photographs and shaded seating.",
          "That daytime setting asks for a lighter, fresher culinary sensibility — comforting familiar dishes and cooling accompaniments that feel right in natural daylight without weighing guests down ahead of evening celebrations.",
        ],
        considerations: [
          {
            title: "Daytime menus",
            body: "The time of day and the nature of the celebration can guide the choice of a menu that feels appropriate and comfortable.",
          },
          {
            title: "The ritual comes first",
            body: "Food service should be planned around the haldi ceremony and its important family moments.",
          },
          {
            title: "The guest experience",
            body: "The space, movement and number of guests influence the most suitable way to arrange and serve the food.",
          },
        ],
        foodServiceHeadline: "Freshness and simplicity around the ceremony.",
        foodServiceParagraphs: [
          "Because guests often freshen up after the ritual before sitting down to eat, haldi service works best in thoughtful waves — light welcome refreshments on arrival, followed by a generous midday meal when the ceremony concludes.",
          "We consider sun exposure, outdoor serving arrangements and family dietary traditions so the table feels effortless from start to finish.",
        ],
        closingLine: "A little colour, a lot of family and a moment worth remembering.",
        heroImageKey: "daytime-mandap-ceremony",
        featureImageKey: "daytime-orchid-table",
        galleryKeys: [
          "daytime-mandap-ceremony",
          "daytime-orchid-table",
          "daytime-garden-pavilion",
          "community-satvik",
        ],
      },
      {
        slug: "sangeet",
        number: "04",
        title: "Sangeet",
        categoryHeadline: "An evening that rarely stays in one place.",
        categoryDescription:
          "The music, performances and movement make a sangeet different from a conventional dinner. Food service needs to work with the programme, guest movement and the moments when people take a break from the celebrations. The menu and service format should feel part of the evening, not a separate event running alongside it.",
        heroHeadline: "An evening that moves to its own rhythm.",
        heroParagraphs: [
          "A sangeet is not a conventional dinner. The performances, music, dancing and changing energy of the evening make it a celebration in motion.",
          "The food experience has to work alongside the programme, giving guests the chance to enjoy a meal without taking them away from the celebrations for too long.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Built around performances, applause and movement.",
        contextParagraphs: [
          "A sangeet builds steadily from early family rehearsals and welcome drinks through choreographed performances into an open floor that can carry late into the night. Attention shifts naturally between the stage, lounge seating and dining areas.",
          "When food service understands those shifts — opening with lively starters while guests settle, staying quiet during key performances and remaining vibrant between sets — the whole evening feels cohesive.",
        ],
        considerations: [
          {
            title: "The programme",
            body: "The performance schedule and key moments should influence food-service timings.",
          },
          {
            title: "The format",
            body: "The way the food is presented and served should suit the venue, guest movement and atmosphere of the evening.",
          },
          {
            title: "Between the celebrations",
            body: "Guests need opportunities to eat and reconnect without interrupting the parts of the programme they have come to enjoy.",
          },
        ],
        foodServiceHeadline: "Keeping the table alive from curtain-up to encore.",
        foodServiceParagraphs: [
          "Sangeet menus often bring together crowd-pleasing variety, interactive preparation and comforting dishes that sustain energy across a long evening.",
          "Coordinating counter placement and service timing with the stage layout ensures guests can step out for fresh food and return to the celebration without missing the moments they came to see.",
        ],
        closingLine: "Good food should know when to take the stage and when to let the music play.",
        heroImageKey: "wedding-sangeet-stage",
        featureImageKey: "wedding-hall",
        galleryKeys: ["wedding-sangeet-stage", "wedding-hall", "largescale-wok", "wedding-dessert"],
      },
      {
        slug: "wedding-ceremony",
        number: "05",
        title: "Wedding Ceremony",
        categoryHeadline: "Food that respects the significance of the day.",
        categoryDescription:
          "A wedding ceremony is built around traditions and important family moments. The catering approach should take those timings and rituals seriously. From dietary preferences to the service schedule, the food needs to support the occasion without competing with its central moments.",
        heroHeadline: "A meaningful day deserves thoughtful hospitality.",
        heroParagraphs: [
          "The wedding ceremony is the centre of the wedding journey. Family traditions, rituals and important moments shape the schedule and the way guests experience the day.",
          "Catering should be approached with an understanding of those moments. Timing, menu requirements, dietary preferences and the flow of guests all need to be considered.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Hospitality rooted in family customs and care.",
        contextParagraphs: [
          "The ceremony brings together elders, extended family and close friends around sacred moments that unfold on their own schedule. From early arrivals and baraat welcomes to the central ceremony and family meals, hospitality must feel calm, composed and deeply respectful.",
          "Every detail — from traditional preparations and Satvik or Jain considerations to attentive seating service for older guests — contributes to the dignity of the day.",
        ],
        considerations: [
          {
            title: "Respect for tradition",
            body: "The menu conversation should account for the traditions and food preferences important to the families.",
          },
          {
            title: "Timing matters",
            body: "The schedule of the ceremony influences when guests are able to eat and how food service should be arranged.",
          },
          {
            title: "Every guest considered",
            body: "A wedding brings together guests of different ages, preferences and dietary needs. Those needs should be part of the conversation from the beginning.",
          },
        ],
        foodServiceHeadline: "Composed service around the central moments.",
        foodServiceParagraphs: [
          "Ceremony catering is carefully sequenced so that early arrivals are looked after warmly while the dining area remains quiet and prepared until the right moment in the rituals.",
          "Whether the meal is a traditional sit-down format or a composed buffet, consistency, warmth and clear attention to dietary preferences remain the priority.",
        ],
        closingLine: "The food should support the day, never compete with it.",
        heroImageKey: "daytime-mandap-ceremony",
        featureImageKey: "daytime-garden-pavilion",
        galleryKeys: [
          "daytime-mandap-ceremony",
          "daytime-garden-pavilion",
          "wedding-main",
          "wedding-thali",
        ],
      },
      {
        slug: "reception",
        number: "06",
        title: "Reception",
        categoryHeadline: "A gathering where everyone comes together.",
        categoryDescription:
          "The reception often brings together guests from different parts of a couple's life. It calls for a considered menu, thoughtful presentation and a service rhythm that works across the evening. The food should welcome guests, give them something to enjoy and allow the celebration to flow.",
        heroHeadline: "One evening. Everyone around the same table.",
        heroParagraphs: [
          "The reception is often the gathering where the different circles of a couple's life come together. Friends, extended family, colleagues and guests share the same celebration.",
          "The catering should bring a sense of occasion to the evening, with a menu and service approach that work for the guest profile, setting and programme.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "A wide guest list, welcomed with poise.",
        contextParagraphs: [
          "Because the reception welcomes the broadest mix of guests — from longtime family elders to work colleagues and college friends — the dining experience becomes a shared centerpiece of the evening.",
          "Guests arrive in steady waves, greet the couple, catch up across tables and expect a meal that feels polished, generous and well-paced throughout the night.",
        ],
        considerations: [
          {
            title: "A generous welcome",
            body: "The first food experience should help guests settle into the celebration.",
          },
          {
            title: "The menu experience",
            body: "A reception menu can be shaped around the style of the evening, guest preferences and the atmosphere the couple wants to create.",
          },
          {
            title: "Service through the evening",
            body: "Food and service timings should be considered alongside speeches, entertainment and other moments in the programme.",
          },
        ],
        foodServiceHeadline: "Polished presentation from first arrival to final dessert.",
        foodServiceParagraphs: [
          "Reception planning balances culinary breadth with clarity — combining familiar regional favourites, global preparations and memorable desserts in a layout that moves guests smoothly without congestion.",
          "Attention to temperature, replenishment and calm table care ensures late-arriving guests experience the same standard as the first table served.",
        ],
        closingLine: "A room full of people, brought together for one celebration.",
        heroImageKey: "grand-ballroom-reception",
        featureImageKey: "wedding-royal-buffet",
        galleryKeys: [
          "grand-ballroom-reception",
          "wedding-royal-stage",
          "crimson-long-table",
          "wedding-royal-buffet",
        ],
      },
    ],
  },

  /* =========================================================================
   * 02. CORPORATE (9 occasions in exact order)
   * ========================================================================= */
  {
    slug: "corporate",
    number: "02",
    name: "Corporate",
    tileDescription:
      "Product launches, conferences, annual meets and business gatherings where hospitality has to work with the rhythm of the programme.",
    eyebrow: "EVENTS / CORPORATE",
    heroLines: ["Business brings people into a room.", "Hospitality makes it a gathering."],
    heroMobileLines: [
      "Business brings",
      "people into a room.",
      "Hospitality makes",
      "it a gathering.",
    ],
    heroSupporting:
      "Programme-led corporate catering designed around schedules, guest profiles and the purpose of the room.",
    heroImageKey: "corporate-main",
    introEyebrow: "CORPORATE HOSPITALITY",
    introHeadline: "Designed around what the room is there to achieve.",
    introParagraphs: [
      "Corporate events come in many forms. A product launch has a different purpose from an annual meet. A boardroom dinner is a very different setting from a conference with guests arriving and leaving throughout the day.",
      "Food has to work with the reason people are there. It may introduce a brand, bring teams together, give guests a pause between sessions or become part of an evening of recognition.",
      "Diamond approaches corporate catering with the programme, guest profile, timing and setting in mind. The menu and service format should support what the event is there to achieve.",
    ],
    occasionsEyebrow: "CORPORATE OCCASIONS",
    occasionsHeadline: "Different objectives. Different ways to serve.",
    occasionsIntro:
      "From brand reveals and multi-session conferences to composed boardroom dinners, explore how Diamond shapes hospitality around business programmes.",
    featureEyebrow: "PROGRAMME-LED SERVICE",
    featureHeadline: "A business event has a programme. The food has to understand it.",
    featureParagraphs: [
      "Start with the schedule. Look at arrival windows, session breaks, presentation timings, guest movement and the way people will use the space. These details influence whether a buffet, individually served meal, refreshments or a more social food format makes sense.",
      "The menu is important. So is knowing when and how it should reach the people attending.",
    ],
    featureImageKey: "corporate-dining",
    featureSecondaryImageKey: "corporate-modern",
    featureTone: "linen",
    galleryKeys: [
      "corporate-main",
      "corporate-dining",
      "corporate-modern",
      "corporate-italian",
      "corporate-drinks",
    ],
    faqs: [
      {
        question: "Can menus be planned around a corporate event's schedule?",
        answer:
          "Yes. We start with the event timeline — including arrival windows, tea or refreshment intervals, lunch breaks and evening receptions — so every food touchpoint fits the programme without delaying sessions.",
      },
      {
        question: "Can Diamond cater for product launches and brand activations?",
        answer:
          "Yes. For launches and brand activations, menu choices, presentation style and service pacing can be discussed alongside the tone of the event and how visitors are expected to move through the space.",
      },
      {
        question: "Can corporate menus accommodate different dietary preferences?",
        answer:
          "Yes. Corporate rooms bring together varied teams, delegates and guests. Dietary preferences such as Jain, Satvik or allergen-conscious selections can be factored into the menu plan from the outset.",
      },
      {
        question: "Can catering be planned for multi-session conferences?",
        answer:
          "Yes. Multi-session and multi-day conferences benefit from varied refreshments and meals across the schedule, planned around delegate counts, break durations and venue access.",
      },
      {
        question: "What information should we share when requesting a corporate catering proposal?",
        answer:
          "Share the event type, date, venue or office location, approximate attendance, programme timings and any cuisine or dietary preferences. That gives our team enough context to begin a practical discussion.",
      },
    ],
    closingEyebrow: "CORPORATE ENQUIRIES",
    closingHeadline: "Let's plan food that works with your programme.",
    closingBody:
      "Share your event format, schedule and expected attendance. We'll help shape a menu and service approach suited to the room.",
    closingCtaLabel: "Plan a corporate event",
    occasions: [
      {
        slug: "product-launches",
        number: "01",
        title: "Product Launches",
        categoryHeadline: "The first impression extends to the table.",
        categoryDescription:
          "A product launch is designed around a reveal. Guests are there to discover something, experience a brand and engage with what is being introduced. Food should fit into that environment without distracting from the central presentation. The catering approach can take the brand's tone, event schedule, guest movement and presentation style into account.",
        heroHeadline: "The reveal is the centrepiece. The experience surrounds it.",
        heroParagraphs: [
          "A product launch brings guests together to discover something new. The venue, presentation, brand environment and programme are all designed around that moment.",
          "Food should sit naturally within the event. It can welcome guests, support networking and give people a reason to stay and interact without taking attention away from the launch itself.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Hospitality that belongs inside the launch room.",
        contextParagraphs: [
          "At a launch, media, partners and invited guests form impressions from the moment they step inside. Conversations happen standing near display zones, pausing briefly for the main unveiling and opening up again for hands-on discovery.",
          "When refreshments and dining feel coherent with that environment — clean to hold, composed in presentation and timed cleanly around the reveal — guests stay engaged longer without feeling pulled away from the product.",
        ],
        considerations: [
          {
            title: "The brand environment",
            body: "Consider how the menu, presentation and food arrangement can complement the identity and tone of the launch.",
          },
          {
            title: "The guest journey",
            body: "Arrival, product presentation, interaction and networking may each call for a different food-service moment.",
          },
          {
            title: "The timing",
            body: "Food should be planned around the programme and the periods when guests can comfortably enjoy it.",
          },
        ],
        foodServiceHeadline: "Clean presentation with zero distraction.",
        foodServiceParagraphs: [
          "Launch menus benefit from thoughtful format choices — effortless bites during registration and networking, quiet service during speeches or product unveilings, and composed dining once the room opens up.",
          "Service placement is planned around sightlines, photography areas and display zones so hospitality enhances the venue rather than crowding it.",
        ],
        closingLine:
          "A launch people remember should feel considered from the first welcome to the final conversation.",
        heroImageKey: "asian-dimsum-counter",
        featureImageKey: "corporate-drinks",
        galleryKeys: [
          "asian-dimsum-counter",
          "corporate-drinks",
          "corporate-main",
          "corporate-dining",
        ],
      },
      {
        slug: "brand-activations",
        number: "02",
        title: "Brand Activations",
        categoryHeadline: "Give people another reason to engage.",
        categoryDescription:
          "Brand activations bring a brand into direct contact with its audience. The food experience can become another way to create interaction, reinforce a theme or encourage guests to spend time within the activation. Menus and presentation should be considered alongside the space, audience, duration and expected movement through the event.",
        heroHeadline: "Make the experience part of the conversation.",
        heroParagraphs: [
          "A brand activation is designed to bring people into direct contact with a brand. The setting, interaction and details are all intended to create engagement.",
          "Food can become a natural part of that environment, from a welcoming refreshment experience to a more interactive presentation that complements the activation concept.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Designed for curiosity, movement and dwell time.",
        contextParagraphs: [
          "Activations welcome rolling waves of visitors rather than a single seated audience. People explore zones, interact with hosts, take photographs and spend varying stretches of time inside the experience.",
          "A well-placed culinary element gives visitors a sensory reason to pause and converse — keeping presentation crisp and inviting across the full operating window.",
        ],
        considerations: [
          {
            title: "The concept",
            body: "The food experience should be considered in relation to the activation's central idea.",
          },
          {
            title: "Interaction",
            body: "The serving format and presentation can support the way visitors move through and engage with the space.",
          },
          {
            title: "Audience and duration",
            body: "The expected visitor profile, dwell time and service windows help determine the most suitable approach.",
          },
        ],
        foodServiceHeadline: "Consistent energy from first visitor to close.",
        foodServiceParagraphs: [
          "Because footfall rises and dips throughout an activation, food formats should stay fresh and visually composed whether ten people or a hundred visit at once.",
          "We discuss footprint constraints, prep access and service flow early so the culinary counter integrates cleanly into the activation layout.",
        ],
        closingLine: "An experience is stronger when every part of it feels connected.",
        heroImageKey: "asian-dimsum-counter",
        featureImageKey: "guest-favour-hampers",
        galleryKeys: [
          "asian-dimsum-counter",
          "guest-favour-hampers",
          "corporate-drinks",
          "corporate-modern",
        ],
      },
      {
        slug: "annual-meets",
        number: "03",
        title: "Annual Meets",
        categoryHeadline: "A company comes together, and the scale changes.",
        categoryDescription:
          "Annual meets bring employees, leadership and teams into one shared setting. The guest profile may be broad, and the programme often moves through presentations, conversations, recognition and shared breaks. Food service needs to account for that rhythm so the meal remains a comfortable part of the day.",
        heroHeadline: "A year of work. One room to look back and move forward.",
        heroParagraphs: [
          "An annual meet brings an organisation together to reflect, recognise achievements and look ahead. It may include leadership presentations, employee recognition, team sessions and informal conversations.",
          "The food experience has to work across these different moments, particularly when large groups share a fixed programme.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Uniting diverse teams across a full-day agenda.",
        contextParagraphs: [
          "An annual meet often represents the one occasion in the year when regional teams, leadership and departments gather in the same room. Expectations are high, breaks are shared by everyone at once, and the tone shifts from formal sessions to celebratory camaraderie.",
          "Planning food with clear flow and welcoming variety ensures queues stay manageable and every team member feels genuinely hosted.",
        ],
        considerations: [
          {
            title: "A varied guest profile",
            body: "Menus should consider different preferences across departments, teams and attendees.",
          },
          {
            title: "Programme-led service",
            body: "Meal and refreshment intervals should be planned around the schedule.",
          },
          {
            title: "Bringing teams together",
            body: "The food format should suit the atmosphere, whether the event is formal, celebratory or a combination of both.",
          },
        ],
        foodServiceHeadline: "Smooth flow when the whole room breaks at once.",
        foodServiceParagraphs: [
          "Annual meets often transition from morning arrivals through midday lunches into evening celebrations. Each interval needs clear distribution of serving points and dishes that hold their quality under steady service.",
          "By aligning menu complexity with break durations and venue access, the catering keeps the day energised and on schedule.",
        ],
        closingLine: "A shared year deserves a well-planned gathering.",
        heroImageKey: "corporate-main",
        featureImageKey: "detail-menu",
        galleryKeys: ["corporate-main", "detail-menu", "corporate-dining", "wedding-hall"],
      },
      {
        slug: "award-nights",
        number: "04",
        title: "Award Nights",
        categoryHeadline: "An evening built around recognition.",
        categoryDescription:
          "An award night moves between anticipation, announcements, applause and celebration. Food and service must work around those transitions, particularly when guests are seated or the programme is stage-led. The experience can range from a composed dinner to a more social format, depending on the atmosphere the organisers want to create.",
        heroHeadline: "An evening to recognise the people behind the work.",
        heroParagraphs: [
          "Award nights are built around anticipation, recognition and celebration. Guests move through arrivals, presentations, announcements, applause and conversations.",
          "Food service must be thoughtfully timed so that the evening feels composed without interrupting the important moments.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Choreographed around the stage and spotlight.",
        contextParagraphs: [
          "Few corporate evenings rely more heavily on timing than an award night. Lighting cues, speeches and stage walks demand quiet focus, while pre-function arrivals and post-award mingling thrive on warm, attentive hospitality.",
          "Aligning service cues with the run-of-show lets the room breathe naturally between formal recognition and celebratory conversation.",
        ],
        considerations: [
          {
            title: "Arrival and welcome",
            body: "Food can form part of the initial guest experience while attendees settle in.",
          },
          {
            title: "The stage and schedule",
            body: "Service timings should respect announcements, presentations and other important moments.",
          },
          {
            title: "The celebration afterwards",
            body: "The format should support conversation and the social part of the evening once the formal programme progresses.",
          },
        ],
        foodServiceHeadline: "Refined dining paced to the run-of-show.",
        foodServiceParagraphs: [
          "Whether the format calls for a seated gala dinner or a polished post-ceremony buffet, dishes and plating are chosen for elegance, clarity and reliable service across large tables.",
          "Close coordination with event organisers keeps table clearing, replenishment and dessert service unobtrusive during announcements.",
        ],
        closingLine:
          "The recognition belongs in the spotlight. The hospitality should make the evening feel complete.",
        heroImageKey: "grand-red-carpet-entry",
        featureImageKey: "crimson-long-table",
        galleryKeys: [
          "grand-red-carpet-entry",
          "crimson-long-table",
          "crimson-pavilion-chefs",
          "evening-crimson-candelabra",
        ],
      },
      {
        slug: "conferences",
        number: "05",
        title: "Conferences",
        categoryHeadline: "Keep the programme moving. Give guests a proper break.",
        categoryDescription:
          "Conferences often run across multiple sessions and may bring together attendees with different schedules. The catering plan has to consider arrival, refreshment intervals, meal breaks and the movement between spaces. Menus should be practical to serve and comfortable to enjoy within the time available.",
        heroHeadline: "Good breaks help a full day work better.",
        heroParagraphs: [
          "A conference may run across several sessions, rooms and days. Delegates need moments to pause, recharge and continue their day without feeling rushed.",
          "Catering should be built around the programme, with an understanding of attendance patterns, break duration, venue access and the food requirements of the people attending.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Sustaining focus across panels, talks and networking.",
        contextParagraphs: [
          "Delegates spend long hours absorbing ideas, taking notes and connecting with peers in foyers between sessions. Heavy or slow-moving meals can stall an afternoon track, whereas crisp, refreshing breaks restore energy and spark hallway conversations.",
          "Treating each break as a distinct moment in the day — from morning arrival to mid-afternoon tea — keeps the conference feeling well-organised from start to close.",
        ],
        considerations: [
          {
            title: "Before the sessions",
            body: "Arrival refreshments and breakfast can help establish the first part of the day.",
          },
          {
            title: "Between sessions",
            body: "Break formats need to account for the number of attendees and time available.",
          },
          {
            title: "Across the day",
            body: "Lunch and refreshments should be coordinated around the schedule so that food service works with the conference rather than against it.",
          },
        ],
        foodServiceHeadline: "Structured menus for multi-session momentum.",
        foodServiceParagraphs: [
          "Conference menus balance nourishment with ease of service, ensuring delegates with varied dietary needs can find clear, satisfying choices within fixed break windows.",
          "For multi-day programmes, rotating flavours and formats keeps returning attendees looking forward to each break.",
        ],
        closingLine: "A well-timed break is part of a well-run conference.",
        heroImageKey: "daytime-garden-pavilion",
        featureImageKey: "daytime-orchid-table",
        galleryKeys: [
          "daytime-garden-pavilion",
          "daytime-orchid-table",
          "corporate-main",
          "corporate-dining",
        ],
      },
      {
        slug: "town-halls",
        number: "06",
        title: "Town Halls",
        categoryHeadline: "When the whole organisation is in the room.",
        categoryDescription:
          "Town halls bring employees and leadership together for a shared programme. They may involve a large attendance, a fixed schedule and limited windows for serving food. Guest movement, service points, timing and menu format all matter so the programme remains the focus.",
        heroHeadline: "When everyone comes together, the details have to.",
        heroParagraphs: [
          "Town halls bring an organisation into one shared conversation. Whether it is an employee update, leadership address or larger internal gathering, attendance and timing are often central to the event.",
          "Catering should be planned around the venue and the programme, with particular attention to guest movement and the service windows available.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "High attendance, tight windows and clear circulation.",
        contextParagraphs: [
          "Unlike leisurely social gatherings, town halls often run inside a crisp working-day schedule where hundreds of colleagues enter and exit the auditorium together.",
          "Organised food service removes friction from those transitions — helping people grab a well-prepared refreshment or meal smoothly and return to conversations with colleagues.",
        ],
        considerations: [
          {
            title: "Attendance and access",
            body: "The expected number of people and the way they enter and move through the venue matter.",
          },
          {
            title: "Short service windows",
            body: "The catering format should account for the time available between scheduled programme moments.",
          },
          {
            title: "Consistency",
            body: "Guests should have a coherent experience across the available serving areas.",
          },
        ],
        foodServiceHeadline: "Organised setup for seamless peak-hour flow.",
        foodServiceParagraphs: [
          "Planning for a town hall starts with mapping entry routes, dining zones and how many parallel counters are needed so every employee is served promptly.",
          "Menu formats favour approachable, satisfying dishes that hold quality reliably while staying quick and comfortable to serve.",
        ],
        closingLine: "One organisation, one shared room and a lot of people to look after.",
        heroImageKey: "largescale-main",
        featureImageKey: "corporate-main",
        galleryKeys: ["largescale-main", "corporate-main", "corporate-italian", "detail-menu"],
      },
      {
        slug: "boardroom-dinners",
        number: "07",
        title: "Boardroom Dinners",
        categoryHeadline: "Good conversation deserves a considered table.",
        categoryDescription:
          "A boardroom dinner is more personal and composed than a large corporate function. The menu, pacing and presentation all contribute to the atmosphere. Whether the gathering is formal or conversational, the catering should feel carefully considered and appropriate to the people around the table.",
        heroHeadline: "A smaller table. A closer conversation.",
        heroParagraphs: [
          "Boardroom dinners create a setting for focused discussion and more personal hospitality. The atmosphere is usually more composed than that of a larger corporate function, making the menu and service details especially visible.",
          "The experience should feel appropriate to the people attending, the purpose of the dinner and the setting.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Where restraint and detail carry the evening.",
        contextParagraphs: [
          "When senior leaders, partners or visiting guests sit around one table, there is nowhere for careless service to hide. Pacing, plating, temperature and quiet attentiveness become part of the host's credibility.",
          "Everything is calibrated so conversation stays uninterrupted while each course arrives cleanly and right on cue.",
        ],
        considerations: [
          {
            title: "The table setting",
            body: "The food experience should complement the formality and character of the room.",
          },
          {
            title: "The menu",
            body: "Menu choices should be discussed around guest preferences, dietary needs and the structure of the evening.",
          },
          {
            title: "The pace",
            body: "Service should feel attentive and unobtrusive, allowing the conversation to remain central.",
          },
        ],
        foodServiceHeadline: "Measured courses and quiet table presence.",
        foodServiceParagraphs: [
          "Menus for executive and boardroom dinners are crafted with clarity — balanced flavours, clean plating and thoughtful accommodation of individual dietary preferences.",
          "Service teams work discreetly around the flow of discussion so hospitality supports the room without ever breaking its focus.",
        ],
        closingLine: "Good hospitality makes room for good conversation.",
        heroImageKey: "candlelit-citrus-table",
        featureImageKey: "candlelit-silk-closeup",
        galleryKeys: [
          "candlelit-citrus-table",
          "candlelit-silk-closeup",
          "corporate-dining",
          "private-main",
        ],
      },
      {
        slug: "team-celebrations",
        number: "08",
        title: "Team Celebrations",
        categoryHeadline: "Work can wait for a meal together.",
        categoryDescription:
          "Team celebrations give colleagues an opportunity to step away from the everyday routine and enjoy time together. They may be informal, themed or tied to a shared milestone. The menu should be welcoming and generous, with a format that encourages people to gather, move around and enjoy the occasion.",
        heroHeadline: "Take the team out of the routine for a while.",
        heroParagraphs: [
          "Team celebrations are an opportunity to recognise shared work and spend time together beyond everyday responsibilities. They can be casual, formal, themed or simply an excuse for people to enjoy a meal together.",
          "The menu and service format should reflect the tone the organisation wants to create.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Turning an everyday office moment into an occasion.",
        contextParagraphs: [
          "Whether marking a project milestone, a festive gathering or a quarterly get-together, team celebrations work best when the food feels genuinely special rather than routine office fare.",
          "Giving colleagues a shared spread that invites conversation helps teams relax, mingle across roles and enjoy time together outside deadlines.",
        ],
        considerations: [
          {
            title: "A relaxed atmosphere",
            body: "The style of food should make it easy for colleagues to interact.",
          },
          {
            title: "A menu with variety",
            body: "Different preferences can be considered so that more people find something they enjoy.",
          },
          {
            title: "A shared experience",
            body: "Food can create a natural focal point for teams to gather around.",
          },
        ],
        foodServiceHeadline: "Generous formats that bring colleagues together.",
        foodServiceParagraphs: [
          "Depending on the office space or offsite venue, team celebrations can revolve around interactive counters, curated sharing spreads or relaxed buffet formats that encourage people to circulate.",
          "We account for workspace access, setup time and dietary variety so the celebration stays effortless for the organising team.",
        ],
        closingLine: "The best team moments often happen away from the meeting room.",
        heroImageKey: "courtyard-cabana-lawn",
        featureImageKey: "sangeet-diwan-lounge",
        galleryKeys: [
          "courtyard-cabana-lawn",
          "sangeet-diwan-lounge",
          "largescale-wok",
          "wedding-dessert",
        ],
      },
      {
        slug: "institutional-gatherings",
        number: "09",
        title: "Institutional Gatherings",
        categoryHeadline: "A shared purpose calls for thoughtful hospitality.",
        categoryDescription:
          "Institutional gatherings may bring together members, delegates, faculty, visitors or representatives from different organisations. The nature of the institution and the purpose of the event influence how the food should be planned. Consistency, dietary considerations, service timing and an appropriate menu are central.",
        heroHeadline: "A gathering shaped by a shared purpose.",
        heroParagraphs: [
          "Institutional gatherings can bring together faculty, members, delegates, guests and representatives from different backgrounds. The requirements depend on the organisation and the purpose of the occasion.",
          "Catering must consider the event structure, expected attendance, dietary needs and the kind of hospitality appropriate to the gathering.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Reliability and poise for formal institutions.",
        contextParagraphs: [
          "Convocations, academic assemblies, association meetings and institutional anniversaries often involve structured protocols, distinguished guests and varied groups eating across defined intervals.",
          "Calm operational discipline ensures guests, hosts and organisers can rely on consistent food quality and composed service throughout the day.",
        ],
        considerations: [
          {
            title: "The institution",
            body: "Understand the nature of the organisation and the expectations of the people attending.",
          },
          {
            title: "The programme",
            body: "Consider the event schedule, speaking sessions, intervals and meal timings.",
          },
          {
            title: "The guest experience",
            body: "Plan the menu and service format around the audience and the available setting.",
          },
        ],
        foodServiceHeadline: "Structured hospitality built around protocol.",
        foodServiceParagraphs: [
          "Institutional catering plans distinguish clearly between formal VIP or speaker hospitality and wider delegate or member dining areas when the event requires both.",
          "Clear menu labelling, reliable vegetarian and dietary options, and punctual service intervals keep the gathering running smoothly.",
        ],
        closingLine:
          "Thoughtful hospitality starts by understanding who has come together and why.",
        heroImageKey: "gold-garden-banquet",
        featureImageKey: "detail-menu",
        galleryKeys: ["gold-garden-banquet", "detail-menu", "corporate-dining", "corporate-main"],
      },
    ],
  },

  /* =========================================================================
   * 03. PRIVATE (5 occasions in exact order)
   * ========================================================================= */
  {
    slug: "private",
    number: "03",
    name: "Private",
    tileDescription:
      "Birthdays, anniversaries and familiar gatherings made more personal through food that feels right for the people coming together.",
    eyebrow: "EVENTS / PRIVATE",
    heroLines: ["The best gatherings feel", "like they belong to you."],
    heroMobileLines: ["The best gatherings", "feel like they", "belong to you."],
    heroSupporting:
      "Intimate milestones, family tables and at-home celebrations shaped around the people you know best.",
    heroImageKey: "private-main",
    introEyebrow: "PERSONAL HOSTING",
    introHeadline: "Shaped around your guests, not a rigid script.",
    introParagraphs: [
      "Not every occasion needs a stage, a formal programme or a large guest list. Sometimes it is a birthday, a family milestone, a baby shower or an evening spent with friends at home.",
      "Private gatherings are personal by nature. The food should reflect the people being brought together and the way they want to spend their time. A relaxed house party calls for a different menu from an anniversary dinner. A family gathering may carry traditions that are important to the people attending.",
      "Diamond approaches private catering around the character of the gathering, the available space and the kind of experience the host wants to create.",
    ],
    occasionsEyebrow: "PRIVATE OCCASIONS",
    occasionsHeadline: "Five ways people gather close.",
    occasionsIntro:
      "Whether celebrating at home or hosting a personal milestone in a private venue, explore how Diamond approaches intimate occasions.",
    featureEyebrow: "AT HOME & IN PRIVATE SPACES",
    featureHeadline: "A familiar place can make a wonderful setting.",
    featureParagraphs: [
      "Catering in a home or private venue begins with understanding the space. The available kitchen, serving areas, guest movement and preferred service format all influence the menu and setup.",
      "The aim is to make the food feel natural to the gathering, not to turn a personal occasion into a formal production.",
    ],
    featureImageKey: "private-home",
    featureSecondaryImageKey: "private-sweets",
    featureTone: "softwhite",
    galleryKeys: [
      "private-main",
      "private-home",
      "private-mediterranean",
      "private-sweets",
      "private-gift",
    ],
    faqs: [
      {
        question: "Can Diamond cater at a private residence?",
        answer:
          "Yes. Catering at a residence starts with understanding your space — including kitchen access, serving surfaces and how guests move through the home — so the menu and setup fit naturally.",
      },
      {
        question: "Can the menu be planned for a small or intimate gathering?",
        answer:
          "Yes. Smaller rooms often allow more tailored menu conversations around personal tastes, favourite cuisines and dietary needs. Share your expected guest count so we can discuss the right format.",
      },
      {
        question: "Can family recipes or food preferences influence the menu?",
        answer:
          "Sharing the flavours, regional dishes and preferences your family loves is always welcome. It helps shape a menu that feels genuinely personal to your gathering.",
      },
      {
        question: "Can the catering style suit a casual house party?",
        answer:
          "Yes. For relaxed gatherings, food can be planned around effortless small plates, sharing spreads and comfortable pacing rather than formal seated service.",
      },
      {
        question: "What details should we share about the venue and guest count?",
        answer:
          "Let us know whether the gathering is at home or at a private venue, the approximate number of guests, the time of day and the atmosphere you have in mind.",
      },
    ],
    closingEyebrow: "PRIVATE ENQUIRIES",
    closingHeadline: "Let's plan a table that feels like yours.",
    closingBody:
      "Tell us who you are welcoming, where the gathering will take place and the mood you want to set. We'll shape the food conversation around it.",
    closingCtaLabel: "Plan a private gathering",
    occasions: [
      {
        slug: "birthdays",
        number: "01",
        title: "Birthdays",
        categoryHeadline: "Another year, another reason to gather.",
        categoryDescription:
          "Birthdays can be intimate dinners, family lunches or lively celebrations with a much wider circle of guests. The menu should reflect the person being celebrated and the atmosphere planned for the gathering. From familiar favourites to a more adventurous selection, the food should feel like part of the celebration rather than an afterthought.",
        heroHeadline: "A celebration that feels like the person being celebrated.",
        heroParagraphs: [
          "No two birthdays have to look alike. One may be a quiet family meal, another a lively gathering of friends, and another a milestone celebration with a larger guest list.",
          "The catering should reflect the personality of the occasion and the people attending. The menu, presentation and service format can be considered around the atmosphere the host wants to create.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Personal taste at the centre of the table.",
        contextParagraphs: [
          "A milestone birthday for a parent carries a completely different energy from an evening with close friends or a daytime family lunch. Every detail of the table works better when it mirrors the person being celebrated.",
          "From comforting childhood favourites to global flavours they love, a thoughtful birthday menu turns the meal into part of the celebration itself.",
        ],
        considerations: [
          {
            title: "The mood",
            body: "A relaxed lunch, a formal dinner or a lively party each calls for a different food experience.",
          },
          {
            title: "The guest list",
            body: "Age groups, food preferences and dietary requirements all influence menu planning.",
          },
          {
            title: "The details",
            body: "Themed elements, food presentation and the style of service can be discussed as part of the overall celebration.",
          },
        ],
        foodServiceHeadline: "Easy hosting from welcome to celebration cake.",
        foodServiceParagraphs: [
          "Whether hosted in a living room, terrace or private dining hall, birthday catering is paced so the host can stay with their guests instead of managing the kitchen.",
          "We discuss arrival timing, dessert moments and mixed age-group preferences so every guest finds something memorable on the table.",
        ],
        closingLine: "Another year deserves something worth gathering for.",
        heroImageKey: "private-sweets",
        featureImageKey: "private-mediterranean",
        galleryKeys: ["private-sweets", "private-mediterranean", "private-main", "wedding-dessert"],
      },
      {
        slug: "anniversaries",
        number: "02",
        title: "Anniversaries",
        categoryHeadline: "Marking a moment that belongs to two people.",
        categoryDescription:
          "An anniversary is often about bringing close family and friends together to recognise a shared milestone. The scale may be small, but the occasion carries its own meaning. A considered menu, thoughtful presentation and an unhurried service rhythm can help create a setting where people have time to enjoy the celebration.",
        heroHeadline: "A shared milestone, celebrated together.",
        heroParagraphs: [
          "An anniversary is a reason to bring people together and mark a moment that matters. The gathering may be intimate or include a wider circle of family and friends.",
          "The food should feel appropriate to the occasion, from a composed meal to a relaxed celebration where guests can spend time together.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Unhurried hospitality for meaningful years.",
        contextParagraphs: [
          "Milestone anniversaries gather generations of family and longtime friends who want time to reminisce, share stories and linger around the table without rushing through a tight programme.",
          "Composed presentation and warm, unhurried service give the evening the quiet elegance the occasion deserves.",
        ],
        considerations: [
          {
            title: "The kind of celebration",
            body: "The guest profile and atmosphere help determine the style of menu and service.",
          },
          {
            title: "A considered menu",
            body: "Food can reflect favourite cuisines, familiar dishes and the preferences of the hosts.",
          },
          {
            title: "Time together",
            body: "Service should allow guests to enjoy the occasion without feeling hurried through the meal.",
          },
        ],
        foodServiceHeadline: "Graceful pacing for an evening of stories.",
        foodServiceParagraphs: [
          "Anniversary menus often weave together nostalgic family dishes with refined courses and a memorable sweet finish.",
          "Service timing is arranged around toasts, family photographs and comfortable conversation so the dining experience feels effortless.",
        ],
        closingLine: "Some moments deserve to be celebrated more than once.",
        heroImageKey: "private-main",
        featureImageKey: "detail-featured",
        galleryKeys: ["private-main", "detail-featured", "wedding-table", "private-sweets"],
      },
      {
        slug: "baby-showers",
        number: "03",
        title: "Baby Showers",
        categoryHeadline: "A little gathering before a very big change.",
        categoryDescription:
          "Baby showers are usually warm, social occasions built around family and close friends. The food should be easy to enjoy while guests meet, share stories and take part in the gathering. Menu choices can reflect the time of day, the guest profile, dietary preferences and the atmosphere the hosts have in mind.",
        heroHeadline: "A little celebration before a very big arrival.",
        heroParagraphs: [
          "A baby shower brings together close family and friends to celebrate an approaching new chapter. It is usually a warm, social gathering with time for conversation, photographs and shared moments.",
          "The catering should feel welcoming and easy to enjoy, with menu choices planned around the time, guest profile and preferences of the hosts.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Warm, gentle hospitality for family and close friends.",
        contextParagraphs: [
          "Baby showers frequently take place over late mornings, brunches or relaxed afternoons, bringing together close relatives, friends and expectant parents in a joyful, comfortable setting.",
          "Light, inviting food and thoughtful presentation keep the gathering social and relaxed while honouring the family's customs and dietary wishes.",
        ],
        considerations: [
          {
            title: "The gathering",
            body: "Understand whether the event is a daytime celebration, brunch, lunch or an evening get-together.",
          },
          {
            title: "The menu",
            body: "Food choices can be made around dietary considerations, guest preferences and the style of the celebration.",
          },
          {
            title: "The atmosphere",
            body: "Presentation and service can complement the theme without overwhelming the gathering.",
          },
        ],
        foodServiceHeadline: "Approachable food for daytime warmth.",
        foodServiceParagraphs: [
          "Daytime baby showers benefit from refreshing beverages, inviting small plates, comforting mains and delicate sweets that look lovely on a sunlit table.",
          "Service stays warm and unobtrusive around blessings, photographs and games so hosts can enjoy the celebration fully.",
        ],
        closingLine: "A warm table for the people waiting to welcome someone new.",
        heroImageKey: "daytime-garden-pavilion",
        featureImageKey: "daytime-orchid-table",
        galleryKeys: [
          "daytime-garden-pavilion",
          "daytime-orchid-table",
          "daytime-orchid-portrait",
          "private-gift",
        ],
      },
      {
        slug: "family-gatherings",
        number: "04",
        title: "Family Gatherings",
        categoryHeadline: "Different generations. Familiar food. One table.",
        categoryDescription:
          "Family gatherings bring together people with different preferences, ages and food memories. Some come looking for a familiar dish; others enjoy discovering something new. The menu should have enough variety to make everyone feel considered while retaining the warmth and familiarity that make a family meal special.",
        heroHeadline: "The people change. The food memories stay.",
        heroParagraphs: [
          "Family gatherings often bring together several generations, each with different preferences and familiar favourites. The occasion may be a reunion, a festive meal or simply time spent with people who do not get to sit around the same table often enough.",
          "The menu should bring variety and comfort into the same experience, while giving the host more time to enjoy the gathering.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Honouring comfort across three generations.",
        contextParagraphs: [
          "Few tables are as rewarding — or as discerning — as a full family gathering. Grandparents may look forward to classic regional cooking prepared with patience, while younger relatives enjoy lively contemporary flavours.",
          "When both sit naturally side by side, everyone at the table feels remembered and cared for.",
        ],
        considerations: [
          {
            title: "Familiar favourites",
            body: "Consider dishes and food traditions that hold meaning for the family.",
          },
          {
            title: "Something for everyone",
            body: "Age, dietary preferences and different tastes should all have a place in menu planning.",
          },
          {
            title: "Time around the table",
            body: "Choose a service format that suits how the family wants to spend the occasion.",
          },
        ],
        foodServiceHeadline: "Generous spreads built for lingering together.",
        foodServiceParagraphs: [
          "Family gatherings often stretch happily across an afternoon or evening, so dishes are chosen to stay comforting and welcoming across second helpings and long conversations.",
          "Clear attention to Jain, low-spice or senior-friendly options ensures every generation eats with ease.",
        ],
        closingLine: "A family gathering is always better when everyone finds something they love.",
        heroImageKey: "wedding-thali",
        featureImageKey: "community-regional",
        galleryKeys: ["wedding-thali", "community-regional", "private-home", "private-sweets"],
      },
      {
        slug: "house-parties",
        number: "05",
        title: "House Parties",
        categoryHeadline: "Bring the gathering home. Let the food do its part.",
        categoryDescription:
          "House parties have a rhythm of their own. Guests arrive at different times, conversations move from room to room and the host should not have to spend the entire evening managing food. The catering approach should take the home's layout, available preparation space, guest movement and style of gathering into account.",
        heroHeadline: "Open the doors. Bring everyone together.",
        heroParagraphs: [
          "A house party is built around the comfort of a familiar space. Guests arrive, move between rooms, catch up and settle into conversations at their own pace.",
          "Catering for a home requires an understanding of the space and what it can accommodate. The kitchen, serving area, guest movement and format of the gathering all influence how the food should be planned.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Effortless hosting inside your own space.",
        contextParagraphs: [
          "When hosting at home, the best evenings happen when the host is part of the conversation rather than stuck reheating trays in the kitchen. Guests drift between living rooms, balconies and dining tables over several relaxed hours.",
          "Adapting the menu and setup cleanly to the home's footprint keeps everything feeling intimate, neat and genuinely welcoming.",
        ],
        considerations: [
          {
            title: "The space",
            body: "Understand the available kitchen, service areas and room arrangement.",
          },
          {
            title: "The food format",
            body: "Menus should be practical for the way guests will move and interact.",
          },
          {
            title: "The host's experience",
            body: "The catering approach should help the host spend more time with guests and less time managing the meal.",
          },
        ],
        foodServiceHeadline: "Smart formats tailored to home layouts.",
        foodServiceParagraphs: [
          "House-party menus favour vibrant, easy-to-enjoy plates and sharing bowls that look abundant on a dining table or console without requiring bulky equipment.",
          "Understanding lift access, counter space and clean-up needs upfront ensures the home feels calm before, during and after the gathering.",
        ],
        closingLine: "A good house party feels effortless to the people enjoying it.",
        heroImageKey: "private-home",
        featureImageKey: "private-mediterranean",
        galleryKeys: ["private-home", "private-mediterranean", "corporate-italian", "private-main"],
      },
    ],
  },

  /* =========================================================================
   * 04. COMMUNITY (3 occasions in exact order)
   * ========================================================================= */
  {
    slug: "community",
    number: "04",
    name: "Community",
    tileDescription:
      "Religious, cultural and festival gatherings where food has always been part of how people connect.",
    eyebrow: "EVENTS / COMMUNITY",
    heroLines: ["A gathering becomes meaningful", "when everyone has a place at the table."],
    heroMobileLines: [
      "A gathering becomes",
      "meaningful when",
      "everyone has a",
      "place at the table.",
    ],
    heroSupporting:
      "Grounded, respectful catering for religious occasions, community feasts and festival celebrations.",
    heroImageKey: "community-main",
    introEyebrow: "SHARED TRADITIONS",
    introHeadline: "Rooted in listening, care and culinary respect.",
    introParagraphs: [
      "Community occasions bring people together around shared traditions, beliefs, celebrations and a sense of belonging. The gathering may span generations, involve established rituals or bring a large number of people together for a shared meal.",
      "Food has a particularly important place in these settings. It needs to reflect the character of the occasion while being planned with care for the people attending.",
      "Diamond approaches community catering with attention to the nature of the gathering, the food traditions involved, dietary preferences, timing and scale.",
    ],
    occasionsEyebrow: "COMMUNITY OCCASIONS",
    occasionsHeadline: "Three ways communities gather around food.",
    occasionsIntro:
      "Explore how Diamond prepares for religious and cultural gatherings, shared community feasts and seasonal festival celebrations.",
    featureEyebrow: "CULTURAL SENSITIVITY",
    featureHeadline: "Every community has its own food traditions.",
    featureParagraphs: [
      "A menu for a community gathering should not begin with assumptions. It should begin with listening. The occasion, the community's customs and the food preferences of the people attending should shape the conversation.",
      "The details matter, from ingredient choices to the way the meal is served.",
    ],
    featureImageKey: "community-satvik",
    featureSecondaryImageKey: "community-regional",
    featureTone: "paper",
    galleryKeys: ["community-main", "community-satvik", "community-regional", "community-feast"],
    faqs: [
      {
        question: "Can menus reflect specific religious and cultural food requirements?",
        answer:
          "Yes. Community menus are planned by first understanding the traditions, customs and preparation requirements important to the occasion so every dish aligns respectfully with the gathering.",
      },
      {
        question: "Can Jain and Satvik preferences be discussed?",
        answer:
          "Yes. Jain, Satvik and other traditional dietary practices are central to many community gatherings and are discussed carefully regarding both ingredients and preparation.",
      },
      {
        question: "Can Diamond cater for large shared meals?",
        answer:
          "Yes. We plan preparation quantities, serving flow and team coordination around expected attendance so large shared meals remain organised and consistent throughout service.",
      },
      {
        question: "How should serving arrangements be planned for a community gathering?",
        answer:
          "Serving arrangements depend on the venue, guest movement and whether the gathering calls for seated community dining, staggered batches or structured buffet lines. We discuss these details early in planning.",
      },
    ],
    closingEyebrow: "COMMUNITY ENQUIRIES",
    closingHeadline: "Let's prepare a table that honours the occasion.",
    closingBody:
      "Share the nature of your community gathering, any dietary traditions and your expected attendance. We'll begin by listening carefully to what matters most.",
    closingCtaLabel: "Plan a community event",
    occasions: [
      {
        slug: "religious-cultural-gatherings",
        number: "01",
        title: "Religious & Cultural Gatherings",
        categoryHeadline: "Food that respects the occasion.",
        categoryDescription:
          "Religious and cultural gatherings are shaped by traditions that are meaningful to the people attending. The food should respect those customs, including dietary preferences, preparation requirements and the timing of the occasion. The catering conversation begins by understanding the community and what the gathering calls for.",
        heroHeadline: "Tradition has a place at every table.",
        heroParagraphs: [
          "Religious and cultural gatherings carry food traditions, customs and expectations that matter to the people attending. The menu should be shaped by those requirements rather than assuming that every gathering follows the same format.",
          "The first conversation should understand the occasion, the community's practices, dietary preferences and the way the gathering is organised.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Sincere hospitality shaped by established customs.",
        contextParagraphs: [
          "From prayer assemblies and temple functions to cultural milestones, guests arrive with deep appreciation for authenticity and discipline. Small details — purity of ingredients, adherence to dietary guidelines and calm service around rituals — carry lasting weight.",
          "Approachable organisation behind the scenes allows organisers and elders to focus wholly on the meaning of the gathering.",
        ],
        considerations: [
          {
            title: "Traditions and preferences",
            body: "Understand the food requirements and practices relevant to the event.",
          },
          {
            title: "The shared setting",
            body: "Plan food and service around the venue, attendance and the structure of the gathering.",
          },
          {
            title: "Respectful preparation",
            body: "Menu choices should be discussed carefully, especially where particular ingredients or preparation methods are important.",
          },
        ],
        foodServiceHeadline: "Discipline, clarity and quiet warmth.",
        foodServiceParagraphs: [
          "Every ingredient requirement — including strict Satvik or Jain preparation — is confirmed before the menu is finalised so preparation remains faithful from kitchen to serving line.",
          "Service timing aligns neatly with prayers, discourses or cultural programmes so guests transition comfortably to the meal.",
        ],
        closingLine: "A thoughtful meal begins with understanding the tradition behind it.",
        heroImageKey: "community-satvik",
        featureImageKey: "community-regional",
        galleryKeys: ["community-satvik", "community-regional", "community-main", "wedding-thali"],
      },
      {
        slug: "community-feasts",
        number: "02",
        title: "Community Feasts",
        categoryHeadline: "A shared meal, served with care.",
        categoryDescription:
          "Community feasts are often defined by the number of people who come together and the importance of feeding everyone well. The food may be traditional, familiar and closely connected to the identity of the gathering. Menu planning, preparation quantities, serving flow and consistency become especially important.",
        heroHeadline: "A meal shared by many, remembered by all.",
        heroParagraphs: [
          "Community feasts bring people together for a common meal, often on a scale where organisation and consistency become especially important.",
          "The catering plan needs to consider preparation quantities, available space, serving arrangements, guest movement and the time available to serve everyone.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Warmth that holds steady from first sitting to last.",
        contextParagraphs: [
          "At a community feast, hospitality is judged by how evenly everyone is looked after — whether seated in the opening batch or arriving towards the end of the day.",
          "Warmth should never disappear just because attendance grows. Careful batch cooking and structured flow preserve the comforting flavour of a shared meal at scale.",
        ],
        considerations: [
          {
            title: "Planning for attendance",
            body: "The expected guest count and service window inform preparation and serving requirements.",
          },
          {
            title: "Consistency across the meal",
            body: "Food quality and serving arrangements should be considered together.",
          },
          {
            title: "Movement and access",
            body: "The layout and serving points influence how comfortably people can access the meal.",
          },
        ],
        foodServiceHeadline: "Organised flow without losing human warmth.",
        foodServiceParagraphs: [
          "We work closely with organisers on dining hall layouts, seating turnover or counter distribution, and replenishment pacing so guests move comfortably without long waits.",
          "Traditional favourites are prepared in disciplined stages to keep temperature, seasoning and texture steady across the entire feast.",
        ],
        closingLine: "When everyone is invited to the meal, everyone deserves to be considered.",
        heroImageKey: "community-feast",
        featureImageKey: "community-main",
        galleryKeys: ["community-feast", "community-main", "wedding-thali", "community-satvik"],
      },
      {
        slug: "festival-gatherings",
        number: "03",
        title: "Festival Gatherings",
        categoryHeadline: "When a community celebrates together.",
        categoryDescription:
          "Festival gatherings bring their own energy, food traditions and expectations. The menu may be closely connected to the season, the cultural calendar or dishes that people look forward to every year. The catering approach should reflect that character while considering guest numbers, service timings and dietary needs.",
        heroHeadline: "The flavours that bring a celebration back every year.",
        heroParagraphs: [
          "Festival gatherings bring together familiar food traditions, shared customs and the excitement of celebrating as a community. The menu may be connected to a season, a religious calendar or dishes that have a special place in the festival.",
          "Diamond approaches festival catering by understanding the food traditions, the guest profile and the nature of the gathering.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Seasonal traditions and collective celebration.",
        contextParagraphs: [
          "Festivals carry unmistakable sensory cues — the aroma of seasonal dishes, familiar festive sweets and the lively energy of neighbours, families and communities gathering together.",
          "Catering for a festival honours those cherished flavours while organising service cleanly for lively crowds and multi-generational families.",
        ],
        considerations: [
          {
            title: "The festival's food identity",
            body: "Recognise the flavours and dishes that matter to the occasion.",
          },
          {
            title: "The scale of celebration",
            body: "Attendance, service timings and the venue influence the format.",
          },
          {
            title: "The shared experience",
            body: "The food should feel connected to the festival while being organised around the practical needs of the gathering.",
          },
        ],
        foodServiceHeadline: "Festive character paired with clear organisation.",
        foodServiceParagraphs: [
          "Menu conversations highlight seasonal dishes, regional sweets and approachable savoury favourites suited to the time of day and celebratory mood.",
          "Clear counter layouts and thoughtful dietary options help everyone enjoy the festive atmosphere comfortably.",
        ],
        closingLine: "Some flavours become part of how a festival is remembered.",
        heroImageKey: "community-main",
        featureImageKey: "private-sweets",
        galleryKeys: ["community-main", "private-sweets", "wedding-chaat", "community-regional"],
      },
    ],
  },

  /* =========================================================================
   * 05. LARGE SCALE (4 occasions in exact order)
   * ========================================================================= */
  {
    slug: "large-scale",
    number: "05",
    name: "Large Scale",
    tileDescription:
      "Exhibitions, sporting occasions, concerts and festivals where the guest experience and the demands of scale meet.",
    eyebrow: "EVENTS / LARGE SCALE",
    heroLines: ["When the gathering grows,", "every detail matters more."],
    heroMobileLines: ["When the gathering", "grows, every detail", "matters more."],
    heroSupporting:
      "Operational clarity and consistent food hospitality built for busy venues, moving crowds and high-volume windows.",
    heroImageKey: "largescale-main",
    introEyebrow: "SCALE WITH STRUCTURE",
    introHeadline: "Site-led planning before the doors ever open.",
    introParagraphs: [
      "Large-scale events bring together substantial audiences, busy spaces and service requirements that can change throughout the day. Exhibitions, sports events, concerts and festivals all have different patterns of movement and different expectations from food service.",
      "At this scale, catering begins with understanding the site, the audience, the programme, service access and the available preparation arrangements.",
      "The objective is to bring consistency and thought to a food experience that has to work within a much larger operation.",
    ],
    occasionsEyebrow: "LARGE-SCALE OCCASIONS",
    occasionsHeadline: "Four high-volume settings, each with its own rhythm.",
    occasionsIntro:
      "Explore how Diamond adapts food formats, service points and operational planning for exhibitions, sports events, concerts and festivals.",
    featureEyebrow: "OPERATIONAL FOUNDATION",
    featureHeadline: "Planning for scale begins before the first guest arrives.",
    featureParagraphs: [
      "A large event requires a clear understanding of the venue and the operation around it. The available preparation areas, access routes, service points, programme, audience profile and service windows all influence the catering plan.",
      "We start with the practical requirements of the site and work towards a menu and service approach that fits the event.",
    ],
    featureImageKey: "largescale-outdoor",
    featureSecondaryImageKey: "largescale-wok",
    featureTone: "charcoal",
    galleryKeys: [
      "largescale-main",
      "largescale-outdoor",
      "largescale-wok",
      "largescale-street",
      "detail-menu",
    ],
    faqs: [
      {
        question: "Can the catering approach be planned around the event venue?",
        answer:
          "Yes. Large-scale catering always starts with the venue — reviewing access routes, preparation space, service counter placement and audience circulation before finalising menu formats.",
      },
      {
        question: "What information is needed for a large-scale catering enquiry?",
        answer:
          "Share the event type, venue, dates, expected daily or total attendance, programme hours and any distinct guest zones (such as general visitors, exhibitors or VIP hospitality).",
      },
      {
        question: "Can service be organised around fixed programme timings?",
        answer:
          "Yes. Understanding opening hours, match breaks, performance intervals or peak visitor surges helps plan preparation waves and staffing so service stays responsive during busy windows.",
      },
      {
        question: "Can a menu offer different formats for different audiences?",
        answer:
          "Yes. Many large events serve distinct groups — such as attendees, organisers, exhibitors or hospitality lounges — and menus can be structured accordingly.",
      },
    ],
    closingEyebrow: "LARGE-SCALE ENQUIRIES",
    closingHeadline: "Let's plan food service that keeps pace with the venue.",
    closingBody:
      "Share your venue details, schedule and audience profile. We'll begin with the practical needs of the site and shape the catering plan around them.",
    closingCtaLabel: "Plan a large-scale event",
    occasions: [
      {
        slug: "exhibitions",
        number: "01",
        title: "Exhibitions",
        categoryHeadline: "Food that works around a moving audience.",
        categoryDescription:
          "Exhibitions bring visitors, exhibitors, organisers and teams into the same venue, often over long hours. People arrive at different times and may have limited breaks between scheduled interactions. The catering arrangement should consider visitor movement, accessible service points, available space and the different requirements of attendees and exhibitors.",
        heroHeadline: "A busy floor needs a well-considered food experience.",
        heroParagraphs: [
          "Exhibitions bring together visitors, exhibitors, event teams and organisers, often across long opening hours. People may be moving constantly between displays, meetings and scheduled interactions.",
          "Catering should take the layout, visitor flow and available facilities into account, with service options that work within the way the exhibition is experienced.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Serving steady footfall across full exhibition hours.",
        contextParagraphs: [
          "An exhibition floor rarely pauses all at once. Visitors drop in throughout the day, exhibitors step away from booths in quick relays, and organisers manage VIP walkthroughs alongside general public flow.",
          "Practical, accessible food service gives everyone a dependable place to recharge without pulling them off the floor for longer than necessary.",
        ],
        considerations: [
          {
            title: "Visitor movement",
            body: "Understand where people gather and the routes through which they move.",
          },
          {
            title: "Service locations",
            body: "Consider the access and placement of food service within the exhibition environment.",
          },
          {
            title: "Service windows",
            body: "The flow of visitors and the exhibition schedule influence how food should be arranged.",
          },
        ],
        foodServiceHeadline: "Practical formats built for all-day consistency.",
        foodServiceParagraphs: [
          "Exhibition menus emphasise clean, easy-to-carry options for busy aisles alongside structured hospitality zones for exhibitors, speakers or invited buyers where required.",
          "Replenishment schedules are planned around peak midday hours and multi-day freshness.",
        ],
        closingLine: "Keep the floor moving and give people somewhere to pause.",
        heroImageKey: "largescale-main",
        featureImageKey: "corporate-italian",
        galleryKeys: ["largescale-main", "corporate-italian", "corporate-main", "detail-menu"],
      },
      {
        slug: "sports-events",
        number: "02",
        title: "Sports Events",
        categoryHeadline: "The crowd moves. The service has to keep pace.",
        categoryDescription:
          "Sports events create distinct periods of activity, anticipation, breaks and celebration. Food service should be planned around the venue, the crowd's movement, access points and the timing of the event. The right menu and service format will depend on the audience, duration and facilities available at the site.",
        heroHeadline: "Food that understands the pace of the crowd.",
        heroParagraphs: [
          "Sports events have a distinct rhythm, shaped by competition, spectator movement and breaks in activity. The audience may include spectators, teams, officials, organisers and support staff.",
          "The menu and service plan should consider the venue, the expected crowd, access points and the duration of the event.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Sharp peaks, outdoor energy and distinct groups.",
        contextParagraphs: [
          "At a sporting fixture, service demand rises suddenly before start time and surges during intervals, while hospitality enclosures, officials and back-of-house teams operate on separate schedules.",
          "Matching menu formats to each zone — quick-service comfort for moving crowds and composed hospitality for hosted lounges — keeps every area running cleanly.",
        ],
        considerations: [
          {
            title: "The audience",
            body: "Different groups attending the event may have different food requirements.",
          },
          {
            title: "The venue",
            body: "Access, service locations and available preparation facilities influence the catering arrangement.",
          },
          {
            title: "The timing",
            body: "The event schedule and periods of increased crowd movement should inform service planning.",
          },
        ],
        foodServiceHeadline: "Prepared ahead of every break in play.",
        foodServiceParagraphs: [
          "Because interval windows are brief, preparation is staged so food is ready, hot and easy to serve the moment spectators step away from their seats.",
          "Outdoor conditions, weather readiness and clean packaging or serving ware are addressed early in the site plan.",
        ],
        closingLine: "A good event experience has to work on and off the field.",
        heroImageKey: "largescale-outdoor",
        featureImageKey: "largescale-street",
        galleryKeys: [
          "largescale-outdoor",
          "largescale-street",
          "largescale-main",
          "detail-drinks-2",
        ],
      },
      {
        slug: "concerts",
        number: "03",
        title: "Concerts",
        categoryHeadline: "A live experience needs a different kind of food rhythm.",
        categoryDescription:
          "Concerts gather people around a central performance, with periods before the show, intervals where relevant and activity after the main programme. Catering has to work around audience movement and limited service windows, considering counter placement, menu format and guest flow.",
        heroHeadline: "A crowd gathered for the music, with food in the mix.",
        heroParagraphs: [
          "Concerts create concentrated periods of activity around a central performance. Guests may arrive early, move between areas and look for food during specific periods of the event.",
          "Catering should take these movement patterns into account, including the location of service areas and the limited time available during busy periods.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "Built for gates-open energy and quick intervals.",
        contextParagraphs: [
          "Concertgoers want food that matches the liveliness of an evening out without trapping them in slow queues while the headline act is about to begin.",
          "Clear menu choices, expressive flavours and well-placed counters allow guests to eat comfortably before the show, between sets or inside hospitality areas.",
        ],
        considerations: [
          {
            title: "Before the performance",
            body: "Arrival periods may create an opportunity for food service before the main programme begins.",
          },
          {
            title: "Across the venue",
            body: "Different event layouts can influence where and how guests access food.",
          },
          {
            title: "The service rush",
            body: "The expected crowd and schedule should inform the menu format and service arrangements.",
          },
        ],
        foodServiceHeadline: "Fast, expressive plates that match the evening.",
        foodServiceParagraphs: [
          "Concert menus prioritise decisive flavours and streamlined assembly so service lines keep moving steadily during high-demand surges.",
          "Where backstage artist hospitality or VIP viewing areas exist alongside general spaces, each area is planned with its own appropriate service style.",
        ],
        closingLine: "Make the time between the music count too.",
        heroImageKey: "crimson-pavilion-chefs",
        featureImageKey: "crimson-pavilion-portrait",
        galleryKeys: [
          "crimson-pavilion-chefs",
          "largescale-wok",
          "largescale-street",
          "largescale-main",
        ],
      },
      {
        slug: "festivals",
        number: "04",
        title: "Festivals",
        categoryHeadline: "Many experiences, one larger gathering.",
        categoryDescription:
          "Festivals may bring together food, performances, activities, communities and visitors over an extended period. The audience may change throughout the day, and the catering environment can be more dynamic than a conventional event. Menu variety, service flow, preparation space and consistent availability are key.",
        heroHeadline: "A larger gathering with room for many experiences.",
        heroParagraphs: [
          "Festivals often bring together performances, activities, visitors and communities across an extended period. The food experience can become an important part of how people spend their time at the venue.",
          "Catering needs to account for the audience, programme, available preparation space and the pattern of visitor movement throughout the event.",
        ],
        contextEyebrow: "THE OCCASION IN CONTEXT",
        contextHeadline: "An evolving crowd from daytime browsing to evening lights.",
        contextParagraphs: [
          "Public and cultural festivals shift character as the hours pass — families and daytime visitors give way to evening crowds drawn by headline programmes, lights and lively gathering spaces.",
          "Food becomes one of the anchors people explore across the venue, rewarding variety, visual appetite appeal and dependable preparation from opening hour to close.",
        ],
        considerations: [
          {
            title: "A varied audience",
            body: "Consider the different kinds of visitors attending and the range of food preferences.",
          },
          {
            title: "An evolving crowd",
            body: "Attendance and movement may change at different points during the festival.",
          },
          {
            title: "The overall experience",
            body: "Menu variety and service format should complement the character of the festival.",
          },
        ],
        foodServiceHeadline: "Sustaining variety and freshness across long hours.",
        foodServiceParagraphs: [
          "Festival catering balances multiple approachable cuisines and formats with clear back-of-house replenishment so popular stations remain well-stocked throughout the schedule.",
          "Site layout, queue lanes and prep access are reviewed early to keep the visitor experience open and enjoyable.",
        ],
        closingLine: "A festival has many moments. Food can be part of more than one of them.",
        heroImageKey: "largescale-street",
        featureImageKey: "largescale-outdoor",
        galleryKeys: ["largescale-street", "largescale-outdoor", "largescale-wok", "wedding-chaat"],
      },
    ],
  },

  /* =========================================================================
   * 06. DESTINATIONS (Dedicated category page, plural route /events/destinations, no subcategories)
   * ========================================================================= */
  {
    slug: "destinations",
    number: "06",
    name: "Destinations",
    tileDescription:
      "Taking the Diamond approach to a different setting, with food and service considered around the character of the destination.",
    eyebrow: "EVENTS / DESTINATIONS",
    heroLines: ["A different setting.", "The same thought at the table."],
    heroMobileLines: ["A different setting.", "The same thought", "at the table."],
    heroSupporting:
      "Destination catering approached from the realities of the location, the venue and the gathering you have in mind.",
    heroImageKey: "destination-main",
    introEyebrow: "BEYOND THE FAMILIAR VENUE",
    introHeadline: "Location shapes every practical decision.",
    introParagraphs: [
      "Some occasions deserve to happen somewhere beyond the familiar venue. A destination changes more than the view. It changes the preparation, the available facilities, the movement of people and the way food reaches the guest.",
      "Destination catering calls for an understanding of the location as much as the occasion. The menu, preparation requirements, equipment, staffing and service arrangements have to be considered in relation to the setting.",
      "Diamond approaches the destination brief by starting with the practical realities of the location, then shaping the food experience around them.",
    ],
    occasionsEyebrow: "",
    occasionsHeadline: "",
    occasionsIntro: "",
    featureEyebrow: "BEFORE THE JOURNEY",
    featureHeadline: "The work begins long before the event date.",
    featureParagraphs: [
      "Destination catering needs an early understanding of the practical details. The location, access, venue facilities, guest count, event schedule and menu preferences should all be discussed before the service plan is finalised.",
      "This helps identify what can be prepared at the destination, what needs to be transported and what arrangements may be required on site.",
    ],
    featureImageKey: "courtyard-cabana-lawn",
    featureSecondaryImageKey: "poolside-orchid-table",
    featureTone: "linen",
    galleryKeys: [
      "destination-main",
      "courtyard-cabana-lawn",
      "poolside-orchid-table",
      "diwan-lantern-table",
    ],
    faqs: [
      {
        question: "How early should a destination event be discussed?",
        answer:
          "The earlier the conversation starts, the better. Early planning leaves room to review the venue's kitchen facilities, local access, multi-day meal schedules and preparation needs before finalising menus.",
      },
      {
        question: "Can the menu be adapted to the location?",
        answer:
          "Yes. Adapting the menu to the climate, venue setup and available preparation facilities ensures every dish reaches the table at its best while honouring your occasion and dietary preferences.",
      },
      {
        question: "What venue information does Diamond need?",
        answer:
          "Helpful details include the property or venue name, location, kitchen and back-of-house facilities, venue guidelines for external caterers, event dates and approximate guest count.",
      },
      {
        question: "Can the catering requirements be assessed before confirming the event?",
        answer:
          "Yes. Sharing the location, venue details and outline itinerary lets our team discuss feasibility, preparation requirements and service structure before you lock in your final plan.",
      },
    ],
    closingEyebrow: "DESTINATION ENQUIRIES",
    closingHeadline: "Take the Diamond table somewhere new.",
    closingBody:
      "Share your destination, the occasion and the details you have so far. We'll begin with the requirements of the location and work from there.",
    closingCtaLabel: "Plan a destination event",
    occasions: [],
  },
];

/* ============================================================================
 * Pure lookup, navigation, redirect, and contact prefill helpers
 * ============================================================================ */

export function getCategoryBySlug(slug: string): EventCategoryData | undefined {
  return eventCategories.find((c) => c.slug === slug);
}

export function getOccasionBySlug(
  categorySlug: string,
  occasionSlug: string,
): {
  category: EventCategoryData;
  occasion: OccasionData;
  index: number;
} | null {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const index = category.occasions.findIndex((o) => o.slug === occasionSlug);
  if (index < 0) return null;
  return { category, occasion: category.occasions[index]!, index };
}

export function getAdjacentCategories(slug: EventCategorySlug): {
  prev: EventCategoryData;
  next: EventCategoryData;
} {
  const index = eventCategories.findIndex((c) => c.slug === slug);
  const safeIndex = index < 0 ? 0 : index;
  const prev = eventCategories[(safeIndex - 1 + eventCategories.length) % eventCategories.length]!;
  const next = eventCategories[(safeIndex + 1) % eventCategories.length]!;
  return { prev, next };
}

export function getAdjacentOccasions(
  categorySlug: EventCategorySlug,
  occasionSlug: string,
): {
  prev: OccasionData | null;
  next: OccasionData | null;
} {
  const found = getOccasionBySlug(categorySlug, occasionSlug);
  if (!found) return { prev: null, next: null };
  const { category, index } = found;
  return {
    prev: category.occasions[index - 1] ?? null,
    next: category.occasions[index + 1] ?? null,
  };
}

/**
 * Legacy category route redirects (e.g. singular /events/destination -> /events/destinations).
 */
export function resolveLegacyCategoryRedirect(slug: string): string | null {
  if (slug === "destination") return "/events/destinations";
  return null;
}

/**
 * Legacy removed sub-event redirects to the most relevant active page or parent category.
 * Returns null if the slug is completely unrecognized (so genuine 404s stay 404).
 */
const legacySubRedirects: Record<string, string> = {
  // Removed Weddings sub-events
  "weddings/vidaai": "/events/weddings",
  "weddings/post-wedding-brunch": "/events/weddings",
  // Removed Corporate sub-events
  "corporate/seminars": "/events/corporate",
  "corporate/dealer-meets": "/events/corporate",
  "corporate/working-lunches": "/events/corporate",
  "corporate/office-gatherings": "/events/corporate",
  // Removed Private sub-events
  "private/milestone-celebrations": "/events/private",
  "private/engagements": "/events/weddings/engagement",
  "private/at-home-celebrations": "/events/private/house-parties",
  // Removed/merged Community sub-events
  "community/religious-gatherings": "/events/community/religious-cultural-gatherings",
  "community/cultural-celebrations": "/events/community/religious-cultural-gatherings",
  "community/samaj-events": "/events/community",
  "community/temple-functions": "/events/community/religious-cultural-gatherings",
  "community/charity-meals": "/events/community/community-feasts",
  "community/large-shared-meals": "/events/community/community-feasts",
  // Removed/moved Large-Scale sub-events
  "large-scale/trade-fairs": "/events/large-scale/exhibitions",
  "large-scale/ground-events": "/events/large-scale",
  "large-scale/public-gatherings": "/events/large-scale",
  "large-scale/large-community-functions": "/events/large-scale",
  "large-scale/multi-day-events": "/events/large-scale",
  "large-scale/institutional-gatherings": "/events/corporate/institutional-gatherings",
};

export function resolveLegacySubRedirect(categorySlug: string, subSlug: string): string | null {
  const normalizedCategory = categorySlug === "destination" ? "destinations" : categorySlug;
  if (normalizedCategory === "destinations") return "/events/destinations";
  return legacySubRedirects[`${normalizedCategory}/${subSlug}`] ?? null;
}

/**
 * Maps Events categories to the exact eventType options in src/lib/enquiry.ts.
 */
const categoryToEnquiryType: Record<EventCategorySlug, string> = {
  weddings: "Wedding",
  corporate: "Corporate",
  private: "Private celebration",
  community: "Community occasion",
  "large-scale": "Large-scale event",
  destinations: "Destination event",
};

export function buildContactHref(
  categorySlug?: EventCategorySlug,
  occasionSlug?: string,
): { to: "/contact"; search?: { event?: string; occasion?: string } } {
  if (!categorySlug) return { to: "/contact" };
  return {
    to: "/contact",
    search: occasionSlug
      ? { event: categorySlug, occasion: occasionSlug }
      : { event: categorySlug },
  };
}

export function resolveContactPrefill(search: { event?: string; occasion?: string }): {
  eventType: string;
  categoryName: string | null;
  occasionTitle: string | null;
  prefilledNotes: string;
} {
  const rawEvent = search.event?.trim().toLowerCase();
  const normalizedSlug = rawEvent === "destination" ? "destinations" : rawEvent;
  const category = normalizedSlug ? getCategoryBySlug(normalizedSlug) : undefined;

  if (!category) {
    return {
      eventType: "",
      categoryName: null,
      occasionTitle: null,
      prefilledNotes: "",
    };
  }

  const eventType = categoryToEnquiryType[category.slug];
  const rawOccasion = search.occasion?.trim().toLowerCase();
  const matchedOccasion = rawOccasion
    ? category.occasions.find((o) => o.slug === rawOccasion)
    : undefined;

  const prefilledNotes = matchedOccasion
    ? `Enquiring about: ${category.name} — ${matchedOccasion.title}`
    : category.slug === "destinations"
      ? "Enquiring about: Destination event catering"
      : `Enquiring about: ${category.name} catering`;

  return {
    eventType,
    categoryName: category.name,
    occasionTitle: matchedOccasion?.title ?? null,
    prefilledNotes,
  };
}
