/**
 * Pure deterministic choreography engine for "One Plate, Many Hands".
 * Drives the continuous, reversible 6-stage Three.js 3D culinary plating sequence.
 * Free of DOM/WebGL imports so it is fully unit-testable in node:test and safe in SSR.
 */

export interface PlateStageDescriptor {
  index: number;
  number: string;
  label: string;
  caption: string;
  targetProgress: number;
}

export const PLATE_STAGES: readonly PlateStageDescriptor[] = [
  {
    index: 0,
    number: "01",
    label: "EMPTY PLATE",
    caption: "It starts with an empty plate.",
    targetProgress: 0.04,
  },
  {
    index: 1,
    number: "02",
    label: "FIRST HAND",
    caption: "The first hand sets the foundation.",
    targetProgress: 0.25,
  },
  {
    index: 2,
    number: "03",
    label: "SECOND HAND",
    caption: "Another hand brings the next element.",
    targetProgress: 0.43,
  },
  {
    index: 3,
    number: "04",
    label: "THIRD HAND",
    caption: "Different skills find their place.",
    targetProgress: 0.60,
  },
  {
    index: 4,
    number: "05",
    label: "ADDITIONAL HANDS",
    caption: "Every detail adds to the whole.",
    targetProgress: 0.78,
  },
  {
    index: 5,
    number: "06",
    label: "COMPLETED PLATE",
    caption: "One finished plate. Many hands behind it.",
    targetProgress: 0.96,
  },
] as const;

export type HandTool = "plating-spoon" | "offset-tongs" | "saucier-spoon" | "garnish-tweezers";

export interface ChefHandState {
  id: string;
  chefIndex: number;
  side: "left" | "right" | "upper-left";
  tool: HandTool;
  /** True only while the hand is inside or near the camera frame. */
  visible: boolean;
  /** 0 when off-frame, 1 when actively plating over the stoneware plate. */
  presence: number;
  /** 0..1 progress of the active plating gesture while over the plate. */
  actionPhase: number;
  /** World-space wrist anchor relative to plate center (0, 0, 0). */
  wristPosition: [number, number, number];
  /** Euler orientation in radians [pitch, yaw, roll]. */
  wristRotation: [number, number, number];
  /** 0 = relaxed open grip, 1 = focused precision grip on utensil. */
  gripCurl: number;
}

export interface DishElementStates {
  /** Stage 2: silky saffron-velvet purée crescent swept onto plate center. */
  pureeSwipe: number;
  /** Stage 2: two seared spiced medallion bases settled flush on ceramic. */
  foundationMedallions: number;
  /** Stage 3: glazed paneer cubes & charred heirloom florets layered atop base. */
  glazedLayer: number;
  /** Stage 3: crisp spiced lentil tuiles positioned cleanly at diagonal. */
  crispyTuiles: number;
  /** Stage 4: glossy emerald herb-oil droplets placed around rim. */
  herbOilDrops: number;
  /** Stage 4: warm amber reduction glaze ribboned along foundation. */
  amberGlaze: number;
  /** Stage 5 (Hand 4): ruby pomegranate jewels tucked along crown. */
  pomegranatePearls: number;
  /** Stage 5 (Hand 4 & 5): vibrant microgreen sprigs set atop composition. */
  microgreens: number;
  /** Stage 5 (Hand 5): delicate saffron threads & pistachio dust finishing touch. */
  saffronFinish: number;
}

export interface PlateTimelineState {
  clampedProgress: number;
  activeStageIndex: number;
  stageProgress: number;
  hands: ChefHandState[];
  visibleHandsCount: number;
  dishElements: DishElementStates;
  placedElementsCount: number;
  /** Subtle warm rim intensity boost as the plate reaches completion (0..1). */
  completionGlow: number;
  /** 0..1 visibility of the editorial closing reflection beneath the stage. */
  closingOpacity: number;
}

const clamp01 = (v: number): number => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

interface HandWindowConfig {
  id: string;
  chefIndex: number;
  side: "left" | "right" | "upper-left";
  tool: HandTool;
  enterStart: number;
  arriveEnd: number;
  leaveStart: number;
  exitEnd: number;
  offFramePos: [number, number, number];
  hoverPos: [number, number, number];
  actionStartPos: [number, number, number];
  actionEndPos: [number, number, number];
  baseRot: [number, number, number];
  actionRotDelta: [number, number, number];
}

