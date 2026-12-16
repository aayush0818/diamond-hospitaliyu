import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
import {
  CurtainImage,
  LUXURY_EASE,
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { useClientReducedMotion } from "@/lib/use-hydrated";
import { FIVE_STAR_HOTELS, HOTELS_SECTION } from "@/lib/venues-data";
import { HOTEL_MEDIA } from "@/lib/venues-media";

export function VenuesHotelsSection() {
  const [mobileHotelId, setMobileHotelId] = useState<string>(FIVE_STAR_HOTELS[0]!.id);
  const reducedMotion = useClientReducedMotion();
  const activeHotel = FIVE_STAR_HOTELS.find((h) => h.id === mobileHotelId) ?? FIVE_STAR_HOTELS[0]!;
  const activeMedia = HOTEL_MEDIA[activeHotel.mediaKey];

  return (
    <section
      data-header-theme="dark"
      aria-labelledby="five-star-hotels-heading"
      className="overflow-x-clip border-t border-ivory/15 bg-ink py-12 text-ivory lg:py-24"
    >
      <div className="editorial-grid">
        {/* Section header with explicit catering-portfolio vs ownership relationship note */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-4 border-b border-ivory/15 pb-6 lg:grid-cols-12 lg:gap-6 lg:pb-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">{HOTELS_SECTION.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={HOTELS_SECTION.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-3.5 text-ivory"
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ivory/80">{HOTELS_SECTION.copy}</p>
            <p className="mt-2.5 border-l-2 border-gold/60 pl-3 text-[12px] leading-[1.5] text-gold/90">
              Catering experience portfolio: Diamond Hospitality provides external catering at these
              hotels when permitted by the booking — not venue ownership or formal hotel
              partnership.
            </p>
          </div>
        </LuxuryReveal>

        {/* Mobile & Tablet (< lg): Clean Segmented Single-Hotel Selector */}
        <div className="mt-6 lg:hidden">
          <SegmentedChapterSelect
            items={FIVE_STAR_HOTELS.map((h) => ({
              id: h.id,
              prefix: h.number,
              label: h.name.replace("The ", "").split(" Mumbai")[0] ?? h.name,
            }))}
            activeId={activeHotel.id}
            onSelect={setMobileHotelId}
            tone="dark"
            layoutId="five-star-hotel-mobile-tab"
            ariaLabel="Five-star hotel venues"
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeHotel.id}
              data-testid={`five-star-hotel-mobile-${activeHotel.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: LUXURY_EASE }}
              className="mt-5 flex flex-col overflow-hidden border border-gold/28 bg-[#171A15]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1d19]">
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: activeMedia.objectPosition }}
                  className="editorial-photo h-full w-full object-cover"
                />
                <span className="pointer-events-none absolute left-3 top-3 border border-ivory/20 bg-ink/82 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory">
                  {activeHotel.locationLabel}
                </span>
              </div>

              <div className="p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="t-num text-[10px] font-medium uppercase tracking-[0.16em] text-gold">
                    FIG. {activeHotel.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-ivory/65">
                    Past Catering Venue · Independent Hotel
                  </span>
                </div>
                <h3 className="t-h3 mt-1 text-ivory">{activeHotel.name}</h3>
                {activeHotel.formerNameNote ? (
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-gold/85">
                    {activeHotel.formerNameNote}
                  </p>
                ) : null}
                <p className="font-display !italic mt-2 text-[17px] leading-[1.3] text-ivory/86">
                  {activeHotel.headline}
                </p>
                <p className="mt-2 text-[14px] leading-[1.58] text-ivory/74">
                  {activeHotel.description}
                </p>
                <ul className="mt-3.5 space-y-1.5 border-t border-ivory/15 pt-3 text-[12.5px] leading-[1.45] text-ivory/82">
                  {activeHotel.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-ivory/12 pt-3">
                  <span className="text-[11px] text-ivory/50">{activeHotel.specNote}</span>
                  <a
                    href={activeHotel.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border-b border-ivory/35 pb-0.5 text-[10.5px] font-semibold uppercase tracking-[.14em] text-ivory"
                  >
                    <span>Visit hotel site</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Desktop (>= lg): Three curated 16:10 editorial hotel cards */}
        <LuxuryStagger
          staggerDelay={0.09}
          className="mt-12 hidden grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid lg:grid-cols-3"
        >
          {FIVE_STAR_HOTELS.map((hotel, idx) => {
            const media = HOTEL_MEDIA[hotel.mediaKey];

            return (
              <LuxuryStaggerItem key={hotel.id}>
                <article
                  data-testid={`five-star-hotel-${hotel.id}`}
                  className="group flex h-full flex-col"
                >
                  <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-ivory/15 pb-2 text-[10.5px] uppercase tracking-[0.16em]">
                    <span className="t-num font-medium text-gold">FIG. {hotel.number}</span>
                    <span className="truncate text-ivory/65">
                      Past Catering Venue · Independent
                    </span>
                  </div>

                  <a
                    href={hotel.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official website of ${hotel.name}`}
                    className="relative block w-full overflow-hidden"
                  >
                    <CurtainImage
                      src={media.src}
                      alt={media.alt}
                      objectPosition={media.objectPosition ?? "50% 50%"}
                      delay={idx * 0.08}
                      className="aspect-[16/10] w-full"
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.045]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 border border-ivory/20 bg-ink/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm"
                    >
                      {hotel.locationLabel}
                    </span>
                  </a>

                  <div className="mt-6 flex flex-1 flex-col">
                    <h3 className="t-h3 text-ivory">
                      <span className="bg-gradient-to-r from-gold to-gold bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:bg-[length:100%_1px]">
                        {hotel.name}
                      </span>
                    </h3>

                    {hotel.formerNameNote ? (
                      <p className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-[.12em] text-gold/85">
                        {hotel.formerNameNote}
                      </p>
                    ) : null}

                    <p className="font-display !italic mt-3 text-[19px] leading-[1.35] text-ivory/88">
                      {hotel.headline}
                    </p>

                    <p className="mt-3 text-[15px] leading-[1.64] text-ivory/72">
                      {hotel.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <ul className="space-y-1.5 border-t border-ivory/15 pt-4 text-[13.5px] leading-[1.45] text-ivory/85">
                        {hotel.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-gold" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-3 text-[11.5px] leading-[1.45] text-ivory/50">
                        {hotel.specNote}
                      </p>

                      <div className="mt-5">
                        <a
                          href={hotel.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-ivory/30 pb-1 text-[11px] font-semibold uppercase tracking-[.14em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
                        >
                          <span>Visit hotel website</span>
                          <ArrowUpRight
                            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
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
