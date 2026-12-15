import { ArrowUpRight } from "lucide-react";
import {
  LuxuryReveal,
  LuxuryStagger,
  LuxuryStaggerItem,
} from "@/components/framer-motion-primitives";
import { FIVE_STAR_HOTELS, HOTELS_SECTION } from "@/lib/venues-data";
import { HOTEL_MEDIA } from "@/lib/venues-media";

export function VenuesHotelsSection() {
  return (
    <section
      data-header-theme="dark"
      aria-labelledby="five-star-hotels-heading"
      className="border-t border-ivory/10 bg-ink py-20 text-ivory lg:py-28"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <LuxuryReveal className="grid grid-cols-1 items-end gap-8 border-b border-ivory/14 pb-12 lg:grid-cols-12 lg:gap-6 lg:pb-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <p className="eyebrow text-gold">{HOTELS_SECTION.eyebrow}</p>
            </div>
            <h2
              id="five-star-hotels-heading"
              className="mt-4 not-italic leading-[1.08] text-ivory"
            >
              {HOTELS_SECTION.headline}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[16px] leading-[1.66] text-ivory/76">{HOTELS_SECTION.copy}</p>
          </div>
        </LuxuryReveal>

        {/* Three curated editorial columns on desktop */}
        <LuxuryStagger
          staggerDelay={0.09}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {FIVE_STAR_HOTELS.map((hotel) => {
            const media = HOTEL_MEDIA[hotel.mediaKey];

            return (
              <LuxuryStaggerItem key={hotel.id}>
                <article
                  data-testid={`five-star-hotel-${hotel.id}`}
                  className="group flex h-full flex-col"
                >
                  <a
                    href={hotel.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official website of ${hotel.name}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-ink"
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: media.objectPosition }}
                      className="editorial-photo h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.045]"
                    />
                  </a>

                  <div className="mt-6 flex flex-1 flex-col">
                    <div className="flex items-center gap-3">
                      <span className="t-num text-gold">{hotel.number}</span>
                      <span aria-hidden="true" className="h-px w-5 bg-ivory/22" />
                      <p className="eyebrow text-ivory/65">{hotel.locationLabel}</p>
                    </div>

                    <h3 className="mt-3 not-italic leading-[1.12] text-ivory">
                      <span className="bg-gradient-to-r from-gold to-gold bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:bg-[length:100%_1px]">
                        {hotel.name}
                      </span>
                    </h3>

                    {hotel.formerNameNote ? (
                      <p className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-[.1em] text-gold/85">
                        {hotel.formerNameNote}
                      </p>
                    ) : null}

                    <p className="mt-3 font-display text-[19px] not-italic leading-[1.3] text-ivory/88">
                      {hotel.headline}
                    </p>

                    <p className="mt-3 text-[15px] leading-[1.64] text-ivory/72">
                      {hotel.description}
                    </p>

                    {/* Property info strip */}
                    <div className="mt-auto pt-6">
                      <ul className="space-y-1.5 border-t border-ivory/14 pt-4 text-[13.5px] leading-[1.45] text-ivory/85">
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
                          className="inline-flex items-center gap-1.5 border-b border-ivory/30 pb-1 text-[11px] font-semibold uppercase tracking-[.14em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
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
