/** Approved House story, Legacy timeline, Four Ds, and Community & Contribution data. */

export const houseAbout = [
  "Diamond's story began in 1981, in a small kitchen in Matunga, with food being prepared for just ten people. What started as a modest family venture gradually found its place in the neighbourhood, earning the trust of families and establishing a name for itself through the food it served.",
  "Over the years, that little beginning grew into something much larger. New kitchens, new cuisines, familiar faces and generations of people became part of the journey. Yet, at its heart, Diamond has remained connected to the same things it started with: good food, family values and the belief that what you serve should always be worth remembering.",
  "Today, Diamond carries that journey forward through the people, traditions and experience that have shaped it over more than four decades.",
] as const;

export const beginning = {
  date: "1981",
  title: "Ten people. One small kitchen. The beginning of Diamond.",
  body: "Diamond began in a small kitchen in Matunga, preparing food for just ten people. It was a modest beginning, built around the food, effort and commitment of a family.",
};

export const matunga = {
  title: "A name takes shape in Matunga.",
  body: "In the years that followed, Diamond established its name as a caterer in Matunga, growing through the trust of the families and people it served.",
};

export const expansion = [
  {
    date: "1992",
    title: "A growing presence in Mulund.",
    venue: "Mahakavi Kalidas Natyamandir",
    body: "Diamond's association with Mahakavi Kalidas Natyamandir in Mulund marked an important step in its journey beyond Matunga.",
  },
  {
    date: "2009",
    title: "A place of its own.",
    venue: "Jupiter Banquet",
    body: "The opening of Jupiter Banquet marked a new chapter for Diamond, extending its journey into its own banquet venue.",
  },
  {
    date: "From 2010",
    title: "A new scale of hospitality.",
    venue: null,
    body: "From 2010 onwards, Diamond began undertaking events at five-star hotels, expanding the settings and scale of its hospitality work.",
  },
  {
    date: "2012",
    title: "Another milestone in Mulund.",
    venue: "Asian Banquet",
    body: "Diamond's association with Asian Banquet marked another important development in its presence in Mulund.",
  },
  {
    date: "2015",
    title: "Expanding into Thane.",
    venue: "Thane Club",
    body: "The association with Thane Club marked another step in Diamond's growing presence across the city.",
  },
  {
    date: "2016",
    title: "A new chapter at Samarambh.",
    venue: "Samarambh Lawn and Banquets",
    body: "The association with Samarambh Lawn and Banquets added another important venue to Diamond's journey.",
  },
] as const;

export const familyNames = ["Rajesh Shah", "Viral Shah", "Jimit Shah"] as const;
export const familyStory =
  "What began in a small kitchen in Matunga has grown across cuisines, venues and generations. Today, the family continues to carry the Diamond name forward, building on the experience, relationships and traditions that have shaped its journey.";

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
  bridgeNote?: string;
}

export const legacyIntro = {
  eyebrow: "The Legacy / 1981 to Today",
  headlineLines: ["From a small kitchen.", "A story that kept growing."],
  paragraphs: [
    "Diamond began in 1981 in a small kitchen in Matunga, preparing food for just ten people. Over the years, new venues, wider culinary possibilities and different occasions became part of the journey.",
    "The settings changed, the tables became larger and the possibilities grew, but the story remained rooted in food, family and the people gathered around the table.",
  ],
} as const;

/**
 * Exact 11-milestone chronology for The House Legacy section.
 * Narrative bridge years (1988, 1996, 2005) are intentionally preserved parts
 * of Diamond's storytelling.
 */
