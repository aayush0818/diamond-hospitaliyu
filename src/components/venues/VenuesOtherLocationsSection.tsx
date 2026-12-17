import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  EditorialMediaPlate,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";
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
  const [openMobileId, setOpenMobileId] = useState<string>(OTHER_LOCATION_GROUPS[0]!.id);

  return (
    <section
      data-header-theme="light"
      aria-labelledby="other-locations-heading"
      className="border-t border-ink/10 bg-linen py-14 text-ink lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-4 pb-7 lg:grid-cols-12 lg:gap-6 lg:pb-16">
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

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {OTHER_LOCATIONS_SECTION.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`t-body text-ink/72 ${idx > 0 ? "hidden md:block" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </LuxuryReveal>

        {/* Clean 4-row editorial directory with 16:10 clip-path category plates */}
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {OTHER_LOCATION_GROUPS.map((group) => {
            const isMobileOpen = openMobileId === group.id;
            const panelId = `other-group-panel-${group.id}`;
            const categoryImage = OTHER_LOCATION_CATEGORY_IMAGES[group.id];

            return (
              <div
                key={group.id}
                data-testid={`other-location-group-${group.id}`}
                className="grid grid-cols-1 items-start gap-4 py-5 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                {/* Left 3 cols — Representative 16:10 Category Plate (shown when open on mobile, always on desktop) */}
                {categoryImage ? (
                  <div
                    className={`${isMobileOpen ? "order-2 block" : "hidden"} lg:order-1 lg:col-span-3 lg:block`}
                  >
                    <EditorialMediaPlate
                      src={categoryImage.src}
                      alt={categoryImage.alt}
                      objectPosition={categoryImage.objectPosition}
                      aspectClass="aspect-[16/10]"
                      figureCode={`FIG. ${group.number}`}
                      caption={group.title}
                    />
                  </div>
                ) : null}

                {/* Middle 3 cols — Category heading & summary (acts as accordion button on mobile) */}
                <div className="order-1 lg:order-2 lg:col-span-3">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMobileId((prev) => (prev === group.id ? "" : group.id))}
                    className="flex min-h-[44px] w-full items-start justify-between gap-4 text-left lg:pointer-events-none"
                  >
                    <div>
                      <span className="t-num text-[11px] font-medium tracking-[0.16em] text-antique-gold">
                        {group.number}
                      </span>
                      <h3 className="t-h3 mt-1 text-ink">{group.title}</h3>
                      <p
                        className={`mt-2 text-[13.5px] leading-[1.58] text-ink/68 lg:mt-2.5 lg:block lg:text-[14px] ${
                          isMobileOpen ? "block" : "hidden"
                        }`}
                      >
                        {group.description}
                      </p>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-2 size-4 shrink-0 text-ink/60 transition-transform duration-300 lg:hidden ${
                        isMobileOpen ? "rotate-180 text-antique-gold" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Right 6 cols — 2-column editorial venue directory */}
                <div
                  id={panelId}
                  className={`order-3 ${isMobileOpen ? "block" : "hidden"} lg:col-span-6 lg:block`}
                >
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-ink/10 sm:grid-cols-2 lg:border-t-0">
                    {group.venues.map((venue) => {
                      const key = `${group.id}-${venue.name}-${venue.area}`;
                      const inner = (
                        <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5 transition-colors duration-200 group-hover:border-antique-gold/50">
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
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
