import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
import { CuisineCollectionSection } from "@/components/menu/CuisineCollectionSection";
import { MenuClosingSection } from "@/components/menu/MenuClosingSection";
import { MenuHero } from "@/components/menu/MenuHero";
import { OnePlateSection } from "@/components/menu/OnePlateSection";
import { ThematicMenusSection } from "@/components/menu/ThematicMenusSection";
import { SiteFooter, SiteHeader } from "@/components/site";
import { MENU_DISCOVERY_TABS, parseMenuSearch, type MenuDiscoveryTab } from "@/lib/menu-discovery";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>) => parseMenuSearch(search),
  head: () => ({
    meta: [
      { title: "Menu | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Explore 100% pure vegetarian culinary craft across ten curated cuisines, eleven thematic worlds, and dedicated Jain and Satvik kitchens at Diamond Hospitality.",
      },
      { property: "og:title", content: "Menu | Diamond Hospitality" },
      {
        property: "og:description",
        content: "100% pure vegetarian craft. Unbound by cuisine.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const activeTab: MenuDiscoveryTab = search.tab === "themes" ? "themes" : "cuisines";

  const handleSelectTab = (nextId: string) => {
    const nextTab: MenuDiscoveryTab = nextId === "themes" ? "themes" : "cuisines";
    void navigate({
      search: { tab: nextTab },
      replace: true,
      resetScroll: false,
    });
  };

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#thematic-experiences") {
        void navigate({ search: { tab: "themes" }, replace: true, resetScroll: false });
      } else if (window.location.hash === "#cuisine-collection") {
        void navigate({ search: { tab: "cuisines" }, replace: true, resetScroll: false });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [navigate]);

  return (
    <main className="internal-page bg-ivory text-ink">
      <SiteHeader internal />
      <MenuHero />

      {/* Menu Discovery Navigation Bar (?tab=cuisines|themes) */}
      <section
        id="menu-discovery"
        data-header-theme="light"
        aria-label="Menu discovery filter"
        className="border-t border-ink/10 bg-ivory pt-8 text-ink lg:pt-12"
      >
        <div className="editorial-grid flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="eyebrow mb-2 text-ink/55">MENU DISCOVERY · 100% PURE VEGETARIAN</p>
            <SegmentedChapterSelect
              items={MENU_DISCOVERY_TABS}
              activeId={activeTab}
              onSelect={handleSelectTab}
              ariaLabel="Browse menu by cuisines or thematic worlds"
              layoutId="menu-discovery-tab-line"
              tone="light"
            />
          </div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-ink/60 sm:pb-3 sm:text-right">
            Jain &amp; Satvik kitchens on request
          </p>
        </div>
      </section>

      {activeTab === "cuisines" ? (
        <CuisineCollectionSection onSwitchToThemes={() => handleSelectTab("themes")} />
      ) : (
        <ThematicMenusSection onSwitchToCuisines={() => handleSelectTab("cuisines")} />
      )}

      <OnePlateSection />
      <MenuClosingSection />
      <SiteFooter internal />
    </main>
  );
}
