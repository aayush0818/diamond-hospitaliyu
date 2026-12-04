import { CommunityCategoryView } from "@/components/events/categories/CommunityCategoryView";
import { CorporateCategoryView } from "@/components/events/categories/CorporateCategoryView";
import { LargeScaleCategoryView } from "@/components/events/categories/LargeScaleCategoryView";
import { PrivateCategoryView } from "@/components/events/categories/PrivateCategoryView";
import { WeddingsCategoryView } from "@/components/events/categories/WeddingsCategoryView";
import { DestinationsPageView } from "@/components/events/DestinationsPageView";
import type { EventCategoryData } from "@/lib/events-data";

/**
 * Routes each of the six Events categories to its own visually distinct
 * editorial experience (Section 05 A-F) rather than reusing one template.
 */
export function CategoryPageView({ category }: { category: EventCategoryData }) {
  switch (category.slug) {
    case "weddings":
      return <WeddingsCategoryView category={category} />;
    case "corporate":
      return <CorporateCategoryView category={category} />;
    case "private":
      return <PrivateCategoryView category={category} />;
    case "community":
      return <CommunityCategoryView category={category} />;
    case "large-scale":
      return <LargeScaleCategoryView category={category} />;
    case "destinations":
      return <DestinationsPageView category={category} />;
  }
}
