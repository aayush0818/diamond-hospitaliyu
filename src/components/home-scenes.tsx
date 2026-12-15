import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { HOME_EVENTS_SECTION, HOME_RANGE_SECTION, type HomeRangeItem } from "@/lib/home-data";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export type RangeItem = HomeRangeItem;

export function RangeSwitcher({ items }: { items: readonly RangeItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  return (
    <section
      data-range-switcher=""
      data-header-theme="dark"
      aria-label="The culinary range"
      className="bg-ink text-ivory"
    >
      <div className="grid lg:grid-cols-2 lg:items-start">
        {/* Desktop left full-bleed sticky visual half — preserved edge-to-edge on lg+ */}
        <div
          data-testid="range-stage-frame"
          className="relative hidden w-full overflow-hidden bg-[#141713] lg:sticky lg:top-0 lg:block lg:h-screen"
        >
          {items.map((item, index) => {
            const isActive = active === index;
            const imgProps = buildResponsiveImageProps(item.image, "feature", {
              eager: index === 0,
            });

            return (
              <div
                key={item.name}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-[1.035] opacity-0"
                }`}
              >
                <img
                  {...imgProps}
                  alt={item.alt}
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-baseline justify-between gap-4 px-6 pb-6 md:px-10 md:pb-8">
            <span className="t-num text-gold">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="font-display text-xl text-ivory md:text-2xl">{current?.name}</span>
          </div>
        </div>

        {/* Right interactive 10-cuisine editorial index (inline mobile photography inside expanded row) */}
        <div className="px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-14 lg:py-28 xl:px-20">
          <p className="eyebrow text-gold">{HOME_RANGE_SECTION.eyebrow}</p>
          <h2 data-mask-heading="" className="display-lg mt-5 max-w-xl">
            {HOME_RANGE_SECTION.headlineLines[0]}
            <br />
            {HOME_RANGE_SECTION.headlineLines[1]}
          </h2>
          <p className="t-body mt-5 max-w-lg text-ivory/72">{HOME_RANGE_SECTION.supporting}</p>

          <div data-testid="home-range-list" className="mt-9 border-b border-ivory/15 md:mt-10">
            {items.map((item, index) => {
              const isActive = active === index;
              const imgProps = buildResponsiveImageProps(item.image, "card", { eager: true });
              return (
                <div key={item.name} className="border-t border-ivory/15">
                  <Button
                    variant="ghost"
                    type="button"
                    aria-expanded={isActive}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={`group relative grid h-auto min-h-[52px] w-full grid-cols-[2.5rem_1fr] gap-3 whitespace-normal rounded-none px-0 py-4 text-left hover:bg-transparent hover:text-gold focus-visible:text-gold focus-visible:ring-gold md:grid-cols-[2.75rem_1fr] md:gap-4 md:py-5 ${
                      isActive ? "text-gold" : "text-ivory"
                    }`}
                  >
                    <i
                      aria-hidden="true"
                      className={`absolute left-0 top-0 h-px bg-gold transition-[width] duration-500 ${
                        isActive ? "w-20" : "w-0 group-hover:w-20"
                      }`}
                    />
                    <span className="t-num pt-1.5">{item.number}</span>
                    <span>
                      <span className="t-accordion block transition-colors duration-300">
                        {item.name}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-md pb-1 pt-2 text-[15px] font-normal leading-6 text-ivory/75">
                            {item.description}
                          </span>
                        </span>
                      </span>
                    </span>
                  </Button>

                  {/* Inline framed dish preview for phones and tablets */}
                  {isActive ? (
                    <div
                      data-testid="range-mobile-preview"
                      className="mb-5 overflow-hidden bg-[#141713] lg:hidden"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          {...imgProps}
                          alt={item.alt}
                          style={{ objectPosition: item.objectPosition }}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/75 to-transparent"
                        />
                        <span className="t-num absolute bottom-3 right-3 text-gold">
                          {item.number} / {String(items.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export type Occasion = {
  title: string;
  body: string;
  image: string;
  objectPosition?: string;
  imageClassName?: string;
};

export function OccasionScene({
  occasions,
  background,
}: {
  occasions: Occasion[];
  background: string;
}) {
  return (
    <section data-occasion="" data-header-theme="dark" className="relative bg-ink text-ivory">
      {/* Desktop sticky overlapping card choreography (lg+) */}
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen overflow-hidden">
          <img
            src={background}
            alt="Sunlit draped garden dining pavilion prepared for a celebration"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-ink/60" />
        </div>
        <div className="editorial-grid relative -mt-[100vh] grid gap-10 lg:grid-cols-12">
          <div className="sticky top-0 flex h-screen flex-col justify-center lg:col-span-5">
            <p className="eyebrow text-gold">{HOME_EVENTS_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-6 max-w-md">{HOME_EVENTS_SECTION.headline}</h2>
            <p className="t-body mt-5 max-w-md text-ivory/82">{HOME_EVENTS_SECTION.supporting}</p>
            <Link
              to="/contact"
              className="t-button mt-8 flex w-fit items-center gap-3 border-b border-gold pb-2 uppercase text-gold transition-colors hover:text-ivory"
            >
              {HOME_EVENTS_SECTION.ctaLabel} <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="pb-[18vh] pt-[30vh] lg:col-span-7">
            {occasions.map((item, index) => (
              <article
                key={item.title}
                data-occasion-card={index}
                className="sticky top-[16vh] mb-[36vh] overflow-hidden border border-gold/35 bg-ink text-ivory"
              >
                <header className="flex h-16 items-center justify-between border-b border-gold/25 px-5 md:px-7">
                  <h3 className="t-accordion">
                    <Link
                      to="/events/$category"
                      params={{ category: item.title.toLowerCase().replace(" ", "-") }}
                      className="transition-colors hover:text-gold"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <span className="t-num text-gold">{String(index + 1).padStart(2, "0")}</span>
                </header>
                <div className="overflow-hidden bg-[#141713]">
                  <img
                    src={item.image}
                    alt={`${item.title} by Diamond Hospitality`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                    className={`aspect-[16/9] w-full object-cover transition-transform duration-700 ${item.imageClassName ?? ""}`}
                  />
                </div>
                <div className="grid gap-5 border-t border-gold/20 px-5 py-5 md:grid-cols-[1fr_2fr] md:px-7">
                  <span className="eyebrow text-gold">Diamond Hospitality</span>
                  <p className="t-support text-ivory/75">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & tablet editorial stack — zero negative margin voids or stuck overlays */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden py-16 sm:py-20">
          <img
            src={background}
            alt="Sunlit draped garden dining pavilion prepared for a celebration"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
          <div className="editorial-grid relative">
            <p className="eyebrow text-gold">{HOME_EVENTS_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-4 max-w-md">{HOME_EVENTS_SECTION.headline}</h2>
            <p className="t-body mt-4 max-w-md text-ivory/82">{HOME_EVENTS_SECTION.supporting}</p>
            <Link
              to="/contact"
              className="t-button mt-6 inline-flex min-h-[44px] items-center gap-3 border-b border-gold pb-1 uppercase text-gold transition-colors hover:text-ivory"
            >
              {HOME_EVENTS_SECTION.ctaLabel} <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="editorial-grid space-y-6 pb-16">
          {occasions.map((item, index) => (
            <Link
              key={item.title}
              to="/events/$category"
              params={{ category: item.title.toLowerCase().replace(" ", "-") }}
              className="group block overflow-hidden border border-gold/30 bg-[#181B16] text-ivory transition-colors hover:border-gold"
            >
              <div className="flex min-h-[54px] items-center justify-between border-b border-gold/20 px-5 py-3">
                <h3 className="t-accordion text-ivory transition-colors group-hover:text-gold">
                  {item.title}
                </h3>
                <span className="t-num text-gold">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="overflow-hidden bg-[#141713]">
                <img
                  src={item.image}
                  alt={`${item.title} by Diamond Hospitality`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                  className={`aspect-[16/10] w-full object-cover ${item.imageClassName ?? ""}`}
                />
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-gold/20 px-5 py-4">
                <p className="t-support text-ivory/78">{item.body}</p>
                <ArrowRight className="size-4 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export type Testimonial = { quote: string; source: string };
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true, duration: 55, align: "start", dragFree: true });
  const [selected, setSelected] = useState(0);
  const paused = useRef(false);
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    api.on("select", update);
    update();
    const timer = window.setInterval(() => {
      if (!paused.current) api.scrollNext();
    }, 6500);
    return () => {
      window.clearInterval(timer);
      api.off("select", update);
    };
  }, [api]);
  return (
    <div
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={() => {
        paused.current = false;
      }}
    >
      <div ref={ref} className="overflow-visible">
        <div className="flex">
          {items.map((item, index) => (
            <article
              key={`${item.source}-${index}`}
              className="mr-4 flex min-h-[25rem] min-w-0 flex-[0_0_88%] flex-col border border-ink/20 p-6 md:flex-basis-[43%] md:p-8 lg:flex-basis-[32%]"
            >
              <div className="flex justify-between text-[9px] uppercase tracking-[.14em] text-ink/45">
                <span className="text-ink/30">Rating pending</span>
                <span>Placeholder — not a verified review</span>
              </div>
              <p className="mt-8 text-xl leading-7 text-ink/80">“{item.quote}”</p>
              <p className="mt-auto pt-10 text-xs text-ink/50">{item.source}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-7 flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={prev}
          aria-label="Previous review"
          className="rounded-none border-ink/25"
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={next}
          aria-label="Next review"
          className="rounded-none border-ink/25"
        >
          <ArrowRight />
        </Button>
        <span className="ml-auto text-xs tracking-[.16em]">
          {String(selected + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
