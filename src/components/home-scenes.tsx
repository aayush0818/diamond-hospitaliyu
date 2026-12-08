import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { HOME_EVENTS_SECTION, HOME_RANGE_SECTION, type HomeRangeItem } from "@/lib/home-data";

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
      <div className="editorial-grid grid gap-12 py-20 md:py-24 lg:grid-cols-12 lg:items-start lg:gap-14 lg:py-28">
        {/* Left sticky framed culinary stage — calibrated to natural dish proportions */}
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <div className="mx-auto w-full max-w-[540px]">
            <div className="flex min-h-[340px] items-center justify-center sm:min-h-[440px] lg:min-h-[540px]">
              <div
                data-testid="range-stage-frame"
                className={`relative w-full overflow-hidden border border-ivory/15 bg-[#141713] transition-[aspect-ratio] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  current?.orientation === "landscape" ? "aspect-[3/2]" : "aspect-[4/5]"
                }`}
              >
                {items.map((item, index) => {
                  const isActive = active === index;

                  return (
                    <div
                      key={item.name}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                        isActive
                          ? "z-10 scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[1.02] opacity-0"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        style={{ objectPosition: item.objectPosition }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ivory/15 pt-3.5">
              <span className="t-num text-gold">
                {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="font-display text-xl text-ivory md:text-2xl">{current?.name}</span>
            </div>
          </div>
        </div>

        {/* Right interactive 10-cuisine editorial index */}
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold">{HOME_RANGE_SECTION.eyebrow}</p>
          <h2 data-mask-heading="" className="display-lg mt-5 max-w-xl">
            {HOME_RANGE_SECTION.headlineLines[0]}
            <br />
            {HOME_RANGE_SECTION.headlineLines[1]}
          </h2>
          <p className="t-body mt-5 max-w-lg text-ivory/72">{HOME_RANGE_SECTION.supporting}</p>

          <div data-testid="home-range-list" className="mt-10 border-b border-ivory/15">
            {items.map((item, index) => {
              const isActive = active === index;
              return (
                <Button
                  variant="ghost"
                  key={item.name}
                  type="button"
                  aria-expanded={isActive}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`group relative grid h-auto w-full grid-cols-[2.75rem_1fr] gap-4 whitespace-normal rounded-none border-t border-ivory/15 px-0 py-4 text-left hover:bg-transparent hover:text-gold focus-visible:text-gold focus-visible:ring-gold md:py-5 ${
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
                        <span className="mt-2 block max-w-md text-[15px] font-normal leading-6 text-ivory/72">
                          {item.description}
                        </span>
                      </span>
                    </span>
                  </span>
                </Button>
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
      <div className="sticky top-0 h-screen overflow-hidden">
        <img
          src={background}
          alt="Sunlit draped garden dining pavilion prepared for a celebration"
          loading="lazy"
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
                  style={{ objectPosition: item.objectPosition ?? "50% 50%" }}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700"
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
