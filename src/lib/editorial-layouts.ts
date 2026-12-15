/**
 * Pure decoupled helpers for Diamond Hospitality's Split Navigation (Navigation 13)
 * and Awwwards-style asymmetric editorial magazine spread layouts.
 */

export interface SplitNavLink {
  readonly label: string;
  readonly to:
    | "/house"
    | "/menu"
    | "/events"
    | "/diamond-experience"
    | "/venues"
    | "/sweets"
    | "/gallery";
  readonly hasDropdown?: boolean;
}

/** Balanced split navigation framing the centered Diamond crest (4 left | crest | 3 right + Inquire). */
export const SPLIT_NAV_LEFT_LINKS: readonly SplitNavLink[] = [
  { label: "The House", to: "/house" },
  { label: "Menu", to: "/menu" },
  { label: "Events", to: "/events", hasDropdown: true },
  { label: "Experience", to: "/diamond-experience" },
] as const;

export const SPLIT_NAV_RIGHT_LINKS: readonly SplitNavLink[] = [
  { label: "Venues", to: "/venues" },
  { label: "Diamond Sweets", to: "/sweets" },
  { label: "Gallery", to: "/gallery" },
] as const;

export type EditorialSpreadVariant = "cinema-wide" | "portrait-left" | "portrait-right";

/**
 * Returns an alternating magazine spread layout for sequential editorial items
 * (occasions, travel pillars) so pages read like a curated monograph rather than
 * a uniform card grid.
 */
export function getOccasionSpreadVariant(index: number): EditorialSpreadVariant {
  const mod = ((index % 3) + 3) % 3;
  if (mod === 0) return "cinema-wide";
  if (mod === 1) return "portrait-left";
  return "portrait-right";
}

export interface DishSpreadSlot {
  readonly colSpanClass: string;
  readonly aspectClass: string;
  readonly offsetClass: string;
}

/**
 * Computes an asymmetric 12-column editorial spread slot for tasting-menu dishes
 * and culinary contact sheets:
 *   Pair 0 (even pair): [7 cols 16:10 wide, 5 cols 4:5 portrait offset down]
 *   Pair 1 (odd pair):  [5 cols 4:5 portrait, 7 cols 16:10 wide offset subtly]
 * If the final item stands alone (odd count), it spans a dramatic centered wide plate.
 */
export function getEditorialPlateSlot(index: number, total: number): DishSpreadSlot {
  const safeTotal = Math.max(1, total);
  const safeIdx = Math.max(0, Math.min(index, safeTotal - 1));

  // Lone trailing item on an odd-length list becomes a wide panoramic anchor.
  if (safeTotal % 2 === 1 && safeIdx === safeTotal - 1) {
    return {
      colSpanClass: "lg:col-span-10 lg:col-start-2",
      aspectClass: "aspect-[16/9]",
      offsetClass: "",
    };
  }

  const pairIndex = Math.floor(safeIdx / 2);
  const isFirstInPair = safeIdx % 2 === 0;
  const isEvenPair = pairIndex % 2 === 0;

  if (isEvenPair) {
    return isFirstInPair
      ? {
          colSpanClass: "lg:col-span-7",
          aspectClass: "aspect-[16/10]",
          offsetClass: "",
        }
      : {
          colSpanClass: "lg:col-span-5",
          aspectClass: "aspect-[4/5]",
          offsetClass: "lg:mt-16",
        };
  }

  return isFirstInPair
    ? {
        colSpanClass: "lg:col-span-5",
        aspectClass: "aspect-[4/5]",
        offsetClass: "",
      }
    : {
        colSpanClass: "lg:col-span-7",
        aspectClass: "aspect-[16/10]",
        offsetClass: "lg:mt-12",
      };
}

export interface EditorialIndexState {
  readonly index: number;
  readonly counterLabel: string;
  readonly progressPercent: number;
}

/**
 * Safe clamped index + formatted editorial counter (`02 / 06`) for interactive
 * sticky showcase lists.
 */
export function getEditorialIndexState(activeIndex: number, total: number): EditorialIndexState {
  const safeTotal = Math.max(1, total);
  const clamped = Math.max(0, Math.min(safeTotal - 1, Math.floor(activeIndex)));
  const currentNum = String(clamped + 1).padStart(2, "0");
  const totalNum = String(safeTotal).padStart(2, "0");

  return {
    index: clamped,
    counterLabel: `${currentNum} / ${totalNum}`,
    progressPercent: Math.round(((clamped + 1) / safeTotal) * 100),
  };
}

export interface ManifestoWordToken {
  readonly word: string;
  readonly globalIndex: number;
  readonly paragraphIndex: number;
}

/**
 * Splits editorial manifesto paragraphs into deterministically indexed word tokens
 * so scroll-driven writing animations stay synchronized across multi-paragraph prose.
 */
export function tokenizeManifestoParagraphs(
  paragraphs: readonly string[],
): readonly (readonly ManifestoWordToken[])[] {
  let cursor = 0;
  return paragraphs.map((paragraph, paragraphIndex) =>
    paragraph
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => {
        const token: ManifestoWordToken = {
          word,
          globalIndex: cursor,
          paragraphIndex,
        };
        cursor += 1;
        return token;
      }),
  );
}

export interface WrittenWordVisualState {
  /** Normalized 0..1 ink intensity for the word (0 = unwritten etched ghost, 1 = fully written). */
  readonly reveal: number;
  /** True when the word is currently at the active ink-writing frontier. */
  readonly isWritingEdge: boolean;
}

/**
 * Computes the reveal intensity and active writing-edge state of a word at `wordIndex`
 * inside a `totalWords` sequence for a normalized scroll progress `progress` in [0, 1].
 */
export function computeWrittenWordState(
  progress: number,
  wordIndex: number,
  totalWords: number,
): WrittenWordVisualState {
  const safeTotal = Math.max(1, totalWords);
  const safeIndex = Math.max(0, Math.min(safeTotal - 1, wordIndex));
  const clamped = Math.max(0, Math.min(1, progress));

  // Reserve a small lead-in (0.04) and gentle settle tail (0.94) so the first words
  // begin writing immediately as the reader enters and finish cleanly before unpinning.
  const activeSpan = 0.9;
  const wordWindow = Math.max(0.055, (activeSpan / safeTotal) * 2.2);
  const start = 0.04 + (safeIndex / safeTotal) * (activeSpan - wordWindow * 0.45);
  const end = start + wordWindow;

  const raw = (clamped - start) / Math.max(0.0001, end - start);
  const reveal = Math.max(0, Math.min(1, raw));
  const isWritingEdge = reveal > 0.06 && reveal < 0.92;

  return { reveal, isWritingEdge };
}

