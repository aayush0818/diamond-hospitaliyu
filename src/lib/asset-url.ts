const LOVABLE_ASSET_ORIGIN = "https://f3bdf38d-972d-41d7-8037-48bc1fedbf33.lovableproject.com";

export function assetUrl(path: string) {
  return path.startsWith("/__l5e/assets-v1/") ? `${LOVABLE_ASSET_ORIGIN}${path}` : path;
}