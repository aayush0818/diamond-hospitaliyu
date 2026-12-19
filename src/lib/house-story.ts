/** Approved House story, Legacy timeline, Four Ds, and Community & CSR data. */

import { DRIVE_PHOTOS } from "./drive-highlights";

export const houseAbout = [
  "In 1981, Rajesh Shah began preparing food for ten people out of a modest kitchen in Matunga. Neighbourhood families noticed the care in the cooking, returned for their next gathering, and introduced Diamond to theirs.",
  "Four decades on, the kitchens are larger, the menus span regional Indian and global traditions, and the venues stretch across Mumbai and Thane. What has not changed is how decisions are made: directly by the family whose name stands on the work.",
] as const;

export const beginning = {
  date: "1981",
  title: "Ten people in Matunga.",
  body: "Rajesh Shah opened a small kitchen in Matunga, cooking for ten guests at a time. Word travelled from one household to the next through the consistency of the food alone.",
};

export const matunga = {
  title: "A name takes shape in Matunga.",
  body: "Through steady household orders and neighbourhood trust, Diamond earned its standing as a dependable Matunga caterer.",
};

export const expansion = [
  {
    date: "1992",
    title: "A foothold in Mulund.",
    venue: "Mahakavi Kalidas Natyamandir",
    body: "Associating with Mahakavi Kalidas Natyamandir brought Diamond beyond Matunga for the first time, opening its work to Mulund's families and civic gatherings.",
  },
  {
    date: "2009",
    title: "A banquet house of our own.",
    venue: "Jupiter Banquet",
    body: "Opening Jupiter Banquet gave Diamond its own dedicated venue—bringing kitchen discipline, room design, and guest flow under one roof.",
  },
  {
    date: "From 2010",
    title: "Stepping into five-star settings.",
    venue: null,
    body: "From 2010 onwards, Diamond began executing events inside Mumbai's five-star hotels, adapting its kitchens to larger rooms and stricter protocols.",
  },
  {
    date: "2012",
    title: "Deepening roots in Mulund.",
    venue: "Asian Banquet",
    body: "Partnering with Asian Banquet expanded Diamond's footprint in Mulund, bringing its service into another established ballroom setting.",
  },
  {
    date: "2015",
    title: "Expanding into Thane.",
    venue: "Thane Club",
    body: "The association with Thane Club extended Diamond's regular work across Thane's banquet and social calendar.",
  },
  {
    date: "2016",
    title: "Open-air scale at Samarambh.",
    venue: "Samarambh Lawn and Banquets",
    body: "Partnering with Samarambh Lawn and Banquets added expansive twilight lawns and banquets to the spaces Diamond serves.",
  },
] as const;

export const familyNames = ["Rajesh Shah", "Viral Shah", "Jimit Shah"] as const;
export const familyStory =
  "Diamond remains directly led by the family that founded it—from Rajesh Shah's first kitchen in Matunga to Viral Shah and Jimit Shah guiding the kitchens, venues, and teams today.";

export interface LegacyEpoch {
  index: string;
  numeral: "I" | "II" | "III" | "IV";
  era: string;
  tabLabel: string;
  chapter: string;
  title: string;
  subtitle: string;
  summary: string;
  paragraphs: readonly string[];
  image: {
    src: string;
    alt: string;
    objectPosition: string;
    caption: string;
  };
}

export type LegacyTier = "major" | "narrative" | "venue";

export interface LegacyMilestone {
  index: string;
  date: string;
  chapter: string;
  title: string;
  paragraphs: readonly string[];
  venueLabel?: string;
  tier: LegacyTier;
  emphasis: boolean;
  narrative: boolean;
  image?: {
    src: string;
    alt: string;
    objectPosition: string;
    caption?: string;
  };
  archivalNote?: {
    label: string;
    detail: string;
  };
  bridgeNote?: string;
}

export const legacyIntro = {
  eyebrow: "The House Chronicle · 1981 to Today",
  headlineLines: ["Four decades, four", "defining chapters."],
  paragraphs: [
    "From a ten-guest family hearth in Matunga to Mumbai's landmark ballrooms and destination palaces, four epochs trace how Diamond Hospitality grew without parting from its 1981 discipline.",
  ],
} as const;

/**
 * Curated 4-Epoch Monograph replacing the 11-row timeline.
 * All imagery is drawn strictly from warm, verified hospitality & culinary craft assets.
 */
