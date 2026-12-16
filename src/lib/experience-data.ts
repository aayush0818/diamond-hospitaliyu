/**
 * Pure, browser-safe content, geometry, and state logic for /diamond-experience.
 * Three distinct visual experiences:
 *   01. Flow of the Event — 3-row continuous serpentine route with GSAP MotionPathPlugin
 *   02. What Makes Diamond Diamond — interactive 7-item image accordion
 *   03. Five Senses + The Diamond Instinct (अंतर्बोध) — 5 full-width sensory bands + 40/60 brand finale
 */

export type ExperienceMediaKey =
  | "hero-hall"
  | "flow-brief"
  | "flow-plan"
  | "flow-table"
  | "flow-preparation"
  | "flow-occasion"
  | "flow-last-plate"
  | "diff-food-range"
  | "diff-live-culinary"
  | "diff-scale"
  | "diff-team"
  | "diff-menus"
  | "diff-infra"
  | "diff-heritage"
  | "sense-sight"
  | "sense-sound"
  | "sense-smell"
  | "sense-taste"
  | "sense-touch"
  | "sixth-sense-service";

export interface ExperienceFlowStage {
  id: string;
  number: string;
  label: string;
  headline: string;
  copy: string;
  imageKey: ExperienceMediaKey;
  /** Which serpentine lane (1: L->R, 2: R->L, 3: L->R). */
  row: 1 | 2 | 3;
  /** Exact SVG node coordinate inside the 1360x960 serpentine viewBox. */
  nodeX: number;
  nodeY: number;
  /** Exact normalized arc-length fraction (0..1) along EXPERIENCE_FLOW_SERPENTINE_PATH. */
  pathFraction: number;
  /** Placement relative to the horizontal lane so checkpoints alternate cleanly without touching curves. */
  placement: "above" | "below";
}

export interface ExperienceDifferentiatorItem {
  id: string;
  number: string;
  label: string;
  headline: string;
  paragraphs: readonly string[];
  imageKey: ExperienceMediaKey;
  imageCaption: string;
  linkLabel?: string;
  linkTo?: "/menu" | "/contact";
}

export type SensePanelTone = "deep-charcoal" | "ochre" | "charcoal" | "olive";

export interface ExperienceSenseBand {
  id: string;
  number: string;
  label: string;
  hindi: string;
  headline: string;
  copy: string;
  imageKey: ExperienceMediaKey;
  imageSide: "left" | "right";
  panelTone: SensePanelTone;
}

export const experienceHero = {
  eyebrow: "THE EXPERIENCE",
  headlineLines: ["The work behind", "the moment."] as const,
  supportingCopy:
    "Guests experience the food, the atmosphere and the moments that bring everyone together. Behind them is the planning, preparation and attention that makes every part possible.",
  scrollLabel: "Scroll",
  imageKey: "hero-hall" as ExperienceMediaKey,
};

export const experienceFlowIntro = {
  eyebrow: "01 / FLOW OF THE EVENT",
  headlineLines: ["Six stages.", "One continuous service."] as const,
  supportingCopy:
    "An occasion may last a few hours, but the work begins much earlier. From the first conversation to the final plate, different decisions and people come together to make the experience feel complete.",
  closingLine: "The guest sees the occasion. The work begins much earlier.",
};

/**
 * Three-row continuous serpentine SVG route geometry (compact, balanced 1360x1140 aspect).
 * Row 1 (y=245): x 68 -> 1125 (L->R), right semicircular U-turn (r=167.5) to Row 2 (y=580)
 * Row 2 (y=580): x 1125 -> 235 (R->L), left semicircular U-turn (r=167.5) to Row 3 (y=915)
 * Row 3 (y=915): x 235 -> 1292 (L->R)
 * Total exact arc length = 1057 + 167.5*pi + 890 + 167.5*pi + 1057 = 4056.434 units.
 */
export const EXPERIENCE_FLOW_SERPENTINE_VIEWBOX = {
  width: 1360,
  height: 1140,
} as const;

