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
  eyebrow: "The Legacy / 1981 to Today",
  headlineLines: ["How the house", "grew across the city."],
  paragraphs: [
    "Each decade added a larger kitchen, a broader culinary repertoire, or a permanent address across Mumbai and Thane. Together, these eleven chapters trace how a neighbourhood kitchen grew into a multi-venue hospitality house.",
  ],
} as const;

/**
 * Exact 11-milestone chronology for The House Legacy section.
 * Narrative bridge years (1988, 1996, 2005) are preserved parts of the story.
 * Early archival milestones use restrained editorial typography rather than
 * anachronistic contemporary imagery; modern milestones (2009 to Today) carry
 * authentic, wide, high-resolution Diamond venue and event photographs.
 */
export const houseTimeline: readonly LegacyMilestone[] = [
  {
    index: "01",
    date: "1981",
    chapter: "The Beginning",
    title: "Ten people in Matunga.",
    paragraphs: [
      "Rajesh Shah opened a small kitchen in Matunga, cooking for ten guests at a time. Word travelled from one household to the next through the consistency of the food alone.",
    ],
    tier: "major",
    emphasis: true,
    narrative: false,
    archivalNote: {
      label: "Matunga · 1981",
      detail: "First family kitchen · Ten guests per sitting",
    },
  },
  {
    index: "02",
    date: "1988",
    chapter: "Growing Scale",
    title: "Outgrowing the first kitchen.",
    paragraphs: [
      "Neighbourhood requests grew larger and more frequent, pushing preparation beyond a single room and laying the groundwork for a full-scale catering house.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    bridgeNote: "From household orders to citywide celebrations",
  },
  {
    index: "03",
    date: "1992",
    chapter: "Mulund",
    title: "A foothold in Mulund.",
    paragraphs: [
      "Associating with Mahakavi Kalidas Natyamandir brought Diamond beyond Matunga for the first time, opening its work to Mulund's families and civic gatherings.",
    ],
    venueLabel: "Mahakavi Kalidas Natyamandir / Mulund",
    tier: "major",
    emphasis: true,
    narrative: false,
    archivalNote: {
      label: "Mulund · 1992",
      detail: "First landmark venue association beyond Matunga",
    },
  },
  {
    index: "04",
    date: "1996",
    chapter: "Culinary Range",
    title: "More kitchens, wider repertoires.",
    paragraphs: [
      "Menus began drawing from regional traditions across India alongside emerging international preferences, broadening what Diamond's cooks could deliver at scale.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    bridgeNote: "Regional craft meeting wider urban tastes",
  },
  {
    index: "05",
    date: "2005",
    chapter: "Culinary Identity",
    title: "Menus shaped around the host.",
    paragraphs: [
      "Rather than repeating fixed templates, the kitchen refined bespoke menus tailored to each community, season, and style of celebration.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    bridgeNote: "From fixed spreads to bespoke menu composition",
  },
  {
    index: "06",
    date: "2009",
    chapter: "Jupiter Banquet",
    title: "A banquet house of our own.",
    paragraphs: [
      "Opening Jupiter Banquet gave Diamond its own dedicated venue—bringing kitchen discipline, room design, and guest flow under one roof.",
    ],
    venueLabel: "Jupiter Banquet",
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: DRIVE_PHOTOS.royalGreenChefBrigade,
      alt: "Uniformed Diamond Hospitality culinary brigade in crisp white toques standing behind gleaming brass chafers on a royal-green banquet buffet",
      objectPosition: "50% 42%",
      caption: "Dedicated banquet-hall dining and uniformed kitchen service",
    },
  },
  {
    index: "07",
    date: "2010 onwards",
    chapter: "Five-Star Settings",
    title: "Stepping into five-star settings.",
    paragraphs: [
      "Diamond began executing events inside five-star hotels across Mumbai, adapting its kitchens and service teams to larger rooms and exacting hotel standards.",
    ],
    venueLabel: "Five-Star Hotel Events",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/five-star/sahara-star-atrium.webp",
      alt: "Hotel Sahara Star Mumbai glass-domed lagoon atrium prepared for a five-star celebration",
      objectPosition: "50% 48%",
      caption: "Hotel Sahara Star, Mumbai",
    },
  },
  {
    index: "08",
    date: "2012",
    chapter: "Asian Banquets",
    title: "Deepening roots in Mulund.",
    paragraphs: [
      "Partnering with Asian Banquet expanded Diamond's footprint in Mulund, bringing its kitchens and hosts into another established ballroom setting.",
    ],
    venueLabel: "Asian Banquet",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/asian-01.webp",
      alt: "Asian Banquets grand chandelier ballroom floor arranged for dining and stage celebrations",
      objectPosition: "50% 48%",
      caption: "Asian Banquets, Mulund",
    },
  },
  {
    index: "09",
    date: "2015",
    chapter: "Thane Club",
    title: "Expanding into Thane.",
    paragraphs: [
      "The association with Thane Club extended Diamond's regular work across Thane, pairing its food with one of the city's established social venues.",
    ],
    venueLabel: "Thane Club",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/adara-02.png",
      alt: "Adara Banquets at The Thane Club dressed for a wedding celebration",
      objectPosition: "50% 46%",
      caption: "Adara Banquets at The Thane Club",
    },
  },
  {
    index: "10",
    date: "2016",
    chapter: "Samarambh",
    title: "Open-air scale at Samarambh.",
    paragraphs: [
      "Partnering with Samarambh Lawn and Banquets added expansive open-air lawns and evening banquets to the spaces Diamond serves.",
    ],
    venueLabel: "Samarambh Lawn and Banquets",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/samarambh-01.webp",
      alt: "Samarambh Lawn and Banquets illuminated at twilight with arched pavilion and fountain",
      objectPosition: "50% 48%",
      caption: "Samarambh Lawn and Banquets, Thane",
    },
  },
  {
    index: "11",
    date: "Today",
    chapter: "The Family Continues",
    title: "Carried forward by the family.",
    paragraphs: [
      "Founded by Rajesh Shah and led today alongside Viral Shah and Jimit Shah, Diamond spans intimate family milestones, five-star weddings, and multi-thousand-guest community gatherings.",
    ],
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: DRIVE_PHOTOS.royalGreekKeyTurbanedBuffet,
      alt: "Illuminated golden jali-arch catering buffet tended by turbaned Diamond Hospitality stewards with gleaming brass urns",
      objectPosition: "50% 46%",
      caption: "Contemporary hospitality led across generations",
    },
  },
];