export const houseEpochs: readonly LegacyEpoch[] = [
  {
    index: "01",
    numeral: "I",
    era: "1981",
    tabLabel: "1981 · Hearth",
    chapter: "The Matunga Kitchen",
    title: "Ten guests, one non-negotiable table.",
    subtitle: "Matunga · Est. 1981",
    summary: "Cooking for ten guests in Matunga; reputation built on word-of-mouth purity.",
    paragraphs: [
      "Rajesh Shah began in a small Matunga kitchen cooking pure vegetarian meals for ten people at a time. Trust travelled from one family household to the next through the consistency of the cooking alone.",
    ],
    image: {
      src: DRIVE_PHOTOS.earthenHandiStoneHearth,
      alt: "Hammered copper and earthen handis set over a warm stone kitchen hearth under tropical palms",
      objectPosition: "50% 48%",
      caption: "Matunga · Earthen hearths & slow-simmered vegetarian craft",
    },
  },
  {
    index: "02",
    numeral: "II",
    era: "1992–2000s",
    tabLabel: "1990s–2000s · Civic Scale",
    chapter: "The Civic Scale",
    title: "Outgrowing home kitchens across Mumbai.",
    subtitle: "Mahakavi Kalidas · Mulund & Beyond",
    summary: "Stepping beyond Matunga to anchor landmark family and civic celebrations.",
    paragraphs: [
      "Partnering with Mahakavi Kalidas Natyamandir in 1992 carried Diamond across Mumbai and Mulund. Repertoires widened across Indian regional cuisines while bespoke menus shaped around the host became the house standard.",
    ],
    image: {
      src: DRIVE_PHOTOS.copperChafersLanternGlow,
      alt: "Gleaming hammered copper chafers illuminated beside warm pierced brass lanterns",
      objectPosition: "50% 50%",
      caption: "Mumbai & Mulund · Copper vessel service & bespoke spreads",
    },
  },
  {
    index: "03",
    numeral: "III",
    era: "2010s",
    tabLabel: "2010s · Ballrooms",
    chapter: "Five-Star Ballrooms & Palaces",
    title: "Vegetarian banqueting at luxury hotel standards.",
    subtitle: "Jupiter Banquet · Mumbai Hotels · Thane",
    summary: "Bringing house kitchens into five-star ballrooms and twilight marquee lawns.",
    paragraphs: [
      "Opening Jupiter Banquet in 2009 and stepping into Mumbai's five-star hotels from 2010 elevated vegetarian hospitality into grand chandelier ballrooms, destination lawns, and multi-day palace weddings.",
    ],
    image: {
      src: DRIVE_PHOTOS.glasshouseFloralBuffet,
      alt: "Marble-and-botanical glasshouse pavilion buffet crowned with cascading white florals",
      objectPosition: "50% 46%",
      caption: "Five-Star Settings · Grand glasshouse & ballroom dining",
    },
  },
  {
    index: "04",
    numeral: "IV",
    era: "Today",
    tabLabel: "Today · Second Gen",
    chapter: "The Second Generation",
    title: "Modern scale, guided by 1981 discipline.",
    subtitle: "Rajesh, Viral & Jimit Shah",
    summary: "Led by Viral & Jimit Shah across multi-thousand-guest weddings and royal occasions.",
    paragraphs: [
      "Founded by Rajesh Shah and led today alongside Viral Shah and Jimit Shah, Diamond unites dedicated brass-clad service brigades, global culinary kitchens, and personal family oversight at every table.",
    ],
    image: {
      src: DRIVE_PHOTOS.royalGreekKeyTurbanedBuffet,
      alt: "Illuminated golden jali-arch catering buffet tended by turbaned Diamond Hospitality stewards with gleaming brass urns",
      objectPosition: "50% 44%",
      caption: "The Reign · Ceremonial service across generations",
    },
  },
];

/** Preserved compact compatibility milestones synced cleanly to verified hospitality plates. */
export const houseTimeline: readonly LegacyMilestone[] = houseEpochs.map((epoch, idx) => ({
  index: epoch.index,
  date: epoch.era,
  chapter: epoch.chapter,
  title: epoch.title,
  paragraphs: epoch.paragraphs,
  venueLabel: epoch.subtitle,
  tier: idx === 0 || idx === 3 ? "major" : "venue",
  emphasis: idx === 0 || idx === 3,
  narrative: false,
  image: {
    src: epoch.image.src,
    alt: epoch.image.alt,
    objectPosition: epoch.image.objectPosition,
    caption: epoch.image.caption,
  },
}));

export interface FounderProfile {
  name: string;
  designation: string;
  eraBadge: string;
  romanIndex: string;
  portrait: string | null;
  biography: string | null;
  linkedin: string | null;
}

