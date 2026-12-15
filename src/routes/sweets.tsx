import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  EditorialMediaPlate,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
  UnifiedInternalHero,
} from "@/components/framer-motion-primitives";
import { ClosingPlan } from "@/components/internal";
import { SiteFooter, SiteHeader } from "@/components/site";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";

const SWEET_AFFAIR_PILLARS = [
  {
    number: "01",
    title: "The Keepsake Box",
    subtitle: "Collector Festive Edition",
    note: "Designed to be kept long after the season concludes.",
    description:
      "Every annual edition of Diamond Sweet Affair arrives in bespoke botanical-embossed boxes paired with a ceremonial festive diya and refined ribbon detailing.",
    image: DRIVE_PHOTOS.sweetAffair2025Boxes,
    alt: "Embossed Diamond Sweet Affair collector keepsake gift boxes arranged for the festive edition",
  },
  {
    number: "02",
    title: "Small-Batch Nut Mithai",
    subtitle: "Hand-Finished Confectionery",
    note: "Roasted nuts, Kashmiri saffron, and balanced sweetness.",
    description:
      "Prepared exclusively for the festive window in measured batches — pairing hand-selected pistachios, almonds, dark cocoa, and pure saffron with clean, delicate sweetness.",
    image: DRIVE_PHOTOS.sweetAffairNutMithai,
    alt: "Diamond Sweet Affair handcrafted roasted-nut and dark-cocoa festive mithai assortment",
  },
  {
    number: "03",
    title: "Festive Gifting Editions",
    subtitle: "Personal & Corporate Releases",
    note: "Curated for family tables and thoughtful festive gestures.",
    description:
      "Offered in curated box formats for intimate family visits, milestone Diwali exchanges, and bespoke corporate gifting across Mumbai and beyond.",
    image: "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp",
    alt: "Bespoke festive mithai hampers styled with botanical floral accents for family and corporate gifting",
  },
] as const;

const SWEET_AFFAIR_HIGHLIGHTS = [
  {
    number: "01",
    label: "ANNUAL RELEASE",
    detail:
      "Released exclusively once a year during Diwali and the festive calendar — never mass-produced or stocked year-round.",
  },
  {
    number: "02",
    label: "PURE INGREDIENTS",
    detail:
      "100% pure vegetarian confections crafted in Diamond’s Mumbai kitchens using roasted nuts, pure ghee, saffron, and zero shortcuts.",
  },
  {
    number: "03",
    label: "BESPOKE EDITIONS",
    detail:
      "Custom family monograms, ribbon finishes, and coordinated multi-box allocations for personal and corporate festive lists.",
  },
] as const;

