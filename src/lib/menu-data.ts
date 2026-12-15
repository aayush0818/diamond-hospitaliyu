/**
 * Structured editorial data and helpers for the /menu page.
 * Kept free of DOM/WebGL imports so it runs cleanly in SSR and node:test.
 */

export type MenuEventImageKey =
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
  | "theme-cherry-blossom";

export type MenuFoodImageKey =
  | "note-temples"
  | "note-global-street"
  | "note-indian-street"
  | "note-gujarat"
  | "note-seoul"
  | "note-cherry-blossom"
  | "cuisine-indian-classics"
  | "cuisine-european"
  | "cuisine-oriental"
  | "cuisine-american"
  | "cuisine-mediterranean"
  | "cuisine-molecular"
  | "cuisine-modern-indian"
  | "cuisine-chaat-bazaar"
  | "cuisine-jain-satvik"
  | "cuisine-desserts";

export type MenuImageKey = MenuEventImageKey | MenuFoodImageKey;

export interface EditorialThemePlate {
  /** Subtle deep architectural background hex for bespoke typographic plate. */
  surface: string;
  /** Subtle hairline accent hex. */
  accent: string;
  /** Light editorial ink color on the plate. */
  ink: string;
  /** Short architectural motif line describing the room & setting. */
  settingTag: string;
  /** Architectural geometric motif identifier for restrained hairline drawing. */
  motif: "sanctum" | "crossroads" | "bazaar" | "courtyard" | "lantern" | "blossom";
}

export interface ThematicMenu {
  id: string;
  number: string;
  title: string;
  descriptor: string;
  description: string;
  /** Primary bespoke illustration or official event-environment artwork key. */
  eventImageKey: MenuEventImageKey | null;
  /** Optional official dish photograph used as culinary context. */
  culinaryNoteImageKey?: MenuFoodImageKey;
  /** Deliberate typographic plate styling used when official event photography is not yet supplied. */
  editorialPlate?: EditorialThemePlate;
  tableNotes: string[];
  atmosphere: string;
  idealFor: string;
}

export interface CuisineCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  imageKey: MenuFoodImageKey;
}

export const menuHeroCopy = {
  eyebrow: "DIAMOND / THE MENU",
  headline: "Food shaped around the occasion.",
  supporting:
    "From heirloom Indian kitchens and pure Satvik traditions to contemporary global plates and live stations, every menu is composed for the guests you are welcoming and the mood of the celebration.",
} as const;

export const thematicSectionCopy = {
  eyebrow: "01 / THEMATIC EXPERIENCES",
  headline: "Menus that transform the room.",
  supporting:
    "When food and setting belong to the same story, hospitality becomes theatre. Explore eleven thematic worlds where regional craft, bespoke serveware, and live cooking set the tone.",
  exploreLabel: "VIEW THEME NOTES",
} as const;