export const founderProfiles: readonly FounderProfile[] = [
  {
    name: "Rajesh Shah",
    designation: "Founding Custodian · Est. 1981",
    eraBadge: "Est. 1981",
    romanIndex: "I",
    portrait: null,
    biography:
      "Built Diamond from a 10-guest Matunga kitchen on one non-negotiable rule: the consistency of the food above all else.",
    linkedin: null,
  },
  {
    name: "Viral Shah",
    designation: "Bespoke Gatherings & Operations",
    eraBadge: "2000s — Present",
    romanIndex: "II",
    portrait: null,
    biography:
      "Leading the scale and precision required to execute multi-thousand-guest celebrations and five-star hospitality.",
    linkedin: null,
  },
  {
    name: "Jimit Shah",
    designation: "Culinary Innovation & Repertoire",
    eraBadge: "Contemporary",
    romanIndex: "III",
    portrait: null,
    biography:
      "Guiding contemporary menu architecture, regional curation, and modern vegetarian gastronomy.",
    linkedin: null,
  },
];

export interface FourDIdea {
  index: string;
  name: "Dish" | "Detail" | "Diversity" | "Devotion";
  sub: string;
  body: string;
  direction: "top" | "right" | "bottom" | "left";
}

export const fourDsIntro = {
  eyebrow: "The Four Ds",
  headlineLines: ["Four principles", "inside the mark."],
  introTitle: "One complete mark.",
  introBody:
    "Four interlocking Ds form the centre of the Diamond emblem. Scroll to watch Dish, Detail, Diversity, and Devotion each step forward in turn.",
  resolutionTitle: "Four principles. One mark.",
  resolutionBody:
    "Dish, Detail, Diversity, and Devotion return to the centre together—the shared standard behind every kitchen, venue, and service.",
} as const;

export const fourDIdeas: readonly FourDIdea[] = [
  {
    index: "01",
    name: "Dish",
    sub: "Everything begins on the plate.",
    body: "Whether a regional classic, an heirloom family recipe, or a contemporary global course, the cooking itself carries the entire occasion.",
    direction: "top",
  },
  {
    index: "02",
    name: "Detail",
    sub: "Precision guests feel before they notice.",
    body: "Seasoning, serving temperature, counter placement, and the cadence of service are calibrated quietly so hosts never have to watch the room.",
    direction: "right",
  },
  {
    index: "03",
    name: "Diversity",
    sub: "Many traditions, each kept true.",
    body: "Multi-generational gatherings bring varied regional palates and dietary customs together. Every cuisine is cooked with its own authentic technique rather than blended into compromise.",
    direction: "bottom",
  },
  {
    index: "04",
    name: "Devotion",
    sub: "The discipline behind a family name.",
    body: "Four decades of showing up personally—standing behind every preparation, every team member, and every promise made to a host.",
    direction: "left",
  },
];

/** Clockwise, starting at the top D; never infer targets from arbitrary path centres. */
export const centralDPaths = { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 } as const;

export type FourDPhase = "intro" | 0 | 1 | 2 | 3 | "resolved";

const FOUR_D_WINDOWS: readonly [number, number][] = [
  [0.1, 0.29], // 0: Dish
  [0.29, 0.48], // 1: Detail
  [0.48, 0.67], // 2: Diversity
  [0.67, 0.86], // 3: Devotion
];

export const FOUR_D_PHASE_MIDPOINTS: Record<FourDPhase, number> = {
  intro: 0.03,
  0: 0.195,
  1: 0.385,
  2: 0.575,
  3: 0.765,
  resolved: 0.95,
};

function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/**
 * Maps 0..1 scroll progress through the full 6-phase emblem choreography:
 * composed start ("intro") -> 0 (Dish) -> 1 (Detail) -> 2 (Diversity) -> 3 (Devotion) -> composed end ("resolved").
 */
export function fourDPhase(progress: number): FourDPhase {
  const p = Math.min(1, Math.max(0, progress));
  if (p < 0.1) return "intro";
  if (p < 0.29) return 0;
  if (p < 0.48) return 1;
  if (p < 0.67) return 2;
  if (p < 0.86) return 3;
  return "resolved";
}

/**
 * Returns continuous smoothstep emergence weights [w0, w1, w2, w3] in [0, 1] for each central D.
 * At p = 0 (composed start) and p = 1 (composed end), all four weights equal 0 so the emblem
 * rests whole. Inside each D's scroll window, that D rises smoothly to 1.0, holds on a calm
 * plateau for reading, and settles back to 0 before the next D emerges.
 */
