import { createFileRoute } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import {
  EditorialMediaPlate,
  LuxuryReveal,
  MaskedEditorialLines,
  ScrollWrittenManifesto,
  UnifiedInternalHero,
} from "@/components/framer-motion-primitives";
import { ClosingPlan } from "@/components/internal";
import { HouseCommunity } from "@/components/house-community";
import { HouseFourDs } from "@/components/house-four-ds";
import { HouseLegacy } from "@/components/house-legacy";
import { SiteFooter, SiteHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/asset-url";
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

const HOUSE_ABOUT_CONCISE = [
  "In 1981, Diamond began in a small Matunga kitchen cooking for ten guests. Over forty-five years later, the rooms and scale have grown — yet the food, the discipline, and the family standing behind every table remain the same.",
] as const;

function HousePage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />

      <UnifiedInternalHero
        testId="house-hero"
        eyebrow="The House · Since 1981"
        headlineLines={["Four decades of", "bringing people together"]}
        lead="Guided by family, strengthened by trust, and shaped over generations."
        imageSrc="/assets/aistudio/c9fdccf3-50d7-423b-a88b-c283a435621d_8b606607.png"
        imageAlt="Carved teak-and-ivory outdoor garden buffet pavilion tended by Diamond Hospitality under a sprawling canopy tree strung with warm lights, featuring Amritsari Express and Flavours of Punjab counters with golden brass chafers"
        imageObjectPosition="50% 58%"
      />

      <div id="about-diamond" className="scroll-mt-16">
        <AboutDiamond />
      </div>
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
      bold={false}
      showMetaHeader={false}
    />
  );
}

function CrestMark({ romanIndex }: { romanIndex: string }) {
  return (
    <svg
      viewBox="0 0 120 72"
      aria-hidden="true"
      className="h-12 w-20 text-gold/75 transition-colors duration-300 group-hover:text-gold"
      fill="none"
    >
      <circle cx="60" cy="36" r="28" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.9" />
      <circle cx="60" cy="36" r="22" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.7" />
      <polygon
        points="60,18 76,36 60,54 44,36"
        stroke="currentColor"
        strokeOpacity="0.78"
        strokeWidth="1"
      />
      <text
        x="60"
        y="40"
        textAnchor="middle"
        fill="currentColor"
        className="font-display text-[13px] tracking-[0.12em]"
      >
        {romanIndex}
      </text>
    </svg>
  );
}

function FamilyContinues() {
  return (
    <section
      data-header-theme="dark"
      data-house-founders=""
      className="border-t border-ivory/15 bg-ink py-14 text-ivory md:py-24 lg:py-28"
    >
      <div className="editorial-grid">
        <LuxuryReveal className="grid gap-5 border-b border-ivory/15 pb-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">The Family · Stewardship</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              lines={["A family legacy,", "carried forward"]}
              className="t-h2 mt-4 text-balance text-ivory"
            />
          </div>
          <p className="t-body text-ivory/75 lg:col-span-5 lg:col-start-8">{familyStory}</p>
        </LuxuryReveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {founderProfiles.map((profile, i) => {
            const indexNum = String(i + 1).padStart(2, "0");

            return (
              <LuxuryReveal key={profile.name} delay={i * 0.06}>
                <article
                  data-founder={profile.name}
                  className="group flex h-full flex-col justify-between border border-ivory/14 bg-ivory/[0.02] transition-colors duration-300 hover:border-gold/55"
                >
                  {profile.portrait ? (
                    <div className="p-5 pb-0 md:p-6 md:pb-0">
                      <EditorialMediaPlate
                        src={assetUrl(profile.portrait)}
                        alt={profile.name}
                        aspectClass="aspect-[4/5]"
                        tone="dark"
                        figureCode={`FIG. ${indexNum}`}
                        caption={profile.name}
                        metaRight={profile.designation}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between border-b border-ivory/12 bg-ivory/[0.025] px-6 py-6">
                      <div>
                        <span className="t-num block text-[11px] font-medium tracking-[0.18em] text-gold">
                          {indexNum}
                        </span>
                        <span className="mt-1.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-ivory/55">
                          {profile.eraBadge}
                        </span>
                      </div>
                      <CrestMark romanIndex={profile.romanIndex} />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                    <div>
                      <p className="eyebrow text-gold/90">{profile.designation}</p>
                      <h3 className="font-display mt-2.5 text-[clamp(1.6rem,2.1vw,2.05rem)] leading-tight text-ivory">
                        {profile.name}
                      </h3>
                      {profile.biography ? (
                        <p className="t-body mt-3.5 text-ivory/76">{profile.biography}</p>
                      ) : null}
                    </div>

                    {profile.linkedin ? (
                      <div className="mt-5 border-t border-ivory/12 pt-4">
                        <Button
                          asChild
                          variant="link"
                          className="h-auto justify-start rounded-none p-0 text-gold hover:text-ivory"
                        >
                          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin aria-hidden="true" />
                            Connect on LinkedIn
                          </a>
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </article>
              </LuxuryReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