export const EXPERIENCE_FLOW_SERPENTINE_PATH =
  "M 68 245 L 1125 245 A 167.5 167.5 0 0 1 1125 580 L 235 580 A 167.5 167.5 0 0 0 235 915 L 1292 915";

/**
 * Vertical curved S-wave serpentine route adapted for phone viewports (< 1024px).
 * Winds smoothly left-to-right across the six checkpoints as the user scrolls down.
 */
export const EXPERIENCE_FLOW_MOBILE_VIEWBOX = {
  width: 360,
  height: 1560,
} as const;

export const EXPERIENCE_FLOW_MOBILE_PATH =
  "M 34 60 C 34 195, 326 195, 326 320 C 326 455, 34 455, 34 580 C 34 715, 326 715, 326 840 C 326 975, 34 975, 34 1100 C 34 1235, 326 1235, 326 1360 C 326 1445, 180 1485, 180 1530";

export const EXPERIENCE_FLOW_MOBILE_FRACTIONS: readonly number[] = [
  0.04, 0.22, 0.40, 0.58, 0.76, 0.92,
] as const;

export const experienceFlowStages: readonly ExperienceFlowStage[] = [
  {
    id: "the-brief",
    number: "01",
    label: "THE BRIEF",
    headline: "It starts with understanding the occasion.",
    copy: "The people, the place, the scale and the feeling the host wants to create. Every gathering begins with understanding what makes that occasion its own.",
    imageKey: "flow-brief",
    row: 1,
    nodeX: 340,
    nodeY: 245,
    pathFraction: 0.0671,
    placement: "above",
  },
  {
    id: "the-plan",
    number: "02",
    label: "THE PLAN",
    headline: "Bring the moving parts together.",
    copy: "Menus, service formats, teams, timings and venue requirements come together in one considered plan.",
    imageKey: "flow-plan",
    row: 1,
    nodeX: 980,
    nodeY: 245,
    pathFraction: 0.2248,
    placement: "below",
  },
  {
    id: "the-table",
    number: "03",
    label: "THE TABLE",
    headline: "The food finds its place.",
    copy: "The menu takes shape around the occasion, from cuisine and presentation to the preferences of the people attending.",
    imageKey: "flow-table",
    row: 2,
    nodeX: 980,
    nodeY: 580,
    pathFraction: 0.4260,
    placement: "below",
  },
  {
    id: "the-preparation",
    number: "04",
    label: "THE PREPARATION",
    headline: "Before guests arrive, the work comes together.",
    copy: "Ingredients, kitchens, equipment, people and preparation are brought into the right sequence before service begins.",
    imageKey: "flow-preparation",
    row: 2,
    nodeX: 340,
    nodeY: 580,
    pathFraction: 0.5838,
    placement: "above",
  },
  {
    id: "the-occasion",
    number: "05",
    label: "THE OCCASION",
    headline: "Now the planning becomes hospitality.",
    copy: "The food is served, the team responds to the pace of the gathering and the different parts come together around the guests.",
    imageKey: "flow-occasion",
    row: 3,
    nodeX: 340,
    nodeY: 915,
    pathFraction: 0.7653,
    placement: "above",
  },
  {
    id: "the-last-plate",
    number: "06",
    label: "THE LAST PLATE",
    headline: "The attention continues until the end.",
    copy: "From replenishment to the final guest and the final plate, the details still deserve attention.",
    imageKey: "flow-last-plate",
    row: 3,
    nodeX: 980,
    nodeY: 915,
    pathFraction: 0.9231,
    placement: "below",
  },
];

export const experienceDifferentiatorsIntro = {
  eyebrow: "02 / WHAT MAKES DIAMOND DIAMOND",
  headlineLines: ["The difference is in", "how the parts come together."] as const,
  paragraphs: [
    "A distinctive hospitality experience is rarely the result of one thing. It comes from the food, the people, the preparation and the understanding of what an occasion needs.",
    "At Diamond, these different strengths work together to shape what eventually reaches the table.",
  ] as const,
  closingLine: "Seven strengths. One Diamond experience.",
};

