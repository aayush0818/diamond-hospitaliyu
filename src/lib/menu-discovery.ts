import type { EditorialTabItem } from "@/components/editorial-controls";
import { cuisineCollectionItems, thematicMenuItems } from "@/lib/menu-data";

export type MenuDiscoveryTab = "cuisines" | "themes";

export interface MenuSearchParams {
  tab?: MenuDiscoveryTab | undefined;
}

export function parseMenuSearch(search: Record<string, unknown>): MenuSearchParams {
  const raw = search["tab"];
  if (raw === "themes" || raw === "cuisines") {
    return { tab: raw };
  }
  return {};
}

export type MenuAssetKind = "editorial-illustration" | "culinary-photograph" | "event-photograph";

export function resolveMenuAssetKind(src: string, context: "theme" | "cuisine"): MenuAssetKind {
  if (src.startsWith("/assets/aistudio/") || src.includes("/thematic/")) {
    return "editorial-illustration";
  }
  return context === "theme" ? "event-photograph" : "culinary-photograph";
}

export function getMenuAssetLabel(kind: MenuAssetKind): string {
  if (kind === "editorial-illustration") return "Editorial Illustration";
  if (kind === "event-photograph") return "Event Photograph";
  return "Culinary Photograph";
}

export const MENU_DISCOVERY_TABS: readonly EditorialTabItem[] = [
  {
    id: "cuisines",
    prefix: "01",
    label: "Cuisine Collection",
    countLabel: `(${cuisineCollectionItems.length})`,
  },
  {
    id: "themes",
    prefix: "02",
    label: "Thematic Worlds",
    countLabel: `(${thematicMenuItems.length})`,
  },
] as const;
