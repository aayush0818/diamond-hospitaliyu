import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  EditorialMediaPlate,
  LUXURY_EASE,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
import { useClientReducedMotion } from "@/lib/use-hydrated";
import { OTHER_LOCATION_GROUPS, OTHER_LOCATIONS_SECTION } from "@/lib/venues-data";

const OTHER_LOCATION_CATEGORY_IMAGES: Record<
  string,
  { src: string; alt: string; objectPosition?: string }
> = {
  "clubs-social": {
    src: "/assets/aistudio/image_68fb9f6f.png",
    alt: "Sunlit carved white paneled buffet lined with teakwood bowls overlooking the Mumbai Turf Club skyline by Diamond Hospitality",
    objectPosition: "50% 62%",
  },
  "grounds-institutional": {
    src: DRIVE_PHOTOS.sunlitLawnWhiteBuffet,
    alt: "Expansive sunlit open-air lawn dressed with a sweeping carved white buffet by Diamond Hospitality",
    objectPosition: "50% 48%",
  },
  "exhibition-sports": {
    src: DRIVE_PHOTOS.sunlitBallroomCopperLine,
    alt: "Soaring sunlit convention ballroom lined with gleaming hammered copper chafers by Diamond Hospitality",
    objectPosition: "50% 50%",
  },
  "resorts-outdoor": {
    src: DRIVE_PHOTOS.mountainValleyLawnBuffet,
    alt: "Destination hillside lawn outdoor buffet framed by misty green mountains by Diamond Hospitality",
    objectPosition: "50% 46%",
  },
};

export function VenuesOtherLocationsSection() {
  const [openMobileId, setOpenMobileId] = useState<string>("");
  const reducedMotion = useClientReducedMotion();

  return (
    <section
      data-header-theme="light"
      aria-labelledby="other-locations-heading"
      className="border-t border-ink/10 bg-linen py-12 text-ink lg:py-24"
    >
      <div className="editorial-grid">
        {/* Section header with explicit catering-history framing */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-4 pb-6 lg:grid-cols-12 lg:gap-6 lg:pb-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{OTHER_LOCATIONS_SECTION.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={OTHER_LOCATIONS_SECTION.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-3.5 text-ink"
            />
          </div>

          <div className="space-y-3 lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ink/75">{OTHER_LOCATIONS_SECTION.paragraphs[0]}</p>
            <p className="border-l-2 border-antique-gold/60 pl-3 text-[12px] leading-[1.5] text-ink/70">
              Historical catering experience: 25 independent clubs, grounds, convention venues, and
              estates where Diamond Hospitality has catered events — not empanelled venue ownership.
            </p>
          </div>
        </LuxuryReveal>

        {/* Clean 4-row editorial directory with 16:10 category plates */}
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {OTHER_LOCATION_GROUPS.map((group) => {
            const isMobileOpen = openMobileId === group.id;
            const panelId = `other-group-panel-${group.id}`;
            const categoryImage = OTHER_LOCATION_CATEGORY_IMAGES[group.id];

            const renderVenueList = () => (
              <ul className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-ink/10 sm:grid-cols-2 lg:border-t-0">
                {group.venues.map((venue) => {
                  const key = `${group.id}-${venue.name}-${venue.area}`;
                  const inner = (
                    <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3 transition-colors duration-200 group-hover:border-antique-gold/50">
                      <span className="text-[15px] font-medium leading-[1.35] text-ink transition-colors duration-200 group-hover:text-antique-gold">
                        {venue.name}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] uppercase tracking-[.07em] text-ink/58">
                        <span>{venue.area}</span>
                        {venue.websiteUrl ? (
                          <ArrowUpRight
                            className="size-3.5 text-antique-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                    </div>
                  );

                  return (
                    <li key={key} className="group">
                      {venue.websiteUrl ? (
                        <a
                          href={venue.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold"
                        >
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  );
                })}
              </ul>
            );

            return (
              <div
                key={group.id}
                data-testid={`other-location-group-${group.id}`}
                className="grid grid-cols-1 items-start gap-2 py-3.5 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                {categoryImage ? (
                  <div className="hidden lg:order-1 lg:col-span-3 lg:block">
                    <EditorialMediaPlate
                      src={categoryImage.src}
                      alt={categoryImage.alt}
                      objectPosition={categoryImage.objectPosition ?? "50% 50%"}
                      aspectClass="aspect-[16/10]"
                      figureCode={`FIG. ${group.number}`}
                      caption={group.title}
                    />
                  </div>
                ) : null}

                <div className="order-1 lg:order-2 lg:col-span-3">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMobileId((prev) => (prev === group.id ? "" : group.id))}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 text-left lg:pointer-events-none lg:items-start"
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="t-num text-[11px] font-medium tracking-[0.16em] text-antique-gold">
                          {group.number}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.12em] text-ink/55">
                          Past Catering · Independent ({group.venues.length})
                        </span>
                      </div>
                      <h3 className="t-h3 mt-0.5 text-ink">{group.title}</h3>
                      <p className="mt-2.5 hidden text-[14px] leading-[1.58] text-ink/68 lg:block">
                        {group.description}
                      </p>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 shrink-0 text-ink/60 transition-transform duration-300 lg:hidden ${
                        isMobileOpen ? "rotate-180 text-antique-gold" : ""
                      }`}
                    />
                  </button>
                </div>

                <div id={panelId} className="order-2 lg:hidden">
                  <AnimatePresence initial={false}>
                    {isMobileOpen ? (
                      <motion.div
                        key={`${group.id}-mobile-drawer`}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0.01 : 0.3, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pb-2 pt-2">
                          <p className="text-[13.5px] leading-[1.58] text-ink/70">
                            {group.description}
                          </p>
                          {categoryImage ? (
                            <EditorialMediaPlate
                              src={categoryImage.src}
                              alt={categoryImage.alt}
                              objectPosition={categoryImage.objectPosition ?? "50% 50%"}
                              aspectClass="aspect-[16/10]"
                              figureCode={`FIG. ${group.number}`}
                              caption={group.title}
                            />
                          ) : null}
                          {renderVenueList()}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="hidden lg:order-3 lg:col-span-6 lg:block">{renderVenueList()}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
