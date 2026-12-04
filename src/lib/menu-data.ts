/**
 * Structured editorial data and pure scroll/index helpers for the /menu page.
 * Kept free of image/DOM imports so it runs cleanly in both SSR and node:test.
 */

export type MenuImageKey =
  | "hero"
  | "closing-detail"
  | "theme-temples"
  | "theme-victorian"
  | "theme-global-street"
  | "theme-indian-street"
  | "theme-silk-route"
  | "theme-havelis"
  | "theme-royal-india"
  | "theme-around-world"
  | "theme-gujarat"
  | "theme-seoul"
  | "theme-cherry-blossom"
  | "cuisine-indian-classics"
  | "cuisine-european"
  | "cuisine-oriental"
  | "cuisine-american"
  | "cuisine-mediterranean"
  | "cuisine-molecular"
  | "cuisine-modern-indian"
  | "cuisine-chaat-bazaar"
  | "cuisine-jain-satvik"
  | "cuisine-desserts"
  | "plate-beginning"
  | "plate-preparation"
  | "plate-building"
  | "plate-finishing"
  | "plate-complete";

export interface ThematicMenu {
  id: string;
  number: string;
  title: string;
  descriptor: string;
  description: string;
  imageKey: MenuImageKey;
  tableNotes: string[];
  atmosphere: string;
  idealFor: string;
}

export interface CuisineCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  imageKey: MenuImageKey;
}

export interface PlatingStage {
  index: number;
  number: string;
  title: string;
  summary: string;
  imageKey: MenuImageKey;
}

export const menuHeroCopy = {
  eyebrow: "THE DIAMOND MENU",
  headline: "Come to the table.",
  supporting:
    "The first bite sets the tone. The next brings everyone closer. From familiar Indian favourites to menus built around a theme, Diamond brings a wide-ranging kitchen to one table.",
  scrollLabel: "EXPLORE THE MENU",
} as const;

export const thematicSectionCopy = {
  eyebrow: "THEMATIC EXPERIENCES",
  headline: "Give the occasion a point of view.",
  paragraphs: [
    "An Indian street carnival. A Victorian evening. A journey along the Silk Route.",
    "Each theme starts with a world of its own. The food, presentation and setting bring that world to the table.",
  ],
  exploreLabel: "EXPLORE THIS THEME",
} as const;

