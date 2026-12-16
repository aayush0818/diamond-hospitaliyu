import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { useMemo, useState } from "react";
import {
  EditorialLightbox,
  SegmentedChapterSelect,
  type EditorialTabItem,
  type LightboxImageItem,
} from "@/components/editorial-controls";
import {
  EditorialMediaPlate,
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
  UnifiedInternalHero,
} from "@/components/framer-motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const SWEET_AFFAIR_EXPRESSIONS = [
  {
    id: "collector-box",
    number: "01",
    tabLabel: "Keepsake Box",
    title: "Collector Keepsake Box",
    subtitle: "Seasonal Keepsake Packaging",
    note: "Botanical olive-gold boxes presented with dates, almonds, and a lotus brass diya.",
    description:
      "Featured in our festive collection photography: embossed keepsake boxes arranged beside trays of sixteen chocolate-and-nut confections and ceremonial diya accents.",
    image: "/images/diamond/official/gifting/diamond-sweet-affair-2026-box.webp",
    alt: "Diamond Sweet Affair botanical olive-gold keepsake box beside an opened box of sixteen chocolate-and-roasted-nut confections, dates, almonds, and a brass lotus diya",
  },
  {
    id: "nut-mithai",
    number: "02",
    tabLabel: "Nut Mithai",
    title: "Small-Batch Mithai Selection",
    subtitle: "Pure Vegetarian Confectionery",
    note: "Golden rose-petal confections, rasmalai, and roasted dry-fruit mithai.",
    description:
      "Prepared as a 100% pure vegetarian festive assortment featuring nut-topped confections finished with dried rose petals, chilled rasmalai, and dark dry-fruit mithai.",
    image: "/images/diamond/official/food/artisan-mithai-platter.webp",
    alt: "Artisan platter of golden confections topped with rose petals and slivered nuts, a bowl of rasmalai, and dark dry-fruit mithai beside a Diamond Hospitality card",
  },
  {
    id: "festive-hampers",
    number: "03",
    tabLabel: "Hampers",
    title: "Festive & Corporate Hampers",
    subtitle: "Seasonal Gifting Formats",
    note: "Embossed ivory-gold keepsake boxes paired with netted brass potli wraps.",
    description:
      "Multi-box festive hampers and keepsake trays styled for Diwali family exchanges and corporate gifting lists, with quantities and box compositions confirmed on enquiry.",
    image: "/images/diamond/official/gifting/victorian-rose-mithai-hampers.webp",
    alt: "Embossed ivory-and-gold rose keepsake mithai hampers arranged with netted brass potli wrapping, pillar candle, and pink carnations",
  },
] as const;

const SWEET_AFFAIR_HIGHLIGHTS = [
  {
    number: "01",
    label: "SEASONAL AVAILABILITY",
    detail:
      "Diamond Sweet Affair is a seasonal Diwali and festive gifting collection rather than a permanent year-round catalogue; availability for an upcoming season is confirmed directly upon enquiry.",
  },
  {
    number: "02",
    label: "100% PURE VEGETARIAN",
    detail:
      "Crafted within Diamond Hospitality’s 100% pure vegetarian kitchen traditions alongside roasted nuts, dry fruits, and classic Indian festive sweets.",
  },
  {
    number: "03",
    label: "ENQUIRY-LED COORDINATION",
    detail:
      "Preferred box assortments, festive gifting quantities, ribbon details, and collection or logistics arrangements are discussed directly with our hospitality team.",
  },
] as const;