export const Route = createFileRoute("/sweets")({
  head: () => ({
    meta: [
      { title: "Diamond Sweet Affair | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Diamond Sweet Affair — a festive-only keepsake collection pairing small-batch dry-fruit mithai with collector gift boxes and ceremonial diyas.",
      },
      { property: "og:title", content: "Diamond Sweet Affair | Diamond Hospitality" },
      {
        property: "og:description",
        content:
          "Released once a year for Diwali and the festive calendar by Diamond Hospitality.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SweetsPage,
});

function SweetsPage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />

      {/* 01 · DIAMOND SWEET AFFAIR FULL-BLEED HERO */}
      <UnifiedInternalHero
        testId="sweets-hero"
        eyebrow="DIAMOND SWEET AFFAIR"
        headlineLines={["A festive-only", "keepsake collection."]}
        lead="Released once a year for Diwali and the festive calendar — pairing small-batch dry-fruit mithai with heirloom keepsake boxes and ceremonial diyas."
        imageSrc="/images/diamond/official/gifting/diamond-sweet-affair-collection.webp"
        imageAlt="Official Diamond Sweet Affair collection of crimson, olive-gold, and indigo keepsake gift boxes arranged on champagne silk"
        imageObjectPosition="50% 48%"
        actions={
          <MagneticControl>
            <Link
              to="/contact"
              search={{ occasion: "Diamond Sweet Affair" }}
              className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
            >
              <span>Pre-book your festive edition</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticControl>
        }
      />

      {/* 02 · THE STORY OF DIAMOND SWEET AFFAIR (WARM LINEN EDITORIAL SPREAD) */}
      <section
        id="sweet-affair-story"
        data-header-theme="light"
        data-testid="sweet-affair-story"
        className="scroll-mt-24 border-t border-ink/10 bg-linen py-24 text-ink md:py-32"
      >
        <div className="editorial-grid grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <LuxuryReveal y={14}>
              <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                <span aria-hidden="true" className="h-px w-8 bg-antique-gold/75" />
                <span>SEASONAL COLLECTOR EDITION</span>
              </p>
            </LuxuryReveal>
            <MaskedEditorialLines
              as="h2"
              text="Crafted for the season of light and gifting."
              maxCharsPerLine={24}
              className="t-h2 mt-4 text-balance text-ink"
            />
            <LuxuryReveal delay={0.1}>
              <p className="t-body mt-6 text-ink/74">
                Diamond Sweet Affair is our annual festive expression — conceived with the same
                discipline and warmth that guide every Diamond celebration. Each edition is created
                exclusively for the Diwali calendar in limited allocations.
              </p>
              <p className="t-body mt-4 text-ink/74">
                From the tactile weight of the collector keepsake box to the freshness of every
                hand-finished confection inside, every detail is shaped to feel personal when handed
                across a family table or corporate desk.
              </p>
            </LuxuryReveal>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            <EditorialMediaPlate
              src="/images/diamond/official/gifting/diamond-sweet-affair-2026-box.webp"
              alt="Diamond Sweet Affair botanical olive-gold keepsake box opened on champagne silk revealing mithai and a ceremonial diya"
              aspectClass="aspect-[4/5]"
              figureCode="FIG. 01"
              caption="Collector Boxes"
              metaRight="FESTIVE RELEASE"
            />
            <EditorialMediaPlate
              src="/images/diamond/official/food/artisan-mithai-platter.webp"
              alt="Saffron-pomegranate barfi and chocolate-nut artisan mithai platter styled beside a Diamond card"
              aspectClass="aspect-[4/5]"
              figureCode="FIG. 02"
              caption="Small-Batch Mithai"
              metaRight="MUMBAI KITCHENS"
              delay={0.08}
            />
          </div>
        </div>
      </section>

      {/* 03 · INSIDE EVERY EDITION (THREE SIGNATURE PLATES ON IVORY) */}
      <section
        id="sweets-collections"
        data-header-theme="light"
        data-testid="sweets-collections"
        className="scroll-mt-24 border-t border-ink/10 bg-ivory py-24 text-ink md:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <LuxuryReveal y={12}>
                <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                  <span aria-hidden="true" className="h-px w-8 bg-antique-gold/70" />
                  <span>INSIDE DIAMOND SWEET AFFAIR</span>
                </p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text="Made to be given. Made to linger."
                maxCharsPerLine={26}
                className="t-h2 mt-4 text-balance text-ink"
              />
            </div>
            <p className="t-body text-ink/70 lg:col-span-5 lg:col-start-8">
              Every box brings together heirloom packaging, hand-roasted dry-fruit mithai, and
              ceremonial touches curated exclusively for the festive season.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            {SWEET_AFFAIR_PILLARS.map((item, idx) => (
              <article
                key={item.number}
                className="group flex flex-col border border-antique-gold/30 bg-linen/60 p-4 md:p-5"
              >
                <EditorialMediaPlate
                  src={item.image}
                  alt={item.alt}
                  aspectClass="aspect-[4/5]"
                  figureCode={`FIG. ${item.number}`}
                  caption={item.subtitle}
                  delay={idx * 0.08}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="mt-6 flex flex-1 flex-col">
                  <h3 className="t-h3 text-ink">{item.title}</h3>
                  <p className="font-display !italic mt-2 text-lg leading-snug text-antique-gold">
                    {item.note}
                  </p>
                  <p className="t-body mt-3 text-ink/72">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · SEASONAL PRE-BOOKING & ALLOCATION DOSSIER (DARK OBSIDIAN) */}
      <section
        data-header-theme="dark"
        className="border-t border-ivory/15 bg-ink py-24 text-ivory md:py-32"
      >
        <div className="editorial-grid grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:col-span-5">
            <p className="eyebrow inline-flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>PRE-BOOKING & ALLOCATIONS</span>
            </p>

            <MaskedEditorialLines
              as="h2"
              text="Reserve ahead of the festive calendar."
              maxCharsPerLine={24}
              className="t-h2 mt-5 text-balance text-ivory"
            />

            <p className="t-body mt-6 text-ivory/76">
              Because every batch of Diamond Sweet Affair is prepared fresh in limited quantities,
              early conversations allow our team to coordinate bespoke family boxes, corporate
              gifting volumes, and scheduled Mumbai deliveries smoothly.
            </p>

            <div className="mt-9">
              <MagneticControl>
                <Link
                  to="/contact"
                  search={{ occasion: "Diamond Sweet Affair" }}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
                >
                  <span>Enquire for festive editions</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>
            </div>
          </LuxuryReveal>

          <div className="border-t border-ivory/15 lg:col-span-6 lg:col-start-7">
            {SWEET_AFFAIR_HIGHLIGHTS.map((item) => (
              <div
                key={item.number}
                className="grid gap-3 border-b border-ivory/15 py-7 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="t-num text-xs text-gold">{item.number}</span>
                  <span className="eyebrow text-ivory">{item.label}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-ivory/72 sm:col-span-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingPlan lines={["Reserve your", "festive edition."]} />
      <SiteFooter />
    </main>
  );
}
