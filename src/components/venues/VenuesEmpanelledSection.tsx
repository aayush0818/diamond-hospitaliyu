import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand, MapPin } from "lucide-react";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { MobileSegmentTabs } from "@/components/mobile-editorial-deck";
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
  const [mobileVenueId, setMobileVenueId] = useState<string>(EMPANELLED_VENUES[0]!.id);

  const activeMobileVenue =
    EMPANELLED_VENUES.find((v) => v.id === mobileVenueId) ?? EMPANELLED_VENUES[0]!;

  return (
    <section
      id="empanelled-venues"
      data-header-theme="light"
      aria-labelledby="empanelled-venues-heading"
      className="bg-ivory py-14 text-ink lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-4 border-b border-ink/10 pb-7 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
              <p className="eyebrow text-antique-gold">{EMPANELLED_SECTION.eyebrow}</p>
            </div>
            <MaskedEditorialLines
              as="h2"
              text={EMPANELLED_SECTION.headline}
              maxCharsPerLine={28}
              className="t-h2 mt-3.5 text-ink"
            />
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            {EMPANELLED_SECTION.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`t-body text-ink/72 ${idx > 0 ? "hidden md:block" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </LuxuryReveal>

        {/* Mobile & Tablet (< lg): Interactive Tabbed Venue Showcase */}
        <div className="mt-6 lg:hidden">
          <MobileSegmentTabs
            items={EMPANELLED_VENUES.map((v) => ({
              id: v.id,
              prefix: v.number,
              label: v.name,
            }))}
            activeId={activeMobileVenue.id}
            onSelect={setMobileVenueId}
            tone="light"
            layoutId="empanelled-venue-mobile-tab"
            ariaLabel="Empanelled Venues"
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeMobileVenue.id}
              data-testid={`empanelled-venue-mobile-${activeMobileVenue.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: LUXURY_EASE }}
              className="pt-6"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="eyebrow text-antique-gold">{activeMobileVenue.locationLabel}</p>
                {activeMobileVenue.parentVenue ? (
                  <>
                    <span aria-hidden="true" className="text-[10px] text-ink/30">
                      ·
                    </span>
                    <p className="eyebrow text-ink/55">{activeMobileVenue.parentVenue}</p>
                  </>
                ) : null}
              </div>

              <h3 className="mt-1.5 not-italic leading-[1.1] text-ink">{activeMobileVenue.name}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.45] text-ink/60">
                {activeMobileVenue.address}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-ink/78">
                {activeMobileVenue.description}
              </p>

              {/* Swipeable venue photo strip */}
              <div className="mt-5 flex items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink/55">
                <span>{activeMobileVenue.gallery.length} venue views</span>
                <span className="text-antique-gold">Swipe · Tap to expand</span>
              </div>
              <div
                className="no-scrollbar -mx-[1.125rem] mt-2 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[1.125rem] pb-1"
                aria-label={`${activeMobileVenue.name} photographs`}
              >
                {activeMobileVenue.gallery.map((photo, photoIdx) => (
                  <button
                    key={`mob-${photo.id}`}
                    type="button"
                    onClick={() => setLightbox({ venue: activeMobileVenue, photoIndex: photoIdx })}
                    aria-label={`Open full view of ${activeMobileVenue.name} photo ${photoIdx + 1}: ${photo.caption}`}
                    className="group relative h-[215px] w-[82vw] max-w-[340px] shrink-0 snap-start overflow-hidden bg-ink text-left active:scale-[0.985]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: photo.objectPosition }}
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 inline-flex size-8 items-center justify-center bg-ink/80 text-ivory"
                    >
                      <Expand className="size-3.5" />
                    </span>
                  </button>
                ))}
              </div>

              {/* Compact At a Glance grid */}
              <div className="mt-5 border-y border-ink/14 py-4">
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5">
                  {activeMobileVenue.facts.map((fact) => (
                    <div key={fact.label}>
                      <dd className="font-display text-[18px] not-italic leading-[1.15] text-ink">
                        {fact.value}
                      </dd>
                      <dt className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/55">
                        {fact.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Compact Actions */}
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  to="/contact"
                  search={buildVenueEnquirySearch(activeMobileVenue.name)}
                  className="t-button inline-flex min-h-[46px] w-full items-center justify-center border border-ink bg-ink px-5 py-3 uppercase tracking-[.14em] text-ivory transition-colors active:scale-[0.98]"
                >
                  Enquire about this venue
                </Link>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <a
                    href={activeMobileVenue.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-ink"
                  >
                    <span className="border-b border-ink/30 pb-0.5">Official website</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={activeMobileVenue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-ink/65"
                  >
                    <MapPin className="size-3.5 text-antique-gold" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Desktop (>= lg): Four asymmetric architectural monograph entries */}
        <div className="hidden divide-y divide-ink/15 lg:block">
          {EMPANELLED_VENUES.map((venue, venueIdx) => {
            const factGridClass =
              venue.facts.length === 5
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : "grid-cols-2 lg:grid-cols-4";
            const leadPhoto = venue.gallery[0];
            const secondaryPhotos = venue.gallery.slice(1);
            const flipSpread = venueIdx % 2 === 1;

            return (
              <article
                key={venue.id}
                data-testid={`empanelled-venue-${venue.id}`}
                className="py-16 first:pt-14 last:pb-4 lg:py-24 lg:first:pt-18"
              >
                {/* Part A — Venue Header */}
                <LuxuryReveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-6">
                  <div className="flex items-start gap-5 sm:gap-7 lg:col-span-6">
                    <span
                      aria-hidden="true"
                      className="font-display select-none text-[clamp(3.75rem,5.5vw,5.75rem)] leading-[0.84] tracking-[-0.02em] text-ink/16 tabular-nums"
                    >
                      {venue.number}
                    </span>

                    <div className="min-w-0 pt-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <p className="eyebrow text-antique-gold">{venue.locationLabel}</p>
                        {venue.parentVenue ? (
                          <>
                            <span aria-hidden="true" className="text-[10px] text-ink/30">
                              ·
                            </span>
                            <p className="eyebrow text-ink/55">{venue.parentVenue}</p>
                          </>
                        ) : null}
                      </div>

                      <h3 className="mt-2 not-italic leading-[1.08] text-ink">{venue.name}</h3>

                      <p className="mt-2 text-[14px] leading-[1.5] text-ink/60">{venue.address}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <p className="max-w-[480px] text-[16px] leading-[1.68] text-ink/82">
                      {venue.description}
                    </p>
                  </div>
                </LuxuryReveal>

                {/* Desktop Asymmetric Architectural Monograph Spread — strict symmetrical height */}
                <div
                  className="mt-10 grid overflow-hidden lg:h-[460px] lg:grid-cols-12 lg:grid-rows-1 lg:gap-4 xl:h-[500px]"
                  aria-label={`${venue.name} architectural photography`}
                >
                  {leadPhoto ? (
                    <button
                      type="button"
                      onClick={() => setLightbox({ venue, photoIndex: 0 })}
                      aria-label={`Open full view of ${venue.name} photo 1: ${leadPhoto.caption}`}
                      data-testid={`venue-photo-${venue.id}-0`}
                      className={`group relative min-h-0 h-full w-full cursor-pointer overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold lg:col-span-7 ${
                        flipSpread ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={leadPhoto.src}
                        alt={leadPhoto.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: leadPhoto.objectPosition }}
                        className="editorial-photo absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.035]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/82 via-ink/24 to-transparent"
                      />
                      <div className="pointer-events-none absolute left-5 top-5 border border-ivory/20 bg-ink/72 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
                        {venue.locationLabel}
                      </div>
                      <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-ivory/90">
                          <span className="t-num mr-2 text-gold">FIG. {venue.number}</span>
                          {leadPhoto.caption}
                        </span>
                        <span className="inline-flex size-8 shrink-0 items-center justify-center border border-ivory/25 bg-ink/70 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Expand className="size-3.5" />
                        </span>
                      </div>
                    </button>
                  ) : null}

                  <div
                    className={`grid min-h-0 h-full grid-cols-2 grid-rows-2 gap-4 lg:col-span-5 ${
                      flipSpread ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {secondaryPhotos.map((photo, offsetIdx) => {
                      const photoIdx = offsetIdx + 1;
                      const isWideTop = offsetIdx === 0;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setLightbox({ venue, photoIndex: photoIdx })}
                          aria-label={`Open full view of ${venue.name} photo ${photoIdx + 1}: ${photo.caption}`}
                          data-testid={`venue-photo-${venue.id}-${photoIdx}`}
                          className={`group relative min-h-0 h-full w-full cursor-pointer overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold ${
                            isWideTop ? "col-span-2" : "col-span-1"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            style={{ objectPosition: photo.objectPosition }}
                            className="editorial-photo absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.045]"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex size-7 items-center justify-center bg-ink/80 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          >
                            <Expand className="size-3" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Part C — AT A GLANCE Strip */}
                <div className="mt-7 border-y border-ink/14 py-5">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
                    <p className="eyebrow shrink-0 text-ink/55 lg:w-32">At a glance</p>

                    <dl
                      className={`grid flex-1 gap-x-6 gap-y-4 lg:gap-x-0 lg:divide-x lg:divide-ink/14 ${factGridClass}`}
                    >
                      {venue.facts.map((fact, factIdx) => (
                        <div
                          key={fact.label}
                          className={factIdx === 0 ? "lg:pr-6" : "lg:px-6 last:lg:pr-0"}
                        >
                          <dd className="font-display text-[20px] not-italic leading-[1.15] text-ink xl:text-[22px]">
                            {fact.value}
                          </dd>
                          <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[.08em] text-ink/55">
                            {fact.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <p className="mt-4 text-[12px] leading-[1.45] text-ink/55 lg:pl-40">
                    {venue.factsFootnote}
                  </p>
                </div>

                {/* Part D — Actions Row */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <MagneticControl className="w-full sm:w-auto">
                      <Link
                        to="/contact"
                        search={buildVenueEnquirySearch(venue.name)}
                        className="t-button inline-flex min-h-[46px] w-full items-center justify-center border border-ink bg-ink px-6 py-3 uppercase tracking-[.14em] text-ivory transition-colors duration-300 hover:border-antique-gold hover:bg-antique-gold hover:text-ink sm:w-auto"
                      >
                        Enquire about this venue
                      </Link>
                    </MagneticControl>

                    <a
                      href={venue.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-ink transition-colors duration-300 hover:text-antique-gold"
                    >
                      <span className="border-b border-ink/30 pb-0.5 group-hover:border-antique-gold">
                        Official website
                      </span>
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
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-ink/65 transition-colors duration-300 hover:text-ink"
                  >
                    <MapPin className="size-3.5 text-antique-gold" aria-hidden="true" />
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