export function fourDContinuousWeights(progress: number): [number, number, number, number] {
  const p = Math.min(1, Math.max(0, progress));
  const ramp = 0.042;
  const weights = FOUR_D_WINDOWS.map(([start, end]) => {
    if (p <= start || p >= end) return 0;
    if (p < start + ramp) return smoothstep((p - start) / ramp);
    if (p > end - ramp) return 1 - smoothstep((p - (end - ramp)) / ramp);
    return 1;
  });
  return [weights[0] ?? 0, weights[1] ?? 0, weights[2] ?? 0, weights[3] ?? 0];
}

/** Backward-compatible 0..4 stage mapper (maps composed start to 0, resolved end to 4). */
export function fourDStage(progress: number): 0 | 1 | 2 | 3 | 4 {
  const phase = fourDPhase(progress);
  if (phase === "intro") return 0;
  if (phase === "resolved") return 4;
  return phase;
}

/** Scroll mapping strictly to 0..3 for the four individual D concepts. */
export function fourDActive(progress: number): number {
  return Math.min(3, Math.max(0, Math.floor((progress - 0.04) / 0.23)));
}

export function centralDDepth(index: number, active: number): number {
  return index === active ? 0.16 : 0;
}

/** Exact translation vectors moving each central D origin cleanly to the medallion centre (447.7, 534.8). */
export const EMBLEM_CENTER = [447.7, 534.8] as const;

const D_VECTORS: readonly [number, number][] = [
  [0.5, 71.6], // 0: Top D (447.2, 463.2) glides to exact centre (447.7, 534.8)
  [-72.3, 0], // 1: Right D (520.0, 534.8) glides to exact centre
  [0, -73.2], // 2: Bottom D (447.7, 608.0) glides to exact centre
  [73.7, 0], // 3: Left D (374.0, 534.8) glides to exact centre
];

export const FOUR_D_SPOTLIGHT_SCALE = 2.35;

/** Continuous visual transform for a single central D given its emergence weight w in [0, 1]. */
export function centralDInterpolatedTransform(
  index: number,
  weight: number,
  maxWeight: number,
): { scale: number; tx: number; ty: number; opacity: number; highlight: number } {
  const w = Math.min(1, Math.max(0, weight));
  const m = Math.min(1, Math.max(0, maxWeight));
  const [vx, vy] = D_VECTORS[index] ?? [0, 0];
  const scale = 1 + (FOUR_D_SPOTLIGHT_SCALE - 1) * w;
  const tx = vx * w || 0;
  const ty = vy * w || 0;
  // Composed state (m = 0): all 4 Ds sit crisp at 1.0.
  // Spotlight state (m -> 1): active D expands to 2.35x at centre; inactive Ds recede to 12% watermark.
  const subduedOpacity = 1 - 0.88 * m;
  const opacity = subduedOpacity + (1 - subduedOpacity) * w;
  return { scale, tx, ty, opacity, highlight: w };
}

/** Discrete transform helper for stage-based consumers & unit tests. */
export function centralDTransform(
  index: number,
  stage: number,
): { scale: number; tx: number; ty: number; highlighted: boolean; resolved: boolean } {
  if (stage === 4) {
    return { scale: 1, tx: 0, ty: 0, highlighted: true, resolved: true };
  }
  const active = index === stage;
  if (!active) {
    return { scale: 1, tx: 0, ty: 0, highlighted: false, resolved: false };
  }
  const [tx, ty] = D_VECTORS[index] ?? [0, 0];
  return { scale: FOUR_D_SPOTLIGHT_SCALE, tx, ty, highlighted: true, resolved: false };
}

export type CommunityGroup = "relief" | "gathering";

export interface CommunityMoment {
  index: string;
  group: CommunityGroup;
  date: string;
  dateSecondary?: string;
  category: string;
  title: string;
  headline: string;
  mobileYear: string;
  mobileCopy: string;
  paragraphs: readonly string[];
  figure?: string;
  confirmationNote?: string;
  callout?: string;
  featured?: boolean;
}

export interface CommunityOrganisation {
  index: string;
  name: string;
  location: string | null;
}

export const communityIntro = {
  eyebrow: "Community & CSR",
  headlineLines: ["Where the kitchens", "serve beyond celebrations."],
  paragraphs: [
    "Alongside private celebrations, Diamond has stood with communities across Mumbai, Thane, and Gujarat—stepping into moments of public relief as well as large civic and religious gatherings.",
  ],
} as const;

export const communityReliefGroup = {
  eyebrow: "01 · Public Service & Relief",
  headline: "Showing up when the city needed meals.",
  summary:
    "Relief support and public-service meal operations carried out in moments of disaster response and civic duty.",
} as const;

