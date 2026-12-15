import { createFileRoute } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import {
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
  ScrollWrittenManifesto,
} from "@/components/framer-motion-primitives";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/asset-url";
import { SiteFooter, SiteHeader } from "@/components/site";
import { ClosingPlan, Heading, PageOpening } from "@/components/internal";
import { HouseLegacy } from "@/components/house-legacy";
import { HouseFourDs } from "@/components/house-four-ds";
import { HouseCommunity } from "@/components/house-community";
import { familyStory, founderProfiles } from "@/lib/house-story";

export const Route = createFileRoute("/house")({
  head: () => ({
    meta: [
      { title: "The House | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Built on food, kept by family: the history, principles, and community record of Diamond Hospitality since 1981.",
      },
      { property: "og:title", content: "The House | Diamond Hospitality" },
      { property: "og:description", content: "Built on food. Kept by family." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HousePage,
});

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const HOUSE_ABOUT_CONCISE = [
  "In 1981, Diamond began in a small Matunga kitchen cooking for ten guests. Over forty-five years later, the rooms and scale have grown — yet the food, the discipline, and the family standing behind every table remain the same.",
] as const;

function HousePage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />
      <PageOpening
        eyebrow="The House · Since 1981"
        lines={["Built on food.", "Kept by family."]}
        mobile={["Built on food.", "Kept by family."]}
        image="/images/diamond/official/thematic-events/candlelit-citrus-lantern-table.webp"
        alt="Warm candlelit Diamond Hospitality dining table with pierced brass lanterns and seasonal florals"
        intro="Four decades of vegetarian craft — shaped in Mumbai kitchens and trusted across generations."
        coordinates="MUMBAI · SINCE 1981"
      />
      <AboutDiamond />
      <HouseLegacy />
      <FamilyContinues />
      <HouseFourDs />
      <HouseCommunity />
      <ClosingPlan lines={["Let’s plan", "your gathering."]} />
      <SiteFooter />
    </main>
  );
}

function AboutDiamond() {
  return (
    <ScrollWrittenManifesto
      testId="house-about-manifesto"
      eyebrow="About Diamond"
      paragraphs={HOUSE_ABOUT_CONCISE}
      signature="Matunga, 1981 — Present"
      tone="light"
      mode="pinned"
      align="center"
      bold
      showMetaHeader={false}
    />
  );
}

function FamilyContinues() {
  return (
    <section
      data-header-theme="dark"
      data-house-founders=""
      className="border-t border-ivory/10 bg-ink py-20 text-ivory md:py-28"
    >
      <div className="editorial-grid">
        <LuxuryReveal className="grid gap-6 border-b border-ivory/14 pb-10 lg:grid-cols-12 lg:items-end lg:pb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-7 bg-gold/70" />
              <p className="eyebrow text-gold">The Family</p>
            </div>
            <Heading className="mt-4" animate={false} lines={["Three names.", "One house."]} />
          </div>
          <p className="t-body text-ivory/72 lg:col-span-4 lg:col-start-9">{familyStory}</p>
        </LuxuryReveal>

        <LuxuryStagger className="mt-12 grid gap-x-8 gap-y-12 md:mt-16 lg:grid-cols-3">
          {founderProfiles.map((profile, i) => {
            const indexNum = String(i + 1).padStart(2, "0");
            const initials = getInitials(profile.name);
            return (
              <LuxuryStaggerItem key={profile.name}>
                <article
                  data-founder={profile.name}
                  className="group flex h-full min-w-0 flex-col border-t border-ivory/18 pt-6"
                >
                  {profile.portrait ? (
                    <div className="ih-hover relative aspect-[4/5] overflow-hidden bg-ink">
                      <img
                        src={assetUrl(profile.portrait)}
                        alt={profile.name}
                        loading="lazy"
                        className="editorial-photo absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="relative flex aspect-[5/4] flex-col justify-between border border-ivory/14 bg-ivory/[0.025] p-6 transition-colors duration-500 group-hover:border-gold/40">
                      <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-ivory/45">
                        <span className="t-num text-gold">{indexNum}</span>
                        <span>HOUSE OF DIAMOND</span>
                      </div>

                      <div className="my-auto flex items-center justify-center py-6">
                        <span
                          aria-hidden="true"
                          className="font-display select-none text-[clamp(3.2rem,5vw,4.6rem)] font-normal not-italic leading-none tracking-[0.06em] text-ivory/85 transition-colors duration-500 group-hover:text-gold"
                        >
                          {initials}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-ivory/12 pt-3 text-[10px] uppercase tracking-[0.16em] text-ivory/45">
                        <span>{profile.designation}</span>
                        <span>Portrait pending</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-1 flex-col">
                    <p className="t-num text-gold">
                      {indexNum} / {profile.designation}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.7rem,2.2vw,2.15rem)] font-normal not-italic text-ivory">
                      {profile.name}
                    </h3>
                    <p
                      className={`t-body mt-3 ${profile.biography ? "text-ivory/76" : "text-ivory/48"}`}
                    >
                      {profile.biography ?? "Individual biography awaiting approval."}
                    </p>
                    {profile.linkedin ? (
                      <Button
                        asChild
                        variant="link"
                        className="mt-6 h-auto justify-start rounded-none p-0 text-gold"
                      >
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin aria-hidden="true" />
                          Connect on LinkedIn
                        </a>
                      </Button>
                    ) : (
                      <p className="mt-auto flex items-center gap-2.5 pt-6 text-[11px] uppercase tracking-[0.14em] text-ivory/42">
                        <Linkedin aria-hidden="true" className="size-3.5 shrink-0 text-gold/60" />
                        <span>LinkedIn profile pending</span>
                      </p>
                    )}
                  </div>
                </article>
              </LuxuryStaggerItem>
            );
          })}
        </LuxuryStagger>
      </div>
    </section>
  );
}