const HAND_WINDOWS: readonly HandWindowConfig[] = [
  {
    // Stage 2: First hand enters from left with plating spoon to sweep purée & set foundation
    id: "hand-foundation",
    chefIndex: 0,
    side: "left",
    tool: "plating-spoon",
    enterStart: 0.14,
    arriveEnd: 0.21,
    leaveStart: 0.29,
    exitEnd: 0.35,
    offFramePos: [-3.55, 1.38, 0.42],
    hoverPos: [-1.18, 0.72, 0.18],
    actionStartPos: [-1.14, 0.56, 0.26],
    actionEndPos: [-0.82, 0.58, -0.22],
    baseRot: [-0.14, 0.22, -0.1],
    actionRotDelta: [0.06, -0.28, 0.12],
  },
  {
    // Stage 3: Second hand enters from right with offset culinary tongs for glazed layer & tuiles
    id: "hand-layering",
    chefIndex: 1,
    side: "right",
    tool: "offset-tongs",
    enterStart: 0.34,
    arriveEnd: 0.40,
    leaveStart: 0.47,
    exitEnd: 0.53,
    offFramePos: [3.55, 1.44, 0.36],
    hoverPos: [1.14, 0.78, 0.12],
    actionStartPos: [1.02, 0.64, 0.18],
    actionEndPos: [0.84, 0.62, -0.14],
    baseRot: [-0.16, -0.24, 0.1],
    actionRotDelta: [0.08, 0.22, -0.14],
  },
  {
    // Stage 4: Third hand enters from upper-left with brass saucier spoon to trace herb oil & glaze
    id: "hand-sauce",
    chefIndex: 2,
    side: "upper-left",
    tool: "saucier-spoon",
    enterStart: 0.52,
    arriveEnd: 0.58,
    leaveStart: 0.65,
    exitEnd: 0.71,
    offFramePos: [-3.35, 1.56, -1.25],
    hoverPos: [-1.06, 0.86, -0.56],
    actionStartPos: [-1.04, 0.72, -0.52],
    actionEndPos: [-0.72, 0.76, 0.22],
    baseRot: [-0.22, 0.48, -0.18],
    actionRotDelta: [0.08, -0.34, 0.22],
  },
  {
    // Stage 5a: Fourth hand enters from right with precision tweezers for ruby pomegranate & microgreens
    id: "hand-garnish-right",
    chefIndex: 3,
    side: "right",
    tool: "garnish-tweezers",
    enterStart: 0.68,
    arriveEnd: 0.73,
    leaveStart: 0.78,
    exitEnd: 0.83,
    offFramePos: [3.45, 1.48, -0.15],
    hoverPos: [1.08, 0.82, -0.06],
    actionStartPos: [0.94, 0.68, 0.12],
    actionEndPos: [0.86, 0.72, -0.16],
    baseRot: [-0.2, -0.18, 0.08],
    actionRotDelta: [0.06, 0.16, -0.1],
  },
  {
    // Stage 5b: Fifth hand enters from left with precision tweezers for final saffron & microgreen crown
    id: "hand-garnish-left",
    chefIndex: 4,
    side: "left",
    tool: "garnish-tweezers",
    enterStart: 0.76,
    arriveEnd: 0.81,
    leaveStart: 0.85,
    exitEnd: 0.90,
    offFramePos: [-3.48, 1.46, 0.22],
    hoverPos: [-1.08, 0.82, 0.04],
    actionStartPos: [-0.94, 0.70, -0.08],
    actionEndPos: [-0.88, 0.74, 0.14],
    baseRot: [-0.18, 0.18, -0.08],
    actionRotDelta: [0.05, -0.18, 0.1],
  },
];

function evaluateHand(cfg: HandWindowConfig, p: number): ChefHandState {
  const enter = smoothstep(cfg.enterStart, cfg.arriveEnd, p);
  const exit = smoothstep(cfg.leaveStart, cfg.exitEnd, p);
  const presence = clamp01(enter * (1 - exit));
  const actionPhase = smoothstep(cfg.arriveEnd, cfg.leaveStart, p);

  // Arc height gently lifts as the hand enters/leaves so wrists clear the rim naturally.
  const arcLift = Math.sin(presence * Math.PI) * 0.16;

  // Target over-plate position sweeps smoothly from actionStartPos to actionEndPos.
  const workX = lerp(cfg.actionStartPos[0], cfg.actionEndPos[0], actionPhase);
  const workY = lerp(cfg.actionStartPos[1], cfg.actionEndPos[1], actionPhase);
  const workZ = lerp(cfg.actionStartPos[2], cfg.actionEndPos[2], actionPhase);

  // Subtle vertical dip during active placement so the utensil touches the dish authentically.
  const dip = Math.sin(actionPhase * Math.PI) * -0.09 * presence;

  const x = lerp(cfg.offFramePos[0], workX, presence);
  const y = lerp(cfg.offFramePos[1], workY, presence) + arcLift + dip;
  const z = lerp(cfg.offFramePos[2], workZ, presence);

  const rx = cfg.baseRot[0] + cfg.actionRotDelta[0] * actionPhase;
  const ry = cfg.baseRot[1] + cfg.actionRotDelta[1] * actionPhase;
  const rz = cfg.baseRot[2] + cfg.actionRotDelta[2] * actionPhase;

  const visible = presence > 0.008;
  const gripCurl = clamp01(0.45 + 0.45 * presence + 0.1 * Math.sin(actionPhase * Math.PI));

  return {
    id: cfg.id,
    chefIndex: cfg.chefIndex,
    side: cfg.side,
    tool: cfg.tool,
    visible,
    presence: Number(presence.toFixed(4)),
    actionPhase: Number(actionPhase.toFixed(4)),
    wristPosition: [Number(x.toFixed(4)), Number(y.toFixed(4)), Number(z.toFixed(4))],
    wristRotation: [Number(rx.toFixed(4)), Number(ry.toFixed(4)), Number(rz.toFixed(4))],
    gripCurl: Number(gripCurl.toFixed(4)),
  };
}

