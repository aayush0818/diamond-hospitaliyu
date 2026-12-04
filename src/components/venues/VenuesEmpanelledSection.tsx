import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Expand, MapPin } from "lucide-react";
import {
  buildVenueEnquirySearch,
  EMPANELLED_SECTION,
  EMPANELLED_VENUES,
  type EmpanelledVenue,
} from "@/lib/venues-data";
import { VenueLightbox } from "@/components/venues/VenueLightbox";

interface LightboxState {
  venue: EmpanelledVenue;
  photoIndex: number;
}

export function VenuesEmpanelledSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <section
      id="empanelled-venues"
      aria-labelledby="empanelled-venues-heading"
      className="bg-[#F4F0E8] py-20 text-[#252A23] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        {/* Section header */}
        <header className="grid grid-cols-1 items-end gap-8 border-b border-[#252A23]/15 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{EMPANELLED_SECTION.eyebrow}</p>
            <h2 id="empanelled-venues-heading" className="mt-4 leading-[1.08] text-[#161915]">
              {EMPANELLED_SECTION.headline}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {EMPANELLED_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[16px] leading-[1.62] text-[#4A5046]">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        {/* Four consistent portfolio entries */}
        <div className="divide-y divide-[#252A23]/15">
          {EMPANELLED_VENUES.map((venue) => {
            const factGridClass =
              venue.facts.length === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : "grid-cols-2 lg:grid-cols-4";

            return (
              <article
                key={venue.id}
                data-testid={`empanelled-venue-${venue.id}`}
                className="py-16 first:pt-14 last:pb-2 lg:py-20 lg:first:pt-16"
              >
                {/* Part A — Venue Header */}
                <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-6">
                  <div className="flex items-start gap-5 sm:gap-7 lg:col-span-6">
                    <span
                      aria-hidden="true"
                      className="font-display select-none text-[clamp(3.75rem,5.5vw,5.75rem)] leading-[0.84] tracking-[-0.02em] text-[#252A23]/18 tabular-nums"
                    >
                      {venue.number}
                    </span>

                    <div className="min-w-0 pt-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <p className="eyebrow text-[#9E7832]">{venue.locationLabel}</p>
                        {venue.parentVenue ? (
                          <>
                            <span aria-hidden="true" className="text-[10px] text-[#252A23]/30">
                              ·
                            </span>
                            <p className="eyebrow text-[#4A5046]">{venue.parentVenue}</p>
                          </>
                        ) : null}
                      </div>

                      <h3 className="mt-2 leading-[1.08] text-[#161915]">{venue.name}</h3>

                      <p className="mt-2 text-[14px] leading-[1.5] text-[#4A5046]">
                        {venue.address}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <p className="max-w-[480px] text-[16px] leading-[1.62] text-[#252A23]/88">
                      {venue.description}
                    </p>
                  </div>
                </div>

                {/* Part B — Photographic Gallery (1 continuous row desktop, 2x2 tablet, swipe mobile) */}
                <div
                  className="-mx-5 mt-8 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-9 lg:grid-cols-[1.35fr_1fr_1fr_1fr]"
                  aria-label={`${venue.name} photographs`}
                >
                  {venue.gallery.map((photo, photoIdx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightbox({ venue, photoIndex: photoIdx })}
                      aria-label={`Open full view of ${venue.name} photo ${photoIdx + 1}: ${photo.caption}`}
                      data-testid={`venue-photo-${venue.id}-${photoIdx}`}
                      style={{ animationDelay: `${photoIdx * 80}ms` }}
                      className="venue-photo-reveal group relative h-[230px] w-[82vw] shrink-0 snap-center overflow-hidden bg-[#252A23]/8 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832] sm:h-[245px] sm:w-auto lg:h-[275px] xl:h-[290px]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        style={{ objectPosition: photo.objectPosition }}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.025]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#161915]/0 transition-colors duration-300 group-hover:bg-[#161915]/14"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 right-3 inline-flex size-8 items-center justify-center bg-[#161915]/76 text-[#FAF8F3] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Expand className="size-3.5" />
                      </span>
                    </button>
                  ))}
                </div>

                {/* Part C — AT A GLANCE Strip */}
                <div className="mt-6 border-y border-[#252A23]/14 py-5">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
                    <p className="eyebrow shrink-0 text-[#4A5046] lg:w-32">At a glance</p>

                    <dl
                      className={`grid flex-1 gap-x-6 gap-y-4 lg:gap-x-0 lg:divide-x lg:divide-[#252A23]/14 ${factGridClass}`}
                    >
                      {venue.facts.map((fact, factIdx) => (
                        <div
                          key={fact.label}
                          className={factIdx === 0 ? "lg:pr-6" : "lg:px-6 last:lg:pr-0"}
                        >
                          <dd className="font-display text-[20px] leading-[1.15] text-[#161915] xl:text-[22px]">
                            {fact.value}
                          </dd>
                          <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[.08em] text-[#4A5046]">
                            {fact.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <p className="mt-4 text-[12px] leading-[1.45] text-[#4A5046]/85 lg:pl-40">
                    {venue.factsFootnote}
                  </p>
                </div>

                {/* Part D — Actions Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      to="/contact"
                      search={buildVenueEnquirySearch(venue.name)}
                      className="inline-flex items-center justify-center bg-[#252A23] px-5 py-3 text-[11px] font-semibold uppercase tracking-[.12em] text-[#FAF8F3] transition-colors duration-300 hover:bg-[#161915]"
                    >
                      Enquire about this venue
                    </Link>

                    <a
                      href={venue.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 border-b border-[#252A23]/30 pb-1 text-[11px] font-semibold uppercase tracking-[.11em] text-[#252A23] transition-colors duration-300 hover:border-[#9E7832] hover:text-[#9E7832]"
                    >
                      <span>Official website</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.11em] text-[#4A5046] transition-colors duration-300 hover:text-[#161915]"
                  >
                    <MapPin className="size-3.5 text-[#9E7832]" aria-hidden="true" />
                    <span>Get directions</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {lightbox ? (
        <VenueLightbox
          venueName={lightbox.venue.name}
          locationLabel={lightbox.venue.locationLabel}
          photos={lightbox.venue.gallery}
          activeIndex={lightbox.photoIndex}
          onChangeIndex={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, photoIndex: nextIndex } : null))
          }
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </section>
  );
}