export const experienceDifferentiators: readonly ExperienceDifferentiatorItem[] = [
  {
    id: "food-with-range",
    number: "01",
    label: "FOOD WITH RANGE",
    headline: "More than one way to reach the table.",
    paragraphs: [
      "Diamond's culinary offering brings together Indian classics, regional traditions, international cuisines, live stations and specialised menu formats.",
      "A wider range means more room to consider the people, preferences and expectations around each table.",
    ],
    imageKey: "diff-food-range",
    imageCaption:
      "Indian classics, regional traditions, international tables and specialised formats",
    linkLabel: "Explore the menu",
    linkTo: "/menu",
  },
  {
    id: "live-culinary-experiences",
    number: "02",
    label: "LIVE CULINARY EXPERIENCES",
    headline: "Some of the experience happens in front of you.",
    paragraphs: [
      "The sizzle of a wok, the movement of a live station and the finishing of a dish bring another dimension to the meal. Preparation becomes part of the atmosphere, giving guests something to watch and enjoy.",
    ],
    imageKey: "diff-live-culinary",
    imageCaption: "Live stations where flame, timing and craft unfold before the guests",
  },
  {
    id: "scale-with-attention",
    number: "03",
    label: "SCALE WITH ATTENTION",
    headline: "More people should never mean less attention.",
    paragraphs: [
      "Large gatherings bring greater demands on preparation, quantities, serving arrangements and timing. The aim is to maintain consistency across the operation without making the guest experience feel impersonal.",
    ],
    imageKey: "diff-scale",
    imageCaption: "Consistency and warmth maintained across substantial banquet rooms",
  },
  {
    id: "team-behind-the-table",
    number: "04",
    label: "A TEAM BEHIND THE TABLE",
    headline: "Different hands. One shared responsibility.",
    paragraphs: [
      "Chefs, preparation teams, service staff and operations teams each contribute a different part of the occasion. Guests experience one service because many people work together behind it.",
    ],
    imageKey: "diff-team",
    imageCaption: "Kitchen, service and operations working as one coordinated hospitality team",
  },
  {
    id: "menus-around-people",
    number: "05",
    label: "MENUS AROUND PEOPLE",
    headline: "The guest list should shape the menu.",
    paragraphs: [
      "Every gathering brings different guests, food preferences and dietary considerations. The menu should reflect the occasion and the people attending, rather than follow a fixed formula.",
    ],
    imageKey: "diff-menus",
    imageCaption: "Considered menus shaped around regional tastes, preferences and dietary needs",
  },
  {
    id: "infrastructure-that-delivers",
    number: "06",
    label: "INFRASTRUCTURE THAT DELIVERS",
    headline: "The plate is only the visible part of the work.",
    paragraphs: [
      "Preparation facilities, equipment, supplies and coordination all support what reaches the table. Much of this work stays behind the scenes, but it is essential to the experience.",
    ],
    imageKey: "diff-infra",
    imageCaption: "Preparation lines, vessels, staging and kitchen coordination behind service",
  },
  {
    id: "experience-earned-over-time",
    number: "07",
    label: "EXPERIENCE EARNED OVER TIME",
    headline: "Some things become clearer with experience.",
    paragraphs: [
      "Diamond's journey began in 1981. Over the decades, different kitchens, cuisines, venues and occasions have shaped a practical understanding of hospitality and the details that make an event work.",
    ],
    imageKey: "diff-heritage",
    imageCaption:
      "Decades of practical hospitality craft passed from kitchen to kitchen since 1981",
  },
];

export const EXPERIENCE_STAGE_DIFFERENTIATOR_MAP: Record<string, readonly string[]> = {
  "the-brief": ["menus-around-people", "experience-earned-over-time"],
  "the-plan": ["infrastructure-that-delivers"],
  "the-table": ["food-with-range"],
  "the-preparation": ["team-behind-the-table"],
  "the-occasion": ["live-culinary-experiences"],
  "the-last-plate": ["scale-with-attention"],
};

export function getDifferentiatorsForStage(stageId: string): ExperienceDifferentiatorItem[] {
  const ids = EXPERIENCE_STAGE_DIFFERENTIATOR_MAP[stageId] ?? [];
  return ids
    .map((id) => experienceDifferentiators.find((item) => item.id === id))
    .filter((item): item is ExperienceDifferentiatorItem => Boolean(item));
}

