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
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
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

      <UnifiedInternalHero
        testId="house-hero"
        eyebrow="The House · Since 1981"
        headlineLines={["Four decades of", "bringing people together"]}
        lead="Guided by family, strengthened by trust, and shaped over generations."
        imageSrc={DRIVE_PHOTOS.forestGrandChandelierBanquet}
        imageAlt="Grand chandelier banquet hall with cascading botanical ceiling canopy, manicured emerald lawn floor and gold-dressed round dining tables by Diamond Hospitality"
        imageObjectPosition="50% 48%"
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
              <p className="eyebrow text-gold">The Family · Leadership</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              lines={["A family legacy,", "carried forward"]}
              className="t-h2 mt-4 text-ivory"
            />
          </div>
          <p className="t-body text-ivory/75 lg:col-span-5 lg:col-start-8">{familyStory}</p>
        </LuxuryReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-12 md:gap-6">
          {founderProfiles.map((profile, i) => {
            const indexNum = String(i + 1).padStart(2, "0");
            const initials = getInitials(profile.name);

            return (
              <LuxuryReveal key={profile.name} delay={i * 0.06}>
                <article
                  data-founder={profile.name}
                  className="group flex h-full flex-col justify-between border border-ivory/14 bg-ivory/[0.025] p-5 transition-colors duration-300 hover:border-gold/50 md:p-7"
                >
                  {profile.portrait ? (
                    <div className="mb-5">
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
                    <div className="flex items-center justify-between border-b border-ivory/12 pb-4">
                      <span
                        aria-hidden="true"
                        className="font-display flex size-12 items-center justify-center border border-gold/40 text-xl tracking-[0.06em] text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                      >
                        {initials}
                      </span>
                      <span className="t-num text-ivory/40">{indexNum}</span>
                    </div>
                  )}

                  <div className="mt-5">
                    <p className="eyebrow text-gold/85">{profile.designation}</p>
                    <h3 className="font-display mt-2 text-[clamp(1.5rem,2vw,2rem)] leading-tight text-ivory">
                      {profile.name}
                    </h3>
                    {profile.biography ? (
                      <p className="t-body mt-3 text-ivory/75">{profile.biography}</p>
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
                </article>
              </LuxuryReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