/**
 * Resolves which of the 6 named stages is active at normalized progress [0..1].
 */
export function getActivePlateStageIndex(rawProgress: number): number {
  const p = clamp01(Number.isFinite(rawProgress) ? rawProgress : 0);
  if (p < 0.15) return 0; // 01 EMPTY PLATE
  if (p < 0.34) return 1; // 02 FIRST HAND
  if (p < 0.52) return 2; // 03 SECOND HAND
  if (p < 0.69) return 3; // 04 THIRD HAND
  if (p < 0.88) return 4; // 05 ADDITIONAL HANDS
  return 5; // 06 COMPLETED PLATE
}

const STAGE_BOUNDS: readonly [number, number][] = [
  [0.0, 0.15],
  [0.15, 0.34],
  [0.34, 0.52],
  [0.52, 0.69],
  [0.69, 0.88],
  [0.88, 1.0],
];

/**
 * Evaluates the entire continuous, reversible 6-stage plating scene at any progress in [0, 1].
 */
export function getPlateTimelineState(rawProgress: number): PlateTimelineState {
  const p = clamp01(Number.isFinite(rawProgress) ? rawProgress : 0);
  const activeStageIndex = getActivePlateStageIndex(p);
  const [start, end] = STAGE_BOUNDS[activeStageIndex]!;
  const stageProgress = Number(clamp01((p - start) / Math.max(0.001, end - start)).toFixed(4));

  const hands = HAND_WINDOWS.map((cfg) => evaluateHand(cfg, p));
  const visibleHandsCount = hands.filter((h) => h.visible).length;

  // Each culinary component settles onto the plate synchronized with its chef's hand gesture,
  // then stays physically anchored on the ceramic plate for all subsequent progress.
  const dishElements: DishElementStates = {
    pureeSwipe: Number(smoothstep(0.19, 0.27, p).toFixed(4)),
    foundationMedallions: Number(smoothstep(0.23, 0.30, p).toFixed(4)),
    glazedLayer: Number(smoothstep(0.39, 0.45, p).toFixed(4)),
    crispyTuiles: Number(smoothstep(0.43, 0.48, p).toFixed(4)),
    herbOilDrops: Number(smoothstep(0.57, 0.63, p).toFixed(4)),
    amberGlaze: Number(smoothstep(0.60, 0.66, p).toFixed(4)),
    pomegranatePearls: Number(smoothstep(0.72, 0.78, p).toFixed(4)),
    microgreens: Number(smoothstep(0.75, 0.83, p).toFixed(4)),
    saffronFinish: Number(smoothstep(0.80, 0.86, p).toFixed(4)),
  };

  const placedElementsCount = Object.values(dishElements).filter((v) => v > 0.05).length;
  const completionGlow = Number(smoothstep(0.86, 0.96, p).toFixed(4));
  const closingOpacity = Number(smoothstep(0.84, 0.95, p).toFixed(4));

  return {
    clampedProgress: Number(p.toFixed(4)),
    activeStageIndex,
    stageProgress,
    hands,
    visibleHandsCount,
    dishElements,
    placedElementsCount,
    completionGlow,
    closingOpacity,
  };
}

/** Target normalized progress for jumping directly to one of the 6 stages. */
export function getProgressForPlateStage(stageIndex: number): number {
  const safe = Math.min(PLATE_STAGES.length - 1, Math.max(0, Math.round(stageIndex)));
  return PLATE_STAGES[safe]!.targetProgress;
}