export const experienceSensesIntro = {
  eyebrow: "03 / FIVE SENSES + THE SIXTH",
  headlineLines: ["An occasion is experienced,", "not just served."] as const,
  paragraphs: [
    "An occasion is remembered through more than the food on the plate. It is seen in the way the table is arranged, heard in the sounds of preparation, recognised in the aromas, remembered through flavour and felt in the smallest details.",
    "These senses work together to shape the experience.",
    "And beyond them is something harder to describe: knowing what the moment needs.",
  ] as const,
};

export const experienceSenseBands: readonly ExperienceSenseBand[] = [
  {
    id: "sight",
    number: "01",
    label: "01 / THE SIGHT",
    hindi: "दृष्टि",
    headline: "The first impression happens before the first bite.",
    copy: "The way a table is arranged, a dish is presented and colour fills a room sets expectations before anyone tastes the food. What guests see is the beginning of the experience.",
    imageKey: "sense-sight",
    imageSide: "right",
    panelTone: "deep-charcoal",
  },
  {
    id: "sound",
    number: "02",
    label: "02 / THE SOUND",
    hindi: "ध्वनि",
    headline: "Every gathering has a rhythm of its own.",
    copy: "The sizzle of a live station, food meeting heat, the movement of service and conversations around a table give an occasion its own rhythm.",
    imageKey: "sense-sound",
    imageSide: "left",
    panelTone: "ochre",
  },
  {
    id: "smell",
    number: "03",
    label: "03 / THE SMELL",
    hindi: "सुगंध",
    headline: "Some experiences arrive before the food does.",
    copy: "Freshly tempered spices, herbs, warm bread and food coming off the heat create anticipation before the plate reaches the table.",
    imageKey: "sense-smell",
    imageSide: "right",
    panelTone: "charcoal",
  },
  {
    id: "taste",
    number: "04",
    label: "04 / THE TASTE",
    hindi: "स्वाद",
    headline: "The memory of a dish begins with its flavour.",
    copy: "The balance of spices, sweetness, acidity, texture and preparation gives every dish its character. It is where ingredients and craft come together.",
    imageKey: "sense-taste",
    imageSide: "left",
    panelTone: "olive",
  },
  {
    id: "touch",
    number: "05",
    label: "05 / THE TOUCH",
    hindi: "स्पर्श",
    headline: "The little details make it tangible.",
    copy: "The warmth of a bowl, the texture of fresh bread, a plate being served and the movement of a live counter make the experience physical and immediate.",
    imageKey: "sense-touch",
    imageSide: "right",
    panelTone: "deep-charcoal",
  },
];

export const experienceSixthSense = {
  eyebrow: "06 / DIAMOND",
  number: "06",
  hindi: "अंतर्बोध",
  englishLabel: "THE DIAMOND INSTINCT",
  headline: "Knowing what the moment needs.",
  paragraphs: [
    "It is the quiet ability to recognise what an occasion needs before anyone has to ask.",
    "Knowing when a dish should arrive, when a guest needs attention, when service should move forward and when it is better to let the gathering unfold.",
    "It comes from experience, awareness and an understanding of people. It is the instinct to bring the many parts of hospitality together at the right moment.",
  ] as const,
  imageKey: "sixth-sense-service" as ExperienceMediaKey,
  enquiryHeadline: "Every occasion begins with a conversation.",
  ctaLabel: "PLAN YOUR EVENT",
  ctaTo: "/contact" as const,
};

/** Clamp continuous scroll progress safely into [0, 1]. */
export function clampFlowProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  return Math.min(1, Math.max(0, progress));
}

/** Smooth quadratic ease-in-out for gliding between checkpoints. */
function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/**
 * Maps continuous scroll progress [0..1] onto a stepped travel-and-dwell curve:
 * the path glides smoothly to each checkpoint fraction, pauses cleanly to dwell
 * at that milestone, then glides onward to the next stage.
 */
