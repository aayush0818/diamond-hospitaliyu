import { createFileRoute } from "@tanstack/react-router";
import { EventsLandingView } from "@/components/events/EventsLandingView";
import { SiteFooter, SiteHeader } from "@/components/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Pure vegetarian hospitality for weddings, corporate gatherings, private celebrations, community occasions, large-scale events and destinations.",
      },
      { property: "og:title", content: "Events | Diamond Hospitality" },
      {
        property: "og:description",
        content: "Every occasion has its own way of bringing people together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <main className="internal-page overflow-x-clip bg-ivory text-ink">
      <SiteHeader internal />
      <EventsLandingView />
      <SiteFooter internal />
    </main>
  );
}