export const thematicMenuItems: readonly ThematicMenu[] = [
  {
    id: "temples-of-india",
    number: "01",
    title: "Temples of India",
    descriptor: "AN OFFERING TO TRADITION",
    description:
      "A considered Satvik experience inspired by India's temple kitchens and food traditions. Seasonal ingredients, thoughtful preparations and a menu that keeps simplicity at its centre.",
    imageKey: "theme-temples",
    tableNotes: [
      "Hand-hammered brass thalis, katoris and traditional serving vessels",
      "Pure Satvik preparations shaped without onion or garlic",
      "Sacred-kitchen sweets, tempered dals and fresh regional breads",
    ],
    atmosphere: "Warm brass glow, fresh jasmine, calm rhythm of service and unhurried hospitality.",
    idealFor: "Wedding rituals, religious gatherings, morning ceremonies and milestone blessings",
  },
  {
    id: "victorian",
    number: "02",
    title: "Victorian",
    descriptor: "AN EVENING WITH OLD-WORLD CHARACTER",
    description:
      "Inspired by the elegance of the Victorian era, this experience brings together elaborate table settings, period-inspired presentation and food suited to an evening with character.",
    imageKey: "theme-victorian",
    tableNotes: [
      "Candlelit long-table styling with cut crystal and antique metal accents",
      "Coursed European and heritage Anglo-Indian vegetarian plates",
      "Formal service cadence from aperitif hors d'oeuvres to plated desserts",
    ],
    atmosphere:
      "Tall tapers, deep floral runners and the quiet theatre of a stately evening supper.",
    idealFor: "Formal receptions, anniversary dinners, black-tie evenings and private galas",
  },
  {
    id: "global-street-fusion",
    number: "03",
    title: "Global Street Fusion",
    descriptor: "STREET FOOD WITHOUT BORDERS",
    description:
      "Street-food influences from different parts of the world meet in unexpected combinations. Familiar formats, bold flavours and a little room for surprise.",
    imageKey: "theme-global-street",
    tableNotes: [
      "Live high-flame woks, griddles and handheld tasting formats",
      "Cross-cultural pairings uniting Asian aromatics, Latin brightness and Indian spice",
      "Built for standing, mingling and returning for a second plate",
    ],
    atmosphere: "Lively kitchen heat, open counters and energetic aroma drifting across the room.",
    idealFor: "Sangeet nights, cocktail evenings, contemporary launches and celebratory socials",
  },
  {
    id: "indian-street-carnival",
    number: "04",
    title: "Indian Street Carnival",
    descriptor: "THE STREETS COME TO THE TABLE",
    description:
      "A lively celebration of India's street-food culture. Chaat, regional favourites, beloved snacks and the energy of a bustling Indian food bazaar.",
    imageKey: "theme-indian-street",
    tableNotes: [
      "Hand-assembled pani puri, crispy katori chaat and regional tawa favourites",
      "Earthenware kulhads, hammered brass bowls and freshly ground spice blends",
      "Live preparation with chefs finishing every plate to each guest's palate",
    ],
    atmosphere:
      "Crisp textures, bright chutneys, generous movement and nostalgic street-side warmth.",
    idealFor: "Mehendi afternoons, carnival welcomes, family celebrations and festive socials",
  },
  {
    id: "silk-route",
    number: "05",
    title: "Silk Route",
    descriptor: "FLAVOURS ALONG AN ANCIENT JOURNEY",
    description:
      "Inspired by the culinary cultures connected by historic trade routes. Fragrant spices, rich preparations and flavours shaped by generations of exchange.",
    imageKey: "theme-silk-route",
    tableNotes: [
      "Saffron-scented rice dishes, pomegranate glazes and slow-braised gravies",
      "Char-grilled skewers, flatbreads and spiced nut-and-herb accompaniments",
      "Warm lantern-lit styling with textured stone and burnished metalware",
    ],
    atmosphere:
      "Deep spice aromas, candlelit warmth and a sense of culinary storytelling across borders.",
    idealFor: "Evening receptions, destination dinners and intimate gourmet gatherings",
  },
  {
    id: "havelis-of-rajasthan",
    number: "06",
    title: "Havelis of Rajasthan",
    descriptor: "A TASTE OF ROYAL RAJASTHAN",
    description:
      "Inspired by the warmth and grandeur of Rajasthan's traditional havelis. Regional food, traditional favourites and the generosity of Rajasthani hospitality.",
    imageKey: "theme-havelis",
    tableNotes: [
      "Dal baati churma, ker sangri, gatte ki sabzi and warm millet breads",
      "Sandstone-toned presentation, hammered brass thalis and heritage textiles",
      "Generous hospitality paced around conversation and traditional sweets",
    ],
    atmosphere:
      "Golden courtyard light, carved architectural detail and warm desert-spice richness.",
    idealFor: "Destination weddings, heritage venues, welcome lunches and family feasts",
  },
  {
    id: "royal-india",
    number: "07",
    title: "Royal India",
    descriptor: "THE GRANDEUR OF INDIA'S ROYAL KITCHENS",
    description:
      "A menu inspired by the culinary traditions of India's royal households. Distinctive spices, rich preparations and a sense of occasion.",
    imageKey: "theme-royal-india",
    tableNotes: [
      "Slow-simmered shahi gravies, saffron pulaos and delicate tandoor breads",
      "Regal brass and silver-toned serviceware across grand banquet tables",
      "Ceremonial desserts finished with silver leaf, pistachio and rose",
    ],
    atmosphere: "Architectural grandeur, glowing candlelight and composed, gracious table service.",
    idealFor: "Grand wedding banquets, milestone receptions and formal celebratory dinners",
  },
  {
    id: "around-the-world",
    number: "08",
    title: "Around the World",
    descriptor: "MANY DESTINATIONS. ONE TABLE.",
    description:
      "A culinary journey across borders, bringing together dishes and influences from different parts of the world.",
    imageKey: "theme-around-world",
    tableNotes: [
      "Curated tasting stations spanning European, Mediterranean, Asian and American plates",
      "Bite-sized passed hors d'oeuvres alongside abundant grazing tables",
      "Balanced menu pacing so every guest finds both comfort and surprise",
    ],
    atmosphere: "Cosmopolitan, abundant and visually diverse from the first station to the last.",
    idealFor: "Multi-generational receptions, corporate galas and international guest lists",
  },
  {
    id: "gujarat-ni-rasoi",
    number: "09",
    title: "Gujarat ni Rasoi",
    descriptor: "THE WARMTH OF A GUJARATI KITCHEN",
    description:
      "A celebration of Gujarati food and the generosity of its kitchens. Traditional favourites, farsan, comforting preparations and the sweet notes that complete a Gujarati meal.",
    imageKey: "theme-gujarat",
    tableNotes: [
      "Steamed khaman, crisp farsan, seasonal undhiyu and fragrant kadhi",
      "Warm puris, hand-rolled rotis, chutneys and traditional pickles",
      "Generous thali-inspired hospitality finished with handcrafted mithai",
    ],
    atmosphere:
      "Sunlit warmth, abundant hospitality and the unmistakable comfort of home-style craft.",
    idealFor: "Wedding lunches, family gatherings, community celebrations and festive feasts",
  },
  {
    id: "seoul-to-soul",
    number: "10",
    title: "Seoul to Soul",
    descriptor: "FROM KOREAN KITCHENS TO THE TABLE",
    description:
      "An experience inspired by Korean food culture. Bold sauces, layered flavours, comforting bowls and the lively character of Seoul's food scene.",
    imageKey: "theme-seoul",
    tableNotes: [
      "Stone-bowl bibimbap, glossy glass-noodle japchae and crisp savoury pancakes",
      "House-style vegetarian kimchi, sesame greens and bright pickled banchan",
      "Dark slate presentation with bold contrast and vibrant aromatic sauces",
    ],
    atmosphere: "Modern, steaming, kinetic and rooted in bold fermented and toasted flavours.",
    idealFor: "Contemporary cocktail nights, pre-wedding parties and trend-forward dinners",
  },
  {
    id: "cherry-blossom",
    number: "11",
    title: "Cherry Blossom",
    descriptor: "A LITTLE SEASON OF BEAUTY",
    description:
      "Inspired by Japanese spring and the beauty of cherry blossom season. Delicate presentation, Japanese-inspired flavours and an atmosphere of quiet elegance.",
    imageKey: "theme-cherry-blossom",
    tableNotes: [
      "Botanical maki rolls, crisp vegetable tempura and chilled sesame soba",
      "Speckled ceramics, pale timber surfaces and understated seasonal garnishes",
      "Delicate matcha and sakura-inspired finishes with quiet visual restraint",
    ],
    atmosphere: "Soft morning light, calm negative space and meticulous attention to every plate.",
    idealFor: "Daytime brunches, intimate engagements, garden lunches and refined receptions",
  },
];