export function computeSteppedSerpentineFraction(
  rawScrollProgress: number,
  checkpointFractions: readonly number[] = experienceFlowStages.map((s) => s.pathFraction),
): { pathFraction: number; dwellingIndex: number | null } {
  const p = clampFlowProgress(rawScrollProgress);
  const count = checkpointFractions.length;
  if (count === 0) return { pathFraction: p, dwellingIndex: null };
  if (p <= 0) return { pathFraction: 0, dwellingIndex: null };
  if (p >= 1) return { pathFraction: 1, dwellingIndex: null };

  const entrySpan = 0.03;
  const exitSpan = 0.05;
  const usable = 1 - entrySpan - exitSpan;
  const dwellShare = 0.38; // 38% of active scroll spent pausing gently at checkpoints
  const dwellDur = (usable * dwellShare) / count;
  const travelDur = count > 1 ? (usable * (1 - dwellShare)) / (count - 1) : 0;

  // 1. Initial glide into Stage 01
  if (p < entrySpan) {
    const t = easeInOutQuad(p / entrySpan);
    return { pathFraction: t * checkpointFractions[0]!, dwellingIndex: null };
  }

  // 2. Stepped dwell -> glide segments across all checkpoints
  let cursor = entrySpan;
  for (let i = 0; i < count; i += 1) {
    const fCurr = checkpointFractions[i]!;
    const dwellEnd = cursor + dwellDur;
    if (p <= dwellEnd) {
      return { pathFraction: fCurr, dwellingIndex: i };
    }
    cursor = dwellEnd;

    if (i < count - 1) {
      const fNext = checkpointFractions[i + 1]!;
      const travelEnd = cursor + travelDur;
      if (p <= travelEnd) {
        const localT = (p - cursor) / Math.max(1e-6, travelDur);
        const eased = easeInOutQuad(localT);
        return {
          pathFraction: fCurr + (fNext - fCurr) * eased,
          dwellingIndex: null,
        };
      }
      cursor = travelEnd;
    }
  }

  // 3. Final glide from last checkpoint to the end of the route
  const fLast = checkpointFractions[count - 1]!;
  const tailT = easeInOutQuad((p - cursor) / Math.max(1e-6, 1 - cursor));
  return {
    pathFraction: fLast + (1 - fLast) * tailT,
    dwellingIndex: null,
  };
}

/**
 * Determine which milestones have been reached (progress >= pathFraction - tolerance)
 * and which milestone is currently active as the marker travels along the serpentine route.
 */
export function getSerpentineFlowState(
  progress: number,
  stages: readonly ExperienceFlowStage[] = experienceFlowStages,
): { reachedCount: number; activeIndex: number; completed: boolean } {
  if (stages.length === 0) return { reachedCount: 0, activeIndex: 0, completed: false };
  const clamped = clampFlowProgress(progress);
  const leadTolerance = 0.028;

  let reachedCount = 1; // Stage 01 is immediately legible as the journey starts.
  for (let i = 1; i < stages.length; i += 1) {
    if (clamped + leadTolerance >= stages[i]!.pathFraction) {
      reachedCount = i + 1;
    }
  }

  const completed = clamped >= 0.965;
  const activeIndex = Math.max(0, reachedCount - 1);
  return { reachedCount, activeIndex, completed };
}

/** Pure helper for accordion keyboard navigation (ArrowDown, ArrowUp, Home, End). */
export function getNextAccordionIndex(
  currentIndex: number,
  key: string,
  total: number = experienceDifferentiators.length,
): number | null {
  if (total <= 0) return null;
  switch (key) {
    case "ArrowDown":
      return (currentIndex + 1) % total;
    case "ArrowUp":
      return (currentIndex - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return null;
  }
}

/** Collect every media key referenced across the Experience page to guarantee zero duplication. */
export function getAllExperienceMediaKeys(): ExperienceMediaKey[] {
  const keys: ExperienceMediaKey[] = [experienceHero.imageKey];
  for (const stage of experienceFlowStages) keys.push(stage.imageKey);
  for (const item of experienceDifferentiators) keys.push(item.imageKey);
  for (const sense of experienceSenseBands) keys.push(sense.imageKey);
  keys.push(experienceSixthSense.imageKey);
  return keys;
}