type FounderProfile = {
  name: string;
  designation: string;
  portrait: string | null;
  biography: string | null;
  linkedin: string | null;
};

export const founderProfiles: readonly FounderProfile[] = [
  { name: "Rajesh Shah", designation: "Founder", portrait: null, biography: null, linkedin: null },
  {
    name: "Viral Shah",
    designation: "Leadership",
    portrait: null,
    biography: null,
    linkedin: null,
  },
  {
    name: "Jimit Shah",
    designation: "Leadership",
    portrait: null,
    biography: null,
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

const D_VECTORS: readonly [number, number][] = [
  [0, -28], // 0: Top D (Dish) emerges upward
  [28, 0], // 1: Right D (Detail) emerges rightward
  [0, 28], // 2: Bottom D (Diversity) emerges downward
  [-28, 0], // 3: Left D (Devotion) emerges leftward
];

/** Continuous visual transform for a single central D given its emergence weight w in [0, 1]. */
export function centralDInterpolatedTransform(
  index: number,
  weight: number,
  maxWeight: number,
): { scale: number; tx: number; ty: number; opacity: number; highlight: number } {
  const w = Math.min(1, Math.max(0, weight));
  const m = Math.min(1, Math.max(0, maxWeight));
  const [vx, vy] = D_VECTORS[index] ?? [0, 0];
  const scale = 1 + 0.32 * w;
  const tx = vx * w || 0;
  const ty = vy * w || 0;
  // When emblem is composed (m = 0), all 4 Ds sit at full opacity (1.0).
  // While another D is emerging (m -> 1 and w -> 0), inactive Ds remain visible but clearly subdued (~0.36).
  const subduedOpacity = 1 - 0.64 * m;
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
  return { scale: 1.32, tx, ty, highlighted: true, resolved: false };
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
    category: "Disaster Relief / Kutch",
    title: "Kutch Earthquake Relief",
    headline: "Meals prepared for families affected by the Kutch earthquake.",
    paragraphs: [
      "Following the Kutch earthquake on 26 January 2001, Diamond prepared and served meals for people displaced by the disaster—turning its kitchens to practical relief when ordinary celebrations paused.",
    ],
    featured: true,
  },
  {
    index: "02",
    group: "relief",
    date: "2024",
    category: "Public Service / Mumbai Police",
    title: "Mumbai Police — Ganpati Visarjan",
    headline: "Meal boxes for officers on Ganpati Visarjan duty.",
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
    category: "Community Gathering / Varshitap Parna",
    title: "Varshitap Parna",
    headline: "Coordinated dining for a major Varshitap Parna observance.",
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
    category: "Temple Centenary / Bal Rajeshwar Mandir",
    title: "Bal Rajeshwar Mandir Centenary",
    headline: "Community catering for a century of Bal Rajeshwar Mandir.",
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