export const cuisineSectionCopy = {
  eyebrow: "FROM THE MENU",
  headline: "Ten ways into the Diamond kitchen.",
  supporting:
    "Some flavours feel like home. Others take you somewhere new. Our menu brings together familiar culinary traditions, contemporary interpretations and distinctive food cultures, all with room to make the experience your own.",
  subline: "A selection of ten. And plenty more beyond them.",
  closingLabel: "TEN SELECTIONS. NO FIXED LIMITS.",
  closingBody:
    "These are starting points, not boundaries. Menus can be adapted around the occasion, the guest list, dietary preferences and the flavours you want to bring to the table.",
} as const;

export const cuisineCollectionItems: readonly CuisineCategory[] = [
  {
    id: "indian-classics",
    number: "01",
    title: "Indian Classics",
    description:
      "The dishes that have earned a permanent place at the Indian table. Familiar favourites and traditional preparations, made for gatherings of every kind.",
    imageKey: "cuisine-indian-classics",
  },
  {
    id: "european",
    number: "02",
    title: "European",
    description:
      "From rustic favourites to refined contemporary preparations, a selection inspired by the diverse culinary traditions of Europe.",
    imageKey: "cuisine-european",
  },
  {
    id: "oriental",
    number: "03",
    title: "Oriental",
    description:
      "A range of Asian-inspired flavours, textures and cooking traditions, from aromatic preparations to comforting favourites.",
    imageKey: "cuisine-oriental",
  },
  {
    id: "american",
    number: "04",
    title: "American",
    description:
      "Bold flavours, hearty plates and familiar comfort-food favourites, alongside contemporary interpretations.",
    imageKey: "cuisine-american",
  },
  {
    id: "mediterranean",
    number: "05",
    title: "Mediterranean",
    description:
      "Fresh ingredients, vibrant herbs, grains, olive oil and the bright, generous flavours associated with Mediterranean cooking.",
    imageKey: "cuisine-mediterranean",
  },
  {
    id: "molecular-gastronomy",
    number: "06",
    title: "Molecular Gastronomy",
    description:
      "An experimental side of the menu, exploring technique, texture, temperature and presentation to give familiar ingredients an unexpected expression.",
    imageKey: "cuisine-molecular",
  },
  {
    id: "modern-indian",
    number: "07",
    title: "Modern Indian",
    description:
      "Regional ingredients and recognisable Indian flavours, reinterpreted with a contemporary perspective and thoughtful presentation.",
    imageKey: "cuisine-modern-indian",
  },
  {
    id: "chaat-bazaar",
    number: "08",
    title: "Chaat Bazaar",
    description:
      "Sweet, sour, spicy, crunchy and tangy. A celebration of India's much-loved chaat counters and street-side favourites.",
    imageKey: "cuisine-chaat-bazaar",
  },
  {
    id: "jain-satvik",
    number: "09",
    title: "Jain & Satvik",
    description:
      "Thoughtfully prepared options for Jain and Satvik preferences, with menus planned around the dietary requirements of each occasion.",
    imageKey: "cuisine-jain-satvik",
  },
  {
    id: "desserts",
    number: "10",
    title: "Desserts",
    description:
      "Traditional mithai, contemporary desserts and small indulgences. A final course that deserves its own moment.",
    imageKey: "cuisine-desserts",
  },
];

