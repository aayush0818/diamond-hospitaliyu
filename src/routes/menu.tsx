import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site";
import { MenuHero } from "@/components/menu/MenuHero";
import { ThematicMenusSection } from "@/components/menu/ThematicMenusSection";
import { CuisineCollectionSection } from "@/components/menu/CuisineCollectionSection";
import { OnePlateSection } from "@/components/menu/OnePlateSection";
import { MenuClosingSection } from "@/components/menu/MenuClosingSection";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Explore eleven thematic culinary worlds, ten curated cuisines, and the craft behind every plate at Diamond Hospitality.",
      },
      { property: "og:title", content: "Menu | Diamond Hospitality" },
      { property: "og:description", content: "Pure vegetarian craft. Unbound by cuisine." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />
      <MenuHero />
      <CuisineCollectionSection />
      <ThematicMenusSection />
      <OnePlateSection />
      <MenuClosingSection />
      <SiteFooter />
    </main>
  );
}