export const Route = createFileRoute("/sweets")({
  head: () => ({
    meta: [
      { title: "Diamond Sweet Affair | Diamond Hospitality" },
      {
        name: "description",
        content:
          "Diamond Sweet Affair — Diamond Hospitality’s seasonal Diwali and festive keepsake gifting collection pairing pure vegetarian mithai with collector boxes.",
      },
      { property: "og:title", content: "Diamond Sweet Affair | Diamond Hospitality" },
      {
        property: "og:description",
        content:
          "A seasonal festive keepsake collection of pure vegetarian mithai and hampers by Diamond Hospitality.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SweetsPage,
});

function SweetsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useClientReducedMotion();

  const expressionTabs = useMemo<EditorialTabItem[]>(
    () =>
      SWEET_AFFAIR_EXPRESSIONS.map((item) => ({
        id: item.id,
        prefix: item.number,
        label: item.tabLabel,
      })),
    [],
  );

  const lightboxItems = useMemo<LightboxImageItem[]>(
    () =>
      SWEET_AFFAIR_EXPRESSIONS.map((item) => ({
        id: item.id,
        src: item.image,
        alt: item.alt,
        category: item.subtitle,
        caption: item.title,
        note: item.note,
      })),
    [],
  );

  const activeItem = SWEET_AFFAIR_EXPRESSIONS[activeIndex] ?? SWEET_AFFAIR_EXPRESSIONS[0]!;

  return (
    <main className="internal-page bg-ivory text-ink">
      <SiteHeader internal />

      {/* 01 · OBJECT-LED COMPACT HERO */}
      <UnifiedInternalHero
        testId="sweets-hero"
        eyebrow="DIAMOND SWEET AFFAIR · SEASONAL"
        headlineLines={["A seasonal festive", "keepsake collection."]}
        lead="Presented for Diwali and festive gatherings — pairing pure vegetarian mithai assortments with keepsake gift boxes, netted hampers, and ceremonial diya details."
        imageSrc="/images/diamond/official/gifting/diamond-sweet-affair-collection.webp"
        imageAlt="Official Diamond Sweet Affair collection featuring crimson, olive-gold botanical, and opened periwinkle boxes of dry-fruit barfi beside a brass lotus diya"
        imageObjectPosition="50% 48%"
        variant="documentary"
        actions={
          <MagneticControl>
            <Link
              to="/contact"
              search={{ occasion: "Diamond Sweet Affair — Seasonal Availability Enquiry" }}
              className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
            >
              <span>Enquire about seasonal availability</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticControl>
        }
      />

      {/* 02 · THE THREE EXPRESSIONS (MOBILE SELECTOR + DESKTOP 3-COLUMN SPREAD) */}
      <section
        id="sweets-collections"
        data-header-theme="light"
        data-testid="sweets-collections"
        className="scroll-mt-24 border-t border-ink/10 bg-linen py-14 text-ink md:py-24"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-5 pb-8 md:pb-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <LuxuryReveal y={12}>
                <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
                  <span aria-hidden="true" className="h-px w-8 bg-antique-gold/70" />
                  <span>THREE FESTIVE EXPRESSIONS</span>
                </p>
              </LuxuryReveal>
              <MaskedEditorialLines
                as="h2"
                text="Made to be given. Crafted to keep."
                maxCharsPerLine={26}
                className="t-h2 mt-3.5 text-balance text-ink"
              />
            </div>
            <p className="t-body text-ink/72 lg:col-span-5 lg:col-start-8">
              Drawn directly from Diamond Hospitality’s festive gifting showcase across collector
              keepsake boxes, 100% pure vegetarian mithai selections, and ceremonial family hampers.
            </p>
          </div>

          {/* Mobile (< md): Interactive 3-Expression Selector */}
          <div className="md:hidden">
            <SegmentedChapterSelect
              items={expressionTabs}
              activeId={activeItem.id}
              onSelect={(id) => {
                const idx = SWEET_AFFAIR_EXPRESSIONS.findIndex((item) => item.id === id);
                if (idx >= 0) setActiveIndex(idx);
              }}
              ariaLabel="Diamond Sweet Affair expressions"
              layoutId="sweets-expression-tab"
              tone="light"
            />

            <div className="mt-4 overflow-hidden border border-antique-gold/30 bg-ivory">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={activeItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: LUXURY_EASE }}
                  className="p-4"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(activeIndex)}
                    aria-label={`Inspect ${activeItem.title} photograph`}
                    className="group relative block w-full cursor-pointer text-left"
                  >
                    <EditorialMediaPlate
                      src={activeItem.image}
                      alt={activeItem.alt}
                      aspectClass="aspect-[4/3]"
                      figureCode={`FIG. ${activeItem.number}`}
                      caption={activeItem.subtitle}
                      priority
                    />
                    <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center bg-ink/80 text-ivory backdrop-blur-sm">
                      <Expand className="size-4" aria-hidden="true" />
                    </span>
                  </button>

                  <h3 className="t-h3 mt-4 text-ink">{activeItem.title}</h3>
                  <p className="font-display !italic mt-1.5 text-[17px] leading-snug text-antique-gold">
                    {activeItem.note}
                  </p>
                  <p className="t-body mt-2.5 text-ink/74">{activeItem.description}</p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev <= 0 ? SWEET_AFFAIR_EXPRESSIONS.length - 1 : prev - 1,
                        )
                      }
                      aria-label="Previous sweet affair expression"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      <span>Prev</span>
                    </button>

                    <span className="t-num text-[11px] uppercase tracking-[0.16em] text-antique-gold">
                      {activeItem.number} / 03
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % SWEET_AFFAIR_EXPRESSIONS.length)
                      }
                      aria-label="Next sweet affair expression"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                    >
                      <span>Next</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop & Tablet (md+): Three Signature 4:3 Plates matching landscape frames */}
          <div className="hidden grid-cols-3 gap-8 md:grid lg:gap-10">
            {SWEET_AFFAIR_EXPRESSIONS.map((item, idx) => (
              <article
                key={item.id}
                className="group flex flex-col border border-antique-gold/30 bg-ivory p-4 lg:p-5"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} photograph`}
                  className="relative block w-full cursor-pointer text-left"
                >
                  <EditorialMediaPlate
                    src={item.image}
                    alt={item.alt}
                    aspectClass="aspect-[4/3]"
                    figureCode={`FIG. ${item.number}`}
                    caption={item.subtitle}
                    delay={idx * 0.08}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center bg-ink/80 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <div className="mt-5 flex flex-1 flex-col">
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

      {/* 03 · HONEST SEASONAL QUALIFICATION & ENQUIRY CHAPTER */}
      <section
        id="sweet-affair-story"
        data-header-theme="dark"
        data-testid="sweet-affair-story"
        className="border-t border-ivory/15 bg-ink py-16 text-ivory md:py-24"
      >
        <div className="editorial-grid grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <LuxuryReveal className="lg:col-span-5">
            <p className="eyebrow inline-flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>SEASONAL GIFTING ENQUIRIES</span>
            </p>

            <MaskedEditorialLines
              as="h2"
              text="Seasonal editions, confirmed on enquiry."
              maxCharsPerLine={26}
              className="t-h2 mt-4 text-balance text-ivory"
            />

            <p className="t-body mt-5 text-ivory/76">
              Diamond Sweet Affair is offered seasonally around the Diwali calendar rather than as an
              always-open retail storefront. Speak with our hospitality team to check upcoming
              seasonal release windows and bespoke gifting formats.
            </p>

            <div className="mt-8">
              <MagneticControl>
                <Link
                  to="/contact"
                  search={{ occasion: "Diamond Sweet Affair — Seasonal Availability Enquiry" }}
                  className="t-button group inline-flex min-h-[48px] items-center gap-3.5 bg-gold px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-ivory"
                >
                  <span>Enquire about availability</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticControl>
            </div>
          </LuxuryReveal>

          <div className="border-t border-ivory/15 lg:col-span-6 lg:col-start-7">
            {SWEET_AFFAIR_HIGHLIGHTS.map((item) => (
              <div
                key={item.number}
                className="grid gap-2.5 border-b border-ivory/15 py-5 sm:grid-cols-12 sm:items-baseline md:py-7"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="t-num text-xs text-gold">{item.number}</span>
                  <span className="eyebrow text-ivory">{item.label}</span>
                </div>
                <p className="text-[14.5px] leading-relaxed text-ivory/74 sm:col-span-7">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EditorialLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        onClose={() => setLightboxIndex(null)}
        ariaLabel="Diamond Sweet Affair photography viewer"
      />

      <SiteFooter internal />
    </main>
  );
}
