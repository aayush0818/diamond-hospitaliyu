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
        imageSrc={DRIVE_PHOTOS.redRoseCandelabraBanquet}
        imageAlt="Candlelit evening celebration banquet lined with gilded candelabras, deep crimson roses and crystal glassware by Diamond Hospitality"
        imageObjectPosition="50% 46%"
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
      className="border-t border-ivory/15 bg-ink py-20 text-ivory md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        <LuxuryReveal className="grid gap-8 border-b border-ivory/15 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">The Family · Leadership</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              lines={["A family legacy,", "carried forward"]}
              className="t-h2 mt-5 text-ivory"
            />
          </div>
          <p className="t-body text-ivory/75 lg:col-span-4 lg:col-start-9">{familyStory}</p>
        </LuxuryReveal>

        {/* Asymmetrical editorial spreads: 4:5 portrait/monogram frame with gold hairline border offset against multi-column narrative copy */}
        <div className="divide-y divide-ivory/15">
          {founderProfiles.map((profile, i) => {
            const indexNum = String(i + 1).padStart(2, "0");
            const initials = getInitials(profile.name);
            const reverseSpread = i % 2 === 1;

            return (
              <LuxuryReveal
                key={profile.name}
                delay={i * 0.05}
                className="py-14 first:pt-12 last:pb-2 md:py-20"
              >
                <article
                  data-founder={profile.name}
                  className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                >
                  {/* 4:5 Portrait or dignified typographic monogram plate with gold hairline framing */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseSpread ? "lg:order-2 lg:col-start-8" : "lg:order-1 lg:col-start-1"
                    }`}
                  >
                    {profile.portrait ? (
                      <div className="border border-gold/30 p-3">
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
                      <div className="relative flex aspect-[4/5] flex-col justify-between border border-gold/30 bg-ivory/[0.025] p-7 transition-colors duration-500 group-hover:border-gold/55 md:p-9">
                        <div className="flex items-center justify-between border-b border-ivory/15 pb-4 text-[10.5px] uppercase tracking-[0.18em] text-ivory/50">
                          <span className="t-num text-gold">PLATE {indexNum}</span>
                          <span>HOUSE OF DIAMOND</span>
                        </div>

                        <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
                          <span
                            aria-hidden="true"
                            className="font-display select-none text-[clamp(4rem,6.4vw,6rem)] font-normal not-italic leading-none tracking-[0.06em] text-ivory/85 transition-colors duration-500 group-hover:text-gold"
                          >
                            {initials}
                          </span>
                          <span
                            aria-hidden="true"
                            className="mt-5 h-px w-10 bg-gold/45"
                          />
                        </div>

                        <div className="flex items-center justify-between border-t border-ivory/15 pt-4 text-[10.5px] uppercase tracking-[0.16em] text-ivory/48">
                          <span>{profile.designation}</span>
                          <span>Portrait pending</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Offset multi-column editorial narrative with oversized display index */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseSpread ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-7"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-6 border-b border-ivory/15 pb-6">
                      <span
                        aria-hidden="true"
                        className="font-display t-num select-none text-[clamp(3.75rem,6vw,5.75rem)] leading-[0.82] tracking-[-0.03em] text-gold/30"
                      >
                        {indexNum}
                      </span>
                      <p className="eyebrow text-right text-gold">{profile.designation}</p>
                    </div>

                    <h3 className="t-h2 mt-7 text-ivory">{profile.name}</h3>

                    <div className="mt-6 grid gap-6 sm:grid-cols-12">
                      <p
                        className={`t-body sm:col-span-10 ${
                          profile.biography ? "text-ivory/80" : "text-ivory/50"
                        }`}
                      >
                        {profile.biography ?? "Individual biography awaiting approval."}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-ivory/15 pt-6">
                      {profile.linkedin ? (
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
                      ) : (
                        <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.15em] text-ivory/45">
                          <Linkedin aria-hidden="true" className="size-3.5 shrink-0 text-gold/65" />
                          <span>LinkedIn profile pending</span>
                        </p>
                      )}
                    </div>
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
