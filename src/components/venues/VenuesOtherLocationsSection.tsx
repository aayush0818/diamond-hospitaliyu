import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { OTHER_LOCATION_GROUPS, OTHER_LOCATIONS_SECTION } from "@/lib/venues-data";

export function VenuesOtherLocationsSection() {
  const [openMobileId, setOpenMobileId] = useState<string>(OTHER_LOCATION_GROUPS[0].id);

  return (
    <section
      aria-labelledby="other-locations-heading"
      className="bg-[#FAF8F3] py-20 text-[#252A23] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        {/* Section header */}
        <header className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{OTHER_LOCATIONS_SECTION.eyebrow}</p>
            <h2 id="other-locations-heading" className="mt-4 leading-[1.08] text-[#161915]">
              {OTHER_LOCATIONS_SECTION.headline}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {OTHER_LOCATIONS_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[16px] leading-[1.62] text-[#4A5046]">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        {/* Clean 4-row horizontal editorial directory */}
        <div className="divide-y divide-[#252A23]/14 border-y border-[#252A23]/14">
          {OTHER_LOCATION_GROUPS.map((group) => {
            const isMobileOpen = openMobileId === group.id;
            const panelId = `other-group-panel-${group.id}`;

            return (
              <div
                key={group.id}
                data-testid={`other-location-group-${group.id}`}
                className="grid grid-cols-1 py-6 lg:grid-cols-12 lg:gap-8 lg:py-11"
              >
                {/* Left 4 cols — Category heading (acts as accordion button on mobile) */}
                <div className="lg:col-span-4">
                  <button
                    type="button"
                    aria-expanded={isMobileOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenMobileId((prev) => (prev === group.id ? "" : group.id))}
                    className="flex w-full items-start justify-between gap-4 text-left lg:pointer-events-none"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="t-num text-[#9E7832]">{group.number}</span>
                      <div>
                        <h3 className="leading-[1.15] text-[#161915]">{group.title}</h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[#4A5046]">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1.5 size-4 shrink-0 text-[#4A5046] transition-transform duration-300 lg:hidden ${
                        isMobileOpen ? "rotate-180 text-[#9E7832]" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Right 8 cols — 2-column editorial venue directory */}
                <div
                  id={panelId}
                  className={`${
                    isMobileOpen ? "mt-6 block" : "hidden"
                  } lg:col-span-8 lg:mt-0 lg:block`}
                >
                  <ul className="grid grid-cols-1 gap-x-10 gap-y-0 border-t border-[#252A23]/10 sm:grid-cols-2 lg:border-t-0">
                    {group.venues.map((venue) => {
                      const key = `${group.id}-${venue.name}-${venue.area}`;
                      const inner = (
                        <div className="flex items-baseline justify-between gap-4 border-b border-[#252A23]/10 py-3.5 transition-colors duration-200 group-hover:border-[#9E7832]/50">
                          <span className="text-[15.5px] font-medium leading-[1.35] text-[#161915] transition-colors duration-200 group-hover:text-[#9E7832]">
                            {venue.name}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 text-[12px] uppercase tracking-[.07em] text-[#4A5046]">
                            <span>{venue.area}</span>
                            {venue.websiteUrl ? (
                              <ArrowUpRight
                                className="size-3.5 text-[#9E7832] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
                              className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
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
