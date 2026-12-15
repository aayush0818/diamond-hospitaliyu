/**
 * Pure, decoupled physics, typography choreography, and editorial menu helpers
 * powering Diamond Hospitality's "Slow Web" Awwwards-tier motion language.
 */

export interface MagneticOffset {
  x: number;
  y: number;
}

/**
 * Computes a damped, clamped magnetic pull vector from pointer position
 * relative to a control's bounding box. Never exceeds `maxOffsetPx`.
 */
export function computeMagneticOffset(
  pointerX: number,
  pointerY: number,
  rect: { left: number; top: number; width: number; height: number },
  strength = 0.24,
  maxOffsetPx = 10,
): MagneticOffset {
  if (rect.width <= 0 || rect.height <= 0 || maxOffsetPx <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const rawX = (pointerX - centerX) * strength;
  const rawY = (pointerY - centerY) * strength;

  const clamp = (val: number) => Math.max(-maxOffsetPx, Math.min(maxOffsetPx, val));
  return {
    x: Number(clamp(rawX).toFixed(2)),
    y: Number(clamp(rawY).toFixed(2)),
  };
}

/**
 * Splits a display headline into balanced editorial lines so masked
 * line-by-line reveals never break mid-word or produce lopsided orphans.
 */
export function splitEditorialLines(text: string, maxCharsPerLine = 26): string[] {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (!normalized) return [];

  if (text.includes("\n")) {
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }

  const words = normalized.split(" ");
  if (words.length <= 2 || normalized.length <= maxCharsPerLine) {
    return [normalized];
  }

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  // Prevent a single tiny orphan word on the last line when rebalancing is cleaner.
  if (lines.length >= 2) {
    const last = lines[lines.length - 1]!;
    const prev = lines[lines.length - 2]!;
    const prevWords = prev.split(" ");
    if (last.split(" ").length === 1 && last.length <= 8 && prevWords.length >= 3) {
      const moved = prevWords.pop()!;
      lines[lines.length - 2] = prevWords.join(" ");
      lines[lines.length - 1] = `${moved} ${last}`;
    }
  }

  return lines;
}

/**
 * Maps a pathname to a concise chapter label displayed momentarily inside
 * the cinematic route transition veil.
 */
export function getRouteCurtainLabel(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "Diamond Hospitality";
  if (clean === "/house") return "The House";
  if (clean === "/menu") return "The Menu";
  if (clean === "/diamond-experience" || clean === "/experience") return "The Experience";
  if (clean === "/venues") return "Venues";
  if (clean === "/gallery") return "Gallery";
  if (clean === "/sweets") return "Diamond Sweets";
  if (clean === "/contact") return "Begin Your Event";
  if (clean === "/events") return "Events";
  if (clean.startsWith("/events/")) {
    const parts = clean.split("/").filter(Boolean);
    const tail = parts[parts.length - 1] ?? "Events";
    return tail
      .split("-")
      .map((segment) => (segment ? segment[0]!.toUpperCase() + segment.slice(1) : ""))
      .join(" ");
  }
  return "Diamond Hospitality";
}

export interface EditorialMenuDestination {
  number: string;
  label: string;
  to:
    | "/house"
    | "/menu"
    | "/events"
    | "/diamond-experience"
    | "/venues"
    | "/gallery"
    | "/sweets"
    | "/contact";
  caption: string;
  previewImage: string;
  previewAlt: string;
}

/**
 * Ordered primary navigation chapters with curated preview photography
 * for the full-screen editorial menu overlay.
 */
export const EDITORIAL_MENU_DESTINATIONS: readonly EditorialMenuDestination[] = [
  {
    number: "01",
    label: "The House",
    to: "/house",
    caption: "Four decades of family-led pure vegetarian hospitality.",
    previewImage: "/images/diamond/official/thematic-events/chandelier-pavilion-dining.webp",
    previewAlt: "Chandelier-lit pavilion dining by Diamond Hospitality",
  },
  {
    number: "02",
    label: "The Menu",
    to: "/menu",
    caption: "Regional Indian heritage, global kitchens, and bespoke thematic tables.",
    previewImage: "/images/diamond/official/food/artisan-mithai-platter.webp",
    previewAlt: "Artisan vegetarian culinary presentation by Diamond Hospitality",
  },
  {
    number: "03",
    label: "Events",
    to: "/events",
    caption: "Weddings, corporate summits, private dinners, and destination gatherings.",
    previewImage: "/assets/aistudio/image_c36b1034.png",
    previewAlt: "Wedding pavilion celebration curated by Diamond Hospitality",
  },
  {
    number: "04",
    label: "The Experience",
    to: "/diamond-experience",
    caption: "Six stages of composed service and the six senses of hospitality.",
    previewImage: "/assets/aistudio/image_0ad0ac3d.png",
    previewAlt: "Candlelit evening dining table and live catering counters",
  },
  {
    number: "05",
    label: "Venues",
    to: "/venues",
    caption: "Trusted kitchens across Mumbai's landmark properties and destination palaces.",
    previewImage: "/assets/aistudio/image_147fcc2c.png",
    previewAlt: "Destination lakeside mandap overlooking water and hills",
  },
  {
    number: "06",
    label: "Gallery",
    to: "/gallery",
    caption: "An archive of tables, live stations, and quiet details.",
    previewImage: "/assets/aistudio/image_4802a604.png",
    previewAlt: "Grand draped ballroom banquet hosted by Diamond Hospitality",
  },
  {
    number: "07",
    label: "Diamond Sweets",
    to: "/sweets",
    caption: "Handcrafted mithai, festive hampers, and heirloom confections.",
    previewImage: "/images/diamond/official/food/delightful-rasmalai.webp",
    previewAlt: "Handcrafted saffron pistachio rasmalai by Diamond Sweets",
  },
] as const;
