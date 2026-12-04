import { createFileRoute } from "@tanstack/react-router";
import { EventUnifiedTemplate } from "@/components/events/EventUnifiedTemplate";
import { SiteFooter, SiteHeader } from "@/components/site";
import { buildEventsLandingTemplateProps } from "@/lib/events-template-model";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Vegetarian hospitality for weddings, corporate gatherings, private celebrations, community occasions, large-scale events and destinations.",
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
    <main className="overflow-x-clip bg-[#FAF8F3] text-[#252A23]">
      <SiteHeader light />
      <EventUnifiedTemplate key="events-landing" data={buildEventsLandingTemplateProps()} />
      <SiteFooter />
    </main>
  );
}
