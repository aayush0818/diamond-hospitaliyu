/**
 * Pure responsive image helpers for Google Drive hosted assets (`lh3.googleusercontent.com/d/...=w...`)
 * and local bundled WebP/JPG imagery.
 *
 * Rewriting the `=w<N>` query suffix lets browsers fetch 480px–720px assets on phones
 * instead of 1080px+ files across hundreds of gallery and editorial photographs.
 */

export type ResponsiveImagePreset =
  | "hero"
  | "feature"
  | "card"
  | "gallery-tile"
  | "ribbon"
  | "thumb";

const GOOGLE_DRIVE_WIDTH_PATTERN =
  /^(https:\/\/lh3\.googleusercontent\.com\/d\/[A-Za-z0-9_-]+)(?:=w\d+)?$/;

const PRESET_CONFIG: Record<
  ResponsiveImagePreset,
  { widths: readonly number[]; defaultWidth: number; sizes: string }
> = {
  hero: {
    widths: [640, 1080, 1440],
    defaultWidth: 1080,
    sizes: "100vw",
  },
  feature: {
    widths: [480, 800, 1080],
    defaultWidth: 1080,
    sizes: "(max-width: 767px) 92vw, (max-width: 1279px) 52vw, 680px",
  },
  card: {
    widths: [420, 720, 1080],
    defaultWidth: 800,
    sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 48vw, 38vw",
  },
  "gallery-tile": {
    widths: [360, 540, 800],
    defaultWidth: 540,
    sizes: "(max-width: 639px) 48vw, (max-width: 1023px) 32vw, 20vw",
  },
  ribbon: {
    widths: [360, 560, 800],
    defaultWidth: 640,
    sizes: "(max-width: 639px) 68vw, (max-width: 1023px) 42vw, 28vw",
  },
  thumb: {
    widths: [240, 420],
    defaultWidth: 320,
    sizes: "(max-width: 639px) 30vw, 180px",
  },
};

export function isGoogleDriveImageUrl(url: string): boolean {
  return GOOGLE_DRIVE_WIDTH_PATTERN.test(url.trim());
}

export function resizeDriveImageUrl(url: string, width: number): string {
  const trimmed = url.trim();
  const match = GOOGLE_DRIVE_WIDTH_PATTERN.exec(trimmed);
  if (!match) return url;
  const clampedWidth = Math.max(160, Math.min(2000, Math.round(width)));
  return `${match[1]}=w${clampedWidth}`;
}

export function getGalleryTileWidthForColumns(columns: number): number {
  if (columns <= 2) return 480;
  if (columns <= 3) return 600;
  return 720;
}

export interface ResponsiveImageOptions {
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
}

export interface ResponsiveImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  loading: "eager" | "lazy";
  decoding: "async";
  fetchPriority?: "high" | "low" | "auto";
  referrerPolicy?: "no-referrer";
}

export function buildResponsiveImageProps(
  url: string,
  preset: ResponsiveImagePreset = "card",
  options?: ResponsiveImageOptions
): ResponsiveImageProps {
  const base: ResponsiveImageProps = {
    src: url,
    loading: options?.eager ? "eager" : "lazy",
    decoding: "async",
    ...(options?.fetchPriority ? { fetchPriority: options.fetchPriority } : {}),
  };

  if (!isGoogleDriveImageUrl(url)) {
    return base;
  }

  const config = PRESET_CONFIG[preset];
  const src = resizeDriveImageUrl(url, config.defaultWidth);
  const srcSet = config.widths
    .map((width) => `${resizeDriveImageUrl(url, width)} ${width}w`)
    .join(", ");

  return {
    ...base,
    src,
    srcSet,
    sizes: config.sizes,
    referrerPolicy: "no-referrer",
  };
}