export const houseTimeline: readonly LegacyMilestone[] = [
  {
    index: "01",
    date: "1981",
    chapter: "The Beginning",
    title: "Where the journey began.",
    paragraphs: [
      "Diamond began with a small kitchen in Matunga, preparing food for just ten people. It was a modest beginning, shaped by the belief that food could bring people together.",
      "What started at a neighbourhood table became the foundation of a family-led journey through food and hospitality.",
    ],
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: "/images/diamond/official/events/small-gathering-copper-service.webp",
      alt: "Intimate Diamond Hospitality copper chafing service table prepared for a neighbourhood family gathering",
      objectPosition: "50% 42%",
      caption: "Intimate table service, rooted in hospitality",
    },
  },
  {
    index: "02",
    date: "1988",
    chapter: "Growing Beyond the Neighbourhood",
    title: "Growing beyond the neighbourhood kitchen.",
    paragraphs: [
      "The scale of preparation continued to grow. What started as a small kitchen was becoming the foundation of a larger operation, with food and hospitality at its centre.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    bridgeNote: "From neighbourhood gatherings to a wider city rhythm",
  },
  {
    index: "03",
    date: "1992",
    chapter: "Mulund",
    title: "A new chapter in Mulund.",
    paragraphs: [
      "Diamond established its presence at Mahakavi Kalidas Natyamandir, marking an important step beyond Matunga and bringing its food to a wider community.",
    ],
    venueLabel: "Mahakavi Kalidas Natyamandir / Mulund",
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: "/images/diamond/official/events/white-gold-lawn-banquet-chefs.webp",
      alt: "Diamond Hospitality culinary team serving guests at a large community banquet setting",
      objectPosition: "50% 42%",
      caption: "Bringing the Diamond table to a wider community",
    },
  },
  {
    index: "04",
    date: "1996",
    chapter: "Culinary Growth",
    title: "More kitchens. More possibilities.",
    paragraphs: [
      "As the journey continued, so did the exploration of different tastes, regional influences and culinary possibilities. The Diamond table was becoming more diverse.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    image: {
      src: "/images/diamond/official/food/dal-makhani.webp",
      alt: "Slow-simmered Dal Makhani crafted by Diamond Hospitality chefs representing Indian culinary depth",
      objectPosition: "50% 50%",
    },
  },
  {
    index: "05",
    date: "2005",
    chapter: "Culinary Identity",
    title: "An expanding culinary identity.",
    paragraphs: [
      "From familiar favourites to a wider range of culinary influences, Diamond continued to develop its food offering and bring greater variety to the occasions it served.",
    ],
    tier: "narrative",
    emphasis: false,
    narrative: true,
    image: {
      src: "/images/diamond/official/food/asian-dimsum-sushi-lawn-counter.webp",
      alt: "Multi-cuisine live dim sum and vegetarian sushi service counter prepared by Diamond Hospitality",
      objectPosition: "50% 50%",
    },
  },
  {
    index: "06",
    date: "2009",
    chapter: "Jupiter Banquet",
    title: "A place of our own.",
    paragraphs: [
      "The beginning of Jupiter Banquet marked a significant milestone. Diamond now had a banquet venue of its own, opening a new chapter in its journey through food and hospitality.",
    ],
    venueLabel: "Jupiter Banquet",
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: "/images/diamond/official/thematic-events/royal-india-banquet-buffet.webp",
      alt: "Grand indoor banquet hall and illuminated copper chafing buffet line styled by Diamond Hospitality",
      objectPosition: "50% 50%",
      caption: "Extending the craft into a dedicated banquet space",
    },
  },
  {
    index: "07",
    date: "2010 onwards",
    chapter: "Five-Star Settings",
    title: "Taking Diamond to five-star settings.",
    paragraphs: [
      "Diamond began undertaking events at five-star hotels, expanding its work into new environments and larger hospitality settings.",
    ],
    venueLabel: "Five-Star Hotel Events",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/five-star/sahara-star-atrium.webp",
      alt: "Hotel Sahara Star Mumbai glass-domed lagoon atrium prepared for a five-star celebration",
      objectPosition: "50% 48%",
    },
  },
  {
    index: "08",
    date: "2012",
    chapter: "Asian Banquets",
    title: "Another table. Another chapter.",
    paragraphs: [
      "Diamond's association with Asian Banquet expanded its presence in Mumbai, bringing its food and service to another established venue.",
    ],
    venueLabel: "Asian Banquet",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/asian-01.webp",
      alt: "Asian Banquets grand chandelier ballroom floor arranged for dining and stage celebrations",
      objectPosition: "50% 48%",
    },
  },
  {
    index: "09",
    date: "2015",
    chapter: "Thane Club",
    title: "A growing presence in Thane.",
    paragraphs: [
      "Diamond's association with Thane Club marked another step in its work across Thane, bringing its food and service to another established banquet environment.",
    ],
    venueLabel: "Thane Club",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/adara-02.png",
      alt: "Adara Banquets at The Thane Club dressed with a marigold wedding mandap",
      objectPosition: "50% 46%",
    },
  },
  {
    index: "10",
    date: "2016",
    chapter: "Samarambh",
    title: "More room for celebrations.",
    paragraphs: [
      "The association with Samarambh Lawn and Banquets added another dimension to Diamond's journey, bringing new spaces and possibilities into the story.",
    ],
    venueLabel: "Samarambh Lawn and Banquets",
    tier: "venue",
    emphasis: false,
    narrative: false,
    image: {
      src: "/images/venues/empanelled/samarambh-01.webp",
      alt: "Samarambh Lawn and Banquets illuminated at twilight with arched pavilion and fountain",
      objectPosition: "50% 48%",
    },
  },
  {
    index: "11",
    date: "Today",
    chapter: "The Family Continues",
    title: "A family-led hospitality business.",
    paragraphs: [
      "From ten meals in a small Matunga kitchen to a business spanning cuisines, venues and occasions, Diamond continues to build on the foundations laid in 1981.",
      "Founded by Rajesh Shah and carried forward by Viral Shah and Jimit Shah, the story remains a family one.",
    ],
    tier: "major",
    emphasis: true,
    narrative: false,
    image: {
      src: "/images/diamond/official/thematic-events/twilight-pavilion-hospitality.webp",
      alt: "Contemporary Diamond Hospitality outdoor pavilion at twilight with uniformed waitstaff tending the dining room",
      objectPosition: "50% 50%",
      caption: "More than four decades of family-led hospitality",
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
  headlineLines: ["What holds", "Diamond together?"],
  eyebrow: "Four ideas. One way of doing things.",
  resolutionTitle: "Four ideas. One Diamond.",
  resolutionBody:
    "Dish, Detail, Diversity and Devotion — four distinct commitments that meet at the centre of the emblem and guide every table Diamond prepares.",
} as const;

export const fourDIdeas: readonly FourDIdea[] = [
  {
    index: "01",
    name: "Dish",
    sub: "What brings people to the table.",
    body: "Food is at the heart of everything. From familiar favourites to regional specialities and cuisines from around the world, the dish is where every Diamond experience begins.",
    direction: "top",
  },
  {
    index: "02",
    name: "Detail",
    sub: "What makes the difference.",
    body: "The experience is shaped by the little things: the presentation, the balance of flavours, the timing of service and the attention given to every part of the table.",
    direction: "right",
  },
  {
    index: "03",
    name: "Diversity",
    sub: "Many flavours. One table.",
    body: "Different regions, traditions and culinary influences bring different tastes to the same table. Diversity is the ability to bring these flavours together while allowing each one to keep its character.",
    direction: "bottom",
  },
  {
    index: "04",
    name: "Devotion",
    sub: "The spirit behind the name.",
    body: "It is the commitment that carries a family business across generations. The care behind the preparation, the pride in the work and the responsibility of bringing people together.",
    direction: "left",
  },
];

/** Clockwise, starting at the top D; never infer targets from arbitrary path centres. */
export const centralDPaths = { top: 13, joinedSidesAndBottom: 14, stationaryCentre: 15 } as const;

/**
 * Maps 0..1 scroll progress to active D index (0..3) or 4 (final unified resolution).
 * Thresholds: [0..0.22) -> 0 (Dish), [0.22..0.44) -> 1 (Detail),
 * [0.44..0.66) -> 2 (Diversity), [0.66..0.86) -> 3 (Devotion), [0.86..1] -> 4 (One Diamond).
 */
export function fourDStage(progress: number): 0 | 1 | 2 | 3 | 4 {
  const clamped = Math.min(1, Math.max(0, progress));
  if (clamped < 0.22) return 0;
  if (clamped < 0.44) return 1;
  if (clamped < 0.66) return 2;
  if (clamped < 0.86) return 3;
  return 4;
}

/** Scroll mapping strictly to 0..3 for the four individual D concepts. */
export function fourDActive(progress: number): number {
  return Math.min(3, Math.max(0, Math.floor((progress - 0.04) / 0.23)));
}

export function centralDDepth(index: number, active: number): number {
  return index === active ? 0.16 : 0;
}

/** Visual emergence parameters for the 4 actual central D vector groups in SVG viewBox units. */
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
  const vectors: readonly [number, number][] = [
    [0, -24], // 0: Top D (Dish) emerges upward
    [24, 0], // 1: Right D (Detail) emerges rightward
    [0, 24], // 2: Bottom D (Diversity) emerges downward
    [-24, 0], // 3: Left D (Devotion) emerges leftward
  ];
  const [tx, ty] = vectors[index] ?? [0, 0];
  return { scale: 1.32, tx, ty, highlighted: true, resolved: false };
}

