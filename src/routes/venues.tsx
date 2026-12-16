import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site";
import { VenuesDestinationsSection } from "@/components/venues/VenuesDestinationsSection";
import { VenuesEmpanelledSection } from "@/components/venues/VenuesEmpanelledSection";
import { VenuesFinalCta } from "@/components/venues/VenuesFinalCta";
import { VenuesHero } from "@/components/venues/VenuesHero";
import { VenuesHotelsSection } from "@/components/venues/VenuesHotelsSection";
import { VenuesOtherLocationsSection } from "@/components/venues/VenuesOtherLocationsSection";
import { VenuesPartnershipsSection } from "@/components/venues/VenuesPartnershipsSection";

export const Route = createFileRoute("/venues")({
  head: () => ({
    meta: [
      { title: "Venues | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Explore Diamond Hospitality's four empanelled venues in Mumbai and Thane, selected five-star hotel settings, historical catering locations and destination cities across India.",
      },
      { property: "og:title", content: "Venues | Diamond Hospitality" },
      {
        property: "og:description",
        content: "The right place changes the occasion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VenuesPage,
});

function VenuesPage() {
  return (
    <main className="internal-page bg-ivory text-ink">
      <SiteHeader internal />
      <VenuesHero />
      <VenuesEmpanelledSection />
      <VenuesPartnershipsSection />
      <VenuesHotelsSection />
      <VenuesOtherLocationsSection />
      <VenuesDestinationsSection />
      <VenuesFinalCta />
      <SiteFooter internal />
    </main>
  );
}
