import { createFileRoute } from "@tanstack/react-router";
import { ExperienceDifferentiatorsSection } from "@/components/experience/ExperienceDifferentiatorsSection";
import { ExperienceFlowSection } from "@/components/experience/ExperienceFlowSection";
import { ExperienceHero } from "@/components/experience/ExperienceHero";
import { ExperienceSensesSection } from "@/components/experience/ExperienceSensesSection";
import { ExperienceSixthSenseSection } from "@/components/experience/ExperienceSixthSenseSection";
import { SiteFooter, SiteHeader } from "@/components/site";

export const Route = createFileRoute("/diamond-experience")({
  head: () => ({
    meta: [
      { title: "The Experience | Diamond Hospitality" },
      {
        name: "description",
        content:
          "The work behind the moment: six stages of continuous service, seven Diamond differentiators, and the five senses leading to the sixth.",
      },
      { property: "og:title", content: "The Experience | Diamond Hospitality" },
      { property: "og:description", content: "The work behind the moment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <main className="internal-page overflow-x-clip bg-linen text-ink">
      <SiteHeader internal />
      <ExperienceHero />
      <ExperienceFlowSection />
      <ExperienceDifferentiatorsSection />
      <ExperienceSensesSection />
      <ExperienceSixthSenseSection />
      <SiteFooter internal />
    </main>
  );
}