export interface CommunityMoment {
  index: string;
  date: string;
  dateSecondary?: string;
  category: string;
  headline: string;
  paragraphs: readonly string[];
  callout?: string;
  featured?: boolean;
}

export interface CommunityOrganisation {
  index: string;
  name: string;
  location: string | null;
}

export const communityIntro = {
  eyebrow: "Community / Contribution",
  headlineLines: ["Food has a place", "beyond the celebration."],
  paragraphs: [
    "Over the years, Diamond's work has reached beyond weddings and private celebrations into moments of relief, public service and community life.",
    "From serving people affected by the Kutch earthquake to catering for public-service personnel and large community gatherings, food has remained a meaningful way to bring people together.",
    "Different occasions have called for different kinds of service, but the belief remains the same: food has a place wherever people come together.",
  ],
} as const;

export const communityMomentsIntro = {
  eyebrow: "Beyond the Occasion",
  headline: "A record of showing up.",
  copy: "Some moments call for a different kind of service. From relief efforts to large public and religious gatherings, Diamond has been part of occasions where food brings people together on a much larger scale.",
} as const;

export const communityMoments: readonly CommunityMoment[] = [
  {
    index: "01",
    date: "26 January",
    dateSecondary: "2001",
    category: "Relief Support / Kutch",
    headline: "When food mattered beyond the celebration.",
    paragraphs: [
      "Following the Kutch earthquake on 26 January 2001, Diamond was involved in serving meals to people affected by the disaster.",
      "For a business whose journey began with preparing food for ten people, this was a different kind of moment. Food became a practical way to serve people facing extraordinary circumstances.",
    ],
    featured: true,
  },
  {
    index: "02",
    date: "2024",
    category: "Public Service / Mumbai Police",
    headline: "Food for those serving the city.",
    paragraphs: [
      "During Ganpati Visarjan in 2024, Diamond catered meal boxes for Mumbai Police personnel working through one of the city's major public celebrations.",
      "The assignment supported those responsible for managing the occasion and serving the public through the gathering.",
    ],
    callout: "25,000 Meal Boxes",
  },
  {
    index: "03",
    date: "2025",
    category: "Community Gathering / Varshitap Parna",
    headline: "A gathering brought together by faith and community.",
    paragraphs: [
      "In 2025, Diamond catered for a Varshitap Parna gathering attended by approximately 12,000 guests.",
      "The occasion brought together a large community around food, tradition and shared participation, requiring the preparation and service needed for a gathering of this scale.",
    ],
    callout: "12,000 Guests",
  },
  {
    index: "04",
    date: "100 Years",
    category: "Religious & Community Gathering / Bal Rajeshwar Mandir",
    headline: "A century of devotion. A gathering to match.",
    paragraphs: [
      "Diamond catered for the centenary celebration marking 100 years of Bal Rajeshwar Mandir.",
      "The occasion brought together a large gathering to mark a significant milestone in the temple's history, with Diamond supporting the event through its food and catering service.",
    ],
    callout: "100 Years of Bal Rajeshwar Mandir",
  },
];

export const communityOrganisationsIntro = {
  eyebrow: "Community Organisations",
  headline: "Part of the communities around our tables.",
  copy: "Beyond individual events, Diamond's work has included catering for community gatherings associated with social groups, samaj organisations and local institutions across Mumbai and Thane. These groups represent the many communities and networks that have gathered around food over the years.",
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