export const thematicMenuItems: readonly ThematicMenu[] = [
  {
    id: "temples-of-india",
    number: "01",
    title: "Temples of India",
    descriptor: "DEVOTION, SIMPLICITY & SACRED HOSPITALITY",
    description:
      "A considered Satvik experience inspired by India's temple kitchens, traditional hospitality and food rooted in devotion and simplicity.",
    eventImageKey: "theme-temples",
    culinaryNoteImageKey: "note-temples",
    editorialPlate: {
      surface: "#221E19",
      accent: "#C1984C",
      ink: "#F4F0E8",
      settingTag: "HAND-HAMMERED BRASS · FRESH JASMINE · SATVIK SANCTUM",
      motif: "sanctum",
    },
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
      "Inspired by the formality and atmosphere of the Victorian era, bringing period character, silver service and refined afternoon-to-evening elegance together.",
    eventImageKey: "theme-victorian",
    tableNotes: [
      "Tiered porcelain stands, cut crystal and antique silver service accents",
      "Coursed European and heritage Anglo-Indian vegetarian plates",
      "Formal service cadence from savoury tarts and finger sandwiches to plated desserts",
    ],
    atmosphere:
      "Candlelit linen, floral china and the quiet theatre of a stately European gathering.",
    idealFor: "Formal receptions, high teas, anniversary dinners and private galas",
  },
  {
    id: "global-street-fusion",
    number: "03",
    title: "Global Street Fusion",
    descriptor: "STREET CULTURES WITHOUT BORDERS",
    description:
      "Street food cultures from different parts of the world reimagined in one lively, high-energy dining experience.",
    eventImageKey: "theme-global-street",
    culinaryNoteImageKey: "note-global-street",
    editorialPlate: {
      surface: "#1E221F",
      accent: "#C68B59",
      ink: "#F4F0E8",
      settingTag: "OPEN FLAME COUNTERS · TIMBER STALLS · NIGHT MARKET ENERGY",
      motif: "crossroads",
    },
    tableNotes: [
      "Live high-flame woks, bamboo steamers, tacos and handheld tasting formats",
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
    descriptor: "THE STREETS COME ALIVE",
    description:
      "The colour, sound, warmth and unmistakable energy of India's street-food bazaars brought into a celebratory setting.",
    eventImageKey: "theme-indian-street",
    culinaryNoteImageKey: "note-indian-street",
    editorialPlate: {
      surface: "#2C1D1B",
      accent: "#D4A359",
      ink: "#F4F0E8",
      settingTag: "FESTIVE CANOPIES · LIVE CHAAT COUNTERS · BAZAAR WARMTH",
      motif: "bazaar",
    },
    tableNotes: [
      "Hand-assembled pani puri, crispy chaat, pav bhaji and crisp jalebi stations",
      "Earthenware kulhads, brass platters and freshly ground spice blends",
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
      "A richly atmospheric theme inspired by the flavours, spices and dining traditions along historic trade routes.",
    eventImageKey: "theme-silk-route",
    tableNotes: [
      "Saffron-scented rice dishes, pomegranate glazes and steamed dumplings",
      "Char-grilled skewers, warm tandoor flatbreads and spiced nut accompaniments",
      "Copper teapots, carved woodwork and woven ikat textiles",
    ],
    atmosphere:
      "Warm lantern glow, woven textiles and culinary storytelling across historic borders.",
    idealFor: "Evening receptions, destination dinners and intimate gourmet gatherings",
  },
  {
    id: "havelis-of-rajasthan",
    number: "06",
    title: "Havelis of Rajasthan",
    descriptor: "HERITAGE COURTYARDS & DESERT HOSPITALITY",
    description:
      "Rooted in the architecture, hospitality and regional warmth of Rajasthan's heritage havelis.",
    eventImageKey: "theme-havelis",
    tableNotes: [
      "Dal baati churma, ker sangri, gatte ki sabzi and warm bajra breads",
      "Hammered brass thalis, earthenware diyas and bandhani-draped settings",
      "Generous hospitality paced around conversation and traditional ghewar",
    ],
    atmosphere: "Golden courtyard light, carved heritage detail and warm desert-spice generosity.",
    idealFor: "Destination weddings, heritage venues, welcome lunches and family feasts",
  },
  {
    id: "royal-india",
    number: "07",
    title: "Royal India",
    descriptor: "THE GRANDEUR OF INDIA'S ROYAL KITCHENS",
    description:
      "A theme shaped by India's royal courts, ceremonial dining and the quiet grandeur of formal hospitality.",
    eventImageKey: "theme-royal-india",
    tableNotes: [
      "Slow-simmered shahi gravies, saffron pulaos and delicate tandoor breads",
      "Regal brass and silver-toned serviceware across grand banquet counters",
      "Ceremonial desserts finished with silver leaf, pistachio and rose",
    ],
    atmosphere: "Chandelier-lit pavilions, gold drapery and composed, gracious service.",
    idealFor: "Grand wedding banquets, milestone receptions and formal celebratory dinners",
  },
  {
    id: "around-the-world",
    number: "08",
    title: "Around the World",
    descriptor: "MANY DESTINATIONS. ONE CELEBRATION.",
    description:
      "A multi-cuisine event experience that brings international flavours, stations and dining styles into one cohesive occasion.",
    eventImageKey: "theme-around-world",
    tableNotes: [
      "Curated tasting stations spanning European, Mediterranean, Asian and American plates",
      "Bite-sized passed hors d'oeuvres alongside abundant grazing counters",
      "Balanced menu pacing so every guest finds both comfort and surprise",
    ],
    atmosphere:
      "Cosmopolitan open-air pavilions with seamless movement from one kitchen to the next.",
    idealFor: "Multi-generational receptions, corporate galas and international guest lists",
  },
  {
    id: "gujarat-ni-rasoi",
    number: "09",
    title: "Gujarat ni Rasoi",
    descriptor: "THE WARMTH OF A GUJARATI KITCHEN",
    description:
      "A celebration of Gujarati hospitality, regional cooking and the unmistakable warmth of traditional home-style abundance.",
    eventImageKey: "theme-gujarat",
    culinaryNoteImageKey: "note-gujarat",
    editorialPlate: {
      surface: "#29221A",
      accent: "#C99A49",
      ink: "#F4F0E8",
      settingTag: "WARM COURTYARD TABLES · FARSAN & THALI · GENEROUS HOSPITALITY",
      motif: "courtyard",
    },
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
    descriptor: "CONTEMPORARY KOREAN KITCHENS",
    description:
      "A contemporary theme inspired by Korean dining culture, bold flavours and the vibrant energy of Seoul's food scene.",
    eventImageKey: "theme-seoul",
    culinaryNoteImageKey: "note-seoul",
    editorialPlate: {
      surface: "#1C2022",
      accent: "#C9785C",
      ink: "#F4F0E8",
      settingTag: "DARK SLATE COUNTERS · WARM LANTERN LIGHT · CONTEMPORARY SEOUL",
      motif: "lantern",
    },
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
      "An understated spring-inspired experience shaped by Japanese aesthetics, delicate detail and calm visual elegance.",
    eventImageKey: "theme-cherry-blossom",
    culinaryNoteImageKey: "note-cherry-blossom",
    editorialPlate: {
      surface: "#272323",
      accent: "#D9B3B0",
      ink: "#F4F0E8",
      settingTag: "PALE TIMBER · SPECKLED CERAMICS · SPRING RESTRAINT",
      motif: "blossom",
    },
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
  eyebrow: "02 / THE CUISINE COLLECTION",
  headline: "From the Kitchens",
  supporting:
    "Ten distinct culinary directions spanning regional Indian heritage, global kitchens, live street bazaars, and artisan desserts — each prepared across dedicated vegetarian, Jain, and Satvik kitchens.",
  closingLabel: "TEN DIRECTIONS. SHAPED AROUND YOUR OCCASION.",
  closingBody:
    "Every menu is tailored around your guest list, venue, and dietary traditions — with dedicated vegetarian, Jain, and Satvik kitchens running to the same standard.",
} as const;

export const cuisineCollectionItems: readonly CuisineCategory[] = [
  {
    id: "indian-classics",
    number: "01",
    title: "Indian Classics",
    description:
      "Timeless North and regional Indian preparations — slow-simmered gravies, fragrant dals and tandoor breads made for gatherings of every kind.",
    imageKey: "cuisine-indian-classics",
  },
  {
    id: "european",
    number: "02",
    title: "European",
    description:
      "From chilled Andalusian gazpacho and baked pastas to refined continental plates shaped by seasonal European kitchens.",
    imageKey: "cuisine-european",
  },
  {
    id: "oriental",
    number: "03",
    title: "Oriental",
    description:
      "Steamed dim sum baskets, crisp aromatics, wok-tossed noodles and layered Asian flavours balanced with clarity and restraint.",
    imageKey: "cuisine-oriental",
  },
  {
    id: "american",
    number: "04",
    title: "American",
    description:
      "Bold comfort-food favourites, golden-fried starters and hearty contemporary plates crafted for lively evening service.",
    imageKey: "cuisine-american",
  },
  {
    id: "mediterranean",
    number: "05",
    title: "Mediterranean",
    description:
      "Crisp herb falafel, warm flatbreads, bright olive oil, fresh herbs and generous mezze spreads built around shared abundance.",
    imageKey: "cuisine-mediterranean",
  },
  {
    id: "molecular-gastronomy",
    number: "06",
    title: "Molecular Gastronomy",
    description:
      "Playful technique, layered textures and unexpected plated vessels that give familiar ingredients a contemporary expression.",
    imageKey: "cuisine-molecular",
  },
  {
    id: "modern-indian",
    number: "07",
    title: "Modern Indian",
    description:
      "Recognisable regional Indian flavours reimagined with refined plating, bright contemporary finishes and thoughtful balance.",
    imageKey: "cuisine-modern-indian",
  },
  {
    id: "chaat-bazaar",
    number: "08",
    title: "Chaat Bazaar",
    description:
      "Sweet, tangy, crisp and spiced — classic dahi vada, freshly assembled street chaats and nostalgic live bazaar counters.",
    imageKey: "cuisine-chaat-bazaar",
  },
  {
    id: "jain-satvik",
    number: "09",
    title: "Jain & Satvik",
    description:
      "Pure vegetarian dishes prepared with strict care for Jain and Satvik culinary traditions, without compromising depth of flavour.",
    imageKey: "cuisine-jain-satvik",
  },
  {
    id: "desserts-and-more",
    number: "10",
    title: "Desserts and more",
    description:
      "Warm cardamom-scented payasam, handcrafted mithai, classic patisserie and indulgent finales that linger well past the last course.",
    imageKey: "cuisine-desserts",
  },
];

export const onePlateCopy = {
  eyebrow: "03 / BEHIND EVERY PLATE",
  headline: "One plate. Many hands.",
  supporting:
    "Long before a dish reaches a guest, it moves through preparation, fire, seasoning, and finishing — each step guided by specialists working in quiet coordination.",
  closingLine: "Every finished plate carries the discipline of the entire kitchen.",
} as const;

export const menuClosingCopy = {
  eyebrow: "YOUR OCCASION, YOUR MENU",
  headline: "Let us compose your menu.",
  supporting:
    "Tell us the occasion, the guests you are hosting, and the atmosphere you envision. Our culinary team will design a menu tailored from first course to final sweet.",
  primaryCta: {
    label: "PLAN YOUR EVENT",
    to: "/contact" as const,
  },
  secondaryCta: {
    label: "Explore the Diamond experience",
    to: "/diamond-experience" as const,
  },
} as const;

/** Returns adjacent theme IDs (wrapping circularly) for keyboard & stage navigation. */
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