export const onePlateCopy = {
  eyebrow: "BEHIND EVERY PLATE",
  headline: "One plate. Many hands.",
  paragraphs: [
    "A dish arrives as one finished thing. It never begins that way.",
    "Before the plate reaches the table, ingredients are prepared, flavours are balanced, different elements are cooked, and the final details are brought together.",
    "It is a chain of people, decisions and practiced movements, all meeting in one place.",
  ],
  closingLine:
    "The finished plate is the work of many hands. The pleasure of it is shared by everyone at the table.",
} as const;

export const platingStages: readonly PlatingStage[] = [
  {
    index: 0,
    number: "01",
    title: "Mise en place",
    summary:
      "The work starts before the cooking. Ingredients are selected, washed, cut, measured and made ready.",
    imageKey: "plate-beginning",
  },
  {
    index: 1,
    number: "02",
    title: "The first layer",
    summary: "The plate begins to take shape as its base and first elements are placed.",
    imageKey: "plate-preparation",
  },
  {
    index: 2,
    number: "03",
    title: "Building flavour",
    summary: "Each component brings a different texture, temperature and flavour to the dish.",
    imageKey: "plate-building",
  },
  {
    index: 3,
    number: "04",
    title: "The finishing touch",
    summary: "A little adjustment, a final seasoning, the detail that completes the composition.",
    imageKey: "plate-finishing",
  },
  {
    index: 4,
    number: "05",
    title: "Ready for the table",
    summary: "What began with many separate preparations arrives as one finished plate.",
    imageKey: "plate-complete",
  },
];

