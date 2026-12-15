import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  EditorialMediaPlate,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { OTHER_LOCATION_GROUPS, OTHER_LOCATIONS_SECTION } from "@/lib/venues-data";

const OTHER_LOCATION_CATEGORY_IMAGES: Record<
  string,
  { src: string; alt: string; objectPosition?: string }
> = {
  "clubs-social": {
    src: "/images/diamond/official/events/courtyard-cabana-lawn-lounge.webp",
    alt: "Open-air club courtyard lawn lounge styled for evening social gatherings",
    objectPosition: "50% 48%",
  },
  "grounds-institutional": {
    src: "/assets/aistudio/image_98be9875.png",
    alt: "Bespoke white-draped marquee pavilion built on an open institutional ground",
    objectPosition: "50% 46%",
  },
  "exhibition-sports": {
    src: "/assets/aistudio/image_f5477ae9.png",
    alt: "Large-scale evening arena and festival gathering illuminated under stage lights",
    objectPosition: "50% 52%",
  },
  "resorts-outdoor": {
    src: "/assets/aistudio/image_147fcc2c.png",
    alt: "Out-of-city lakeside resort amphitheatre overlooking mountains and water",
    objectPosition: "50% 40%",
  },
};

export function VenuesOtherLocationsSection() {
  const [openMobileId, setOpenMobileId] = useState<string>(OTHER_LOCATION_GROUPS[0]!.id);

  return (
    <section
      data-header-theme="light"
      aria-labelledby="other-locations-heading"
      className="border-t border-ink/10 bg-linen py-20 text-ink lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{OTHER_LOCATIONS_SECTION.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={OTHER_LOCATIONS_SECTION.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-4 text-ink"
            />
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {OTHER_LOCATIONS_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/72">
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
                className="grid grid-cols-1 items-start gap-6 py-8 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                {/* Left 3 cols — Representative 16:10 Category Plate */}
                {categoryImage ? (
                  <div className="lg:col-span-3">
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
                <div className="lg:col-span-3">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMobileId((prev) => (prev === group.id ? "" : group.id))}
                    className="flex w-full items-start justify-between gap-4 text-left lg:pointer-events-none"
                  >
                    <div>
                      <span className="t-num text-[11px] font-medium tracking-[0.16em] text-antique-gold">
                        {group.number}
                      </span>
                      <h3 className="t-h3 mt-1.5 text-ink">{group.title}</h3>
                      <p className="mt-2.5 text-[14px] leading-[1.6] text-ink/68">
                        {group.description}
                      </p>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1.5 size-4 shrink-0 text-ink/60 transition-transform duration-300 lg:hidden ${
                        isMobileOpen ? "rotate-180 text-antique-gold" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Right 6 cols — 2-column editorial venue directory */}
                <div
                  id={panelId}
                  className={`${isMobileOpen ? "block" : "hidden"} lg:col-span-6 lg:block`}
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