export const communityGatheringsGroup = {
  eyebrow: "02 · Community & Religious Gatherings",
  headline: "Large-scale dining for faith and samaj milestones.",
  summary:
    "High-volume community catering engagements delivered for major religious observances and centenary celebrations.",
  image: {
    src: DRIVE_PHOTOS.tablescapeMarqueeGrand,
    alt: "Sweeping sunlit curved white wooden buffet stretching across manicured outdoor grounds for large-scale community hospitality by Diamond Hospitality",
    caption: "Large-scale dining coordination by Diamond Hospitality",
  },
} as const;

export const communityMomentsIntro = {
  eyebrow: "Public Service & Community",
  headline: "A record of showing up.",
  copy: "Two distinct areas of work—public relief and civic support on one hand, and large-scale religious and community catering on the other.",
} as const;

export const communityMoments: readonly CommunityMoment[] = [
  {
    index: "01",
    group: "relief",
    date: "26 January",
    dateSecondary: "2001",
    category: "Disaster Relief · Kutch",
    title: "Kutch Earthquake Relief",
    headline: "Meals prepared for families affected by the Kutch earthquake.",
    mobileYear: "2001 · Kutch Relief",
    mobileCopy: "Emergency kitchen mobilized within 24 hours for displaced families.",
    paragraphs: [
      "Following the Kutch earthquake on 26 January 2001, Diamond prepared and served meals for people displaced by the disaster—turning its kitchens to practical relief when ordinary celebrations paused.",
    ],
    featured: true,
  },
  {
    index: "02",
    group: "relief",
    date: "2024",
    category: "Public Service · Mumbai Police",
    title: "Mumbai Police — Ganpati Visarjan",
    headline: "Meal boxes for officers on Ganpati Visarjan duty.",
    mobileYear: "2024–2025 · Mumbai Police",
    mobileCopy: "Pure vegetarian service for civic forces across Ganpati Visarjan duty.",
    paragraphs: [
      "During Mumbai's 2024 Ganpati Visarjan, Diamond prepared meal boxes for Mumbai Police personnel managing crowds, routes, and public safety through the immersion days.",
    ],
    figure: "25,000 meal boxes",
    confirmationNote: "Reported figure — subject to final confirmation",
    callout: "25,000 Meal Boxes",
  },
  {
    index: "03",
    group: "gathering",
    date: "2025",
    category: "Community Gathering · Varshitap Parna",
    title: "Varshitap Parna",
    headline: "Coordinated dining for a major Varshitap Parna observance.",
    mobileYear: "2025 · Varshitap Parna",
    mobileCopy: "Continuous pure vegetarian dining coordination for approx. 12,000 guests.",
    paragraphs: [
      "In 2025, Diamond catered a large Varshitap Parna gathering, coordinating continuous preparation and disciplined dining service for approximately 12,000 guests.",
    ],
    figure: "Approx. 12,000 guests",
    callout: "12,000 Guests",
  },
  {
    index: "04",
    group: "gathering",
    date: "100 Years",
    category: "Temple Centenary · Bal Rajeshwar Mandir",
    title: "Bal Rajeshwar Mandir Centenary",
    headline: "Community catering for a century of Bal Rajeshwar Mandir.",
    mobileYear: "100 Years · Bal Rajeshwar",
    mobileCopy: "Large-scale vegetarian hospitality across the centenary celebration.",
    paragraphs: [
      "For the centenary marking 100 years of Bal Rajeshwar Mandir, Diamond delivered large-scale catering across the temple's milestone community celebrations.",
    ],
    figure: "Approx. 45,000 attendance",
    confirmationNote: "Reported figure — requires confirmation before publication",
    callout: "100 Years of Bal Rajeshwar Mandir",
  },
];

export const communityOrganisationsIntro = {
  eyebrow: "Community Organisations",
  headline: "Associations served across Mumbai and Thane.",
  copy: "Samaj bodies, civic clubs, and local associations whose gatherings Diamond has catered over the years.",
} as const;

export const communityOrganisations: readonly CommunityOrganisation[] = [
  { index: "01", name: "Gogari Samaj", location: "Mumbai / Mulund" },
  { index: "02", name: "Lohana Samaj", location: "Mulund" },
  { index: "03", name: "Wagad Samaj", location: "Thane" },
  { index: "04", name: "Lions Club", location: "Mulund" },
  { index: "05", name: "Sorath Visa Shrimali Jain Samaj", location: null },
  { index: "06", name: "Jain Social Group", location: "Matunga" },
  { index: "07", name: "Ekta Group", location: "Mulund" },
  { index: "08", name: "Jain Social Group", location: "Mulund" },
  { index: "09", name: "Shreyaskar Ghoghari Parivar", location: "Mulund" },
];