export const menuClosingCopy = {
  eyebrow: "YOUR OCCASION, YOUR MENU",
  headline: "Let's make room at the table.",
  supporting:
    "Tell us what you're bringing people together for. We'll help shape a menu around the occasion, the people and the experience you have in mind.",
  primaryCta: {
    label: "PLAN YOUR EVENT",
    to: "/contact" as const,
  },
  secondaryCta: {
    label: "Explore the Diamond experience",
    to: "/diamond-experience" as const,
  },
} as const;

export interface PlatingStageState {
  /** Normalized scroll progress clamped to [0, 1]. */
  clampedProgress: number;
  /** Currently active stage index in [0, stageCount - 1]. */
  activeIndex: number;
  /** Opacity weights (0..1) for each photographic stage layer. */
  layerOpacities: number[];
  /** Vertical reveal progress (0..1) for restrained mask transition per layer. */
  layerMasks: number[];
  /** 0..1 visibility of the closing reflection line. */
  closingOpacity: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/**
 * Maps normalized vertical scroll progress [0..1] to the 5-stage plating sequence.
 * Guarantees monotonic progression, restrained crossfade + mask reveals without
 * random object transforms or blank frames, and a clean hold on Stage 05.
 */
export function getPlatingStageState(
  rawProgress: number,
  stageCount: number = platingStages.length,
): PlatingStageState {
  const p = clamp01(Number.isFinite(rawProgress) ? rawProgress : 0);
  const lastIndex = Math.max(0, stageCount - 1);

  // Reserve the final 14% of scroll travel for a natural hold on the completed plate.
  const sequenceEnd = 0.86;
  const normalized = clamp01(p / sequenceEnd);
  const activeIndex = lastIndex > 0 ? Math.min(lastIndex, Math.round(normalized * lastIndex)) : 0;

  const layerOpacities: number[] = [];
  const layerMasks: number[] = [];

  for (let i = 0; i < stageCount; i++) {
    if (i === 0) {
      // Base plate layer remains anchored underneath so there is never an empty frame.
      layerOpacities.push(1);
      layerMasks.push(1);
    } else {
      const enterStart = (i - 0.52) / lastIndex;
      const enterEnd = (i - 0.04) / lastIndex;
      const weight = smoothstep(enterStart, enterEnd, normalized);
      layerOpacities.push(Number(weight.toFixed(4)));
      layerMasks.push(Number(weight.toFixed(4)));
    }
  }

  const closingOpacity = Number(smoothstep(0.76, 0.92, p).toFixed(4));

  return {
    clampedProgress: p,
    activeIndex,
    layerOpacities,
    layerMasks,
    closingOpacity,
  };
}

/** Returns the target normalized progress [0..1] for jumping to a specific plating stage. */
export function getProgressForStage(
  stageIndex: number,
  stageCount: number = platingStages.length,
): number {
  const lastIndex = Math.max(1, stageCount - 1);
  const safeIndex = Math.min(lastIndex, Math.max(0, stageIndex));
  if (safeIndex === lastIndex) return 0.94;
  return Number(((safeIndex / lastIndex) * 0.86).toFixed(4));
}

/** Returns adjacent theme IDs (wrapping circularly) for keyboard & drawer navigation. */
export function getAdjacentThemeIds(
  currentId: string,
  items: readonly ThematicMenu[] = thematicMenuItems,
): { prevId: string; nextId: string } | null {
  const idx = items.findIndex((item) => item.id === currentId);
  if (idx < 0 || items.length === 0) return null;
  const prev = items[(idx - 1 + items.length) % items.length]!;
  const next = items[(idx + 1) % items.length]!;
  return { prevId: prev.id, nextId: next.id };
}
