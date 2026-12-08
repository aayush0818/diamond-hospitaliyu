import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Heading, HeroLines } from "@/components/internal";
import { EventEnquiryBand } from "@/components/events/EventEnquiryBand";
import { EventGalleryMosaic } from "@/components/events/EventGalleryMosaic";
import { FullWidthVisualStatement } from "@/components/events/EventVisualBlocks";
import { eventMedia } from "@/lib/event-images";
import { eventCategories, eventsLandingCopy, type EventImageKey } from "@/lib/events-data";

/**
 * Exact Section 04 Part 3 12-column desktop mosaic geometry:
 * Row 1: Weddings (7 cols, 600px), Corporate (5 cols, 430px)
 * Row 2: Private (5 cols, 440px), Community (7 cols, 440px)
 * Row 3: Large Scale (7 cols, 480px), Destinations (5 cols, 480px)
 */
const categoryMosaicLayout: readonly {
  spanClass: string;
  heightClass: string;
  alignClass: string;
  rowGroup: number;
}[] = [
  {
    spanClass: "lg:col-span-7",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[600px]",
    alignClass: "",
    rowGroup: 1,
  },
  {
    spanClass: "lg:col-span-5",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[430px]",
    alignClass: "lg:self-end",
    rowGroup: 1,
  },
  {
    spanClass: "lg:col-span-5",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[440px]",
    alignClass: "",
    rowGroup: 2,
  },
  {
    spanClass: "lg:col-span-7",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[440px]",
    alignClass: "",
    rowGroup: 2,
  },
  {
    spanClass: "lg:col-span-7",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[480px]",
    alignClass: "",
    rowGroup: 3,
  },
  {
    spanClass: "lg:col-span-5",
    heightClass: "min-h-[340px] sm:min-h-[380px] lg:min-h-0 lg:h-[480px]",
    alignClass: "",
    rowGroup: 3,
  },
];

const storyImageBySlug: Record<string, EventImageKey> = {
  weddings: "editorial-sangeet-evening",
  corporate: "editorial-corporate-gala",
  private: "editorial-private-courtyard",
  community: "editorial-community-diwali",
  "large-scale": "editorial-concert-night",
  destinations: "editorial-destination-udaipur",
};

const landingGalleryKeys: readonly EventImageKey[] = [
  "editorial-wedding-ritual",
  "detail-menu",
  "editorial-product-launch",
  "wedding-chaat",
  "editorial-private-courtyard",
  "editorial-community-diwali",
  "editorial-sports-terrace",
  "wedding-dessert",
];

export function EventsLandingView() {
  const mosaicRef = useRef<HTMLElement>(null);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const heroMedia = eventMedia[eventsLandingCopy.hero.imageKey];
  const experienceHero = eventMedia[eventsLandingCopy.experience.primaryImageKey];

  useEffect(() => {
    const el = mosaicRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapMod, stMod]) => {
      if (cancelled) return;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        [1, 2, 3].forEach((row) => {
          const tiles = el.querySelectorAll<HTMLElement>(
            `[data-event-mosaic-tile][data-row-group="${row}"]`,
          );
          if (!tiles.length) return;
          gsap.fromTo(
            tiles,
            { clipPath: "inset(10% 0% 0% 0%)", opacity: 0, y: 20 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: {
                trigger: tiles[0],
                start: "top 86%",
                once: true,
              },
            },
          );
        });
      }, el);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const scrollToOccasions = () => {
    const target = document.getElementById("explore-occasions");
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      {/* SECTION 01: CINEMATIC FULL-SCREEN HERO */}
      <section
        data-header-theme="dark"
        className="relative flex min-h-[75svh] flex-col justify-end overflow-hidden bg-[#161915] pb-12 pt-32 text-[#FAF8F3] md:min-h-[85svh] md:pb-16 md:pt-40"
      >
        <img
          src={heroMedia.src}
          alt={heroMedia.alt}
          decoding="async"
          referrerPolicy="no-referrer"
          className={`menu-hero-scale absolute inset-0 h-full w-full object-cover ${heroMedia.objectPosition ?? "object-center"}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/92 via-[#161915]/42 to-[#161915]/52"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161915]/56 via-transparent to-[#161915]/48"
        />

        <div className="editorial-grid relative z-10 w-full">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow ih-fade text-[#C1984C]" style={{ animationDelay: "120ms" }}>
                {eventsLandingCopy.hero.eyebrow}
              </p>
              <h1 className="display-xl mt-4 text-[#FAF8F3]">
                <HeroLines
                  lines={[...eventsLandingCopy.hero.headlineLines]}
                  mobile={[...eventsLandingCopy.hero.mobileHeadlineLines]}
                  start={200}
                />
              </h1>
            </div>

            <div
              className="ih-fade space-y-4 lg:col-span-4 lg:col-start-9"
              style={{ animationDelay: "460ms" }}
            >
              <p className="t-body text-[#F4F0E8]/88">
                {eventsLandingCopy.hero.supportingParagraphs[0]}
              </p>
              <p className="t-support text-[#D9C8AC]/85">
                {eventsLandingCopy.hero.supportingParagraphs[1]}
              </p>
            </div>
          </div>

          <div
            className="ih-fade mt-10 flex items-center justify-between border-t border-[#F4F0E8]/18 pt-5"
            style={{ animationDelay: "620ms" }}
          >
            <button
              type="button"
              onClick={scrollToOccasions}
              className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9C8AC] transition-colors hover:text-[#FAF8F3]"
            >
              <span>EXPLORE THE OCCASIONS</span>
              <ArrowDown className="size-3.5 text-[#C1984C] transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <span className="t-num hidden text-xs tracking-[0.14em] text-[#F4F0E8]/60 sm:inline">
              01 — 06
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE INTRODUCTION + CATEGORY RIBBON */}
      <section data-header-theme="light" className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28">
        <div className="editorial-grid">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="eyebrow text-[#7A382B]">{eventsLandingCopy.intro.eyebrow}</p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={["Different occasions.", "Different ways of coming together."]}
                mobile={["Different occasions.", "Different ways", "of coming together."]}
              />
            </div>

            <div data-reveal="" className="space-y-5 text-[#4A5046] lg:col-span-5 lg:col-start-8">
              <p className="t-body">{eventsLandingCopy.intro.paragraphs[0]}</p>
              <p className="t-body">{eventsLandingCopy.intro.paragraphs[2]}</p>
            </div>
          </div>

          {/* Thin horizontal rule + compact category index label */}
          <div className="mt-14 border-t border-[#252A23]/15 pt-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5046]">
              {eventCategories.map((cat, idx) => (
                <span key={cat.slug} className="inline-flex items-center gap-3">
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-[#252A23]/30">
                      /
                    </span>
                  ) : null}
                  <Link
                    to="/events/$category"
                    params={{ category: cat.slug }}
                    className="transition-colors hover:text-[#7A382B]"
                  >
                    {cat.name}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: SIX-CATEGORY IMAGE COMPOSITION (Exact 600/430, 440/440, 480/480 mosaic) */}
      <section
        ref={mosaicRef}
        id="explore-occasions"
        data-header-theme="light"
        className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28 lg:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 border-b border-[#252A23]/14 pb-10 md:pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">{eventsLandingCopy.mosaic.eyebrow}</p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={["Six settings.", "Countless ways to gather."]}
                mobile={["Six settings.", "Countless ways", "to gather."]}
              />
            </div>
            <div data-reveal="" className="lg:col-span-4 lg:col-start-9">
              <p className="t-body text-[#4A5046]">{eventsLandingCopy.mosaic.supporting}</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
            {eventCategories.map((category, index) => {
              const layout = categoryMosaicLayout[index]!;
              const media = eventMedia[category.heroImageKey];

              return (
                <Link
                  key={category.slug}
                  to="/events/$category"
                  params={{ category: category.slug }}
                  data-event-mosaic-tile=""
                  data-row-group={layout.rowGroup}
                  className={`group relative flex flex-col overflow-hidden bg-[#161915] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C] ${layout.spanClass} ${layout.heightClass} ${layout.alignClass}`}
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035] ${media.objectPosition ?? "object-center"}`}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-[#161915]/78 via-[#161915]/30 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-[#161915]/96 via-[#161915]/76 to-transparent"
                  />

                  <div className="relative z-10 flex flex-1 flex-col justify-between p-6 md:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="t-num text-[#C1984C]">
                        {category.number}
                        {media.illustrative ? (
                          <span className="ml-2 text-[10px] uppercase tracking-[0.12em] text-[#D9C8AC]/80">
                            · Illustrative
                          </span>
                        ) : null}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9C8AC] transition-colors duration-300 group-hover:text-[#C1984C]">
                        <span>Explore</span>
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>

                    <div className="transition-transform duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
                      <h3 className="display-lg text-[#FAF8F3]">{category.name}</h3>
                      <span
                        aria-hidden="true"
                        className="mt-3 block h-[1.5px] w-full origin-left scale-x-[0.16] bg-[#C1984C] transition-transform duration-[500ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
                      />
                      <p className="mt-3.5 max-w-[46ch] text-sm leading-relaxed text-[#F4F0E8]/88 transition-colors duration-300 group-hover:text-[#FAF8F3]">
                        {category.tileDescription}
                      </p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.12em] text-[#D9C8AC]/75">
                        {category.occasions.length > 0
                          ? `${category.occasions.length} occasions`
                          : "Dedicated destination brief"}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: CHARCOAL VISUAL BREAK (Component F) */}
      <FullWidthVisualStatement
        eyebrow="BEYOND THE INVITATION"
        headlineLines={["There is more to an occasion", "than the occasion itself."]}
        mobileHeadlineLines={["There is more to", "an occasion than", "the occasion itself."]}
        imageKey="detail-menu"
        caption="A finished spread prepared to meet the pace and character of the gathering."
        surface="charcoal"
        fragments={[
          {
            label: "THE MENU",
            text: "Food shaped around the people, traditions and dietary preferences around the table.",
          },
          {
            label: "THE SETTING",
            text: "Every room, lawn or venue layout changes how hospitality should be composed.",
          },
          {
            label: "THE PEOPLE",
            text: "Service paced around real conversations, rituals and moments rather than interrupting them.",
          },
        ]}
      />

      {/* SECTION 05: INTERACTIVE HORIZONTAL EVENT STORIES (No autoplay; selected frame enlarges) */}
      <section
        data-header-theme="light"
        className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28 lg:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-6 border-b border-[#252A23]/14 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">EVENT STORIES</p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={["Every gathering has", "its own rhythm."]}
                mobile={["Every gathering", "has its own", "rhythm."]}
              />
            </div>
            <p className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              Select a setting below to focus its visual story, or step straight into its dedicated
              chapter.
            </p>
          </div>

          {/* Desktop interactive expanding horizontal strip; Mobile smooth horizontal scroll */}
          <div
            data-testid="event-stories-strip"
            className="mt-10 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:overflow-visible lg:pb-0"
          >
            {eventCategories.map((cat, idx) => {
              const isSelected = idx === selectedStoryIndex;
              const imgKey = storyImageBySlug[cat.slug] ?? cat.heroImageKey;
              const media = eventMedia[imgKey];

              return (
                <div
                  key={cat.slug}
                  className={`relative shrink-0 overflow-hidden bg-[#161915] transition-[flex-grow,width] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    isSelected
                      ? "w-[310px] sm:w-[400px] lg:w-auto lg:flex-[2.4]"
                      : "w-[230px] sm:w-[270px] lg:w-auto lg:flex-1"
                  }`}
                >
                  <div className="relative h-[400px] w-full lg:h-[480px]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
                        isSelected ? "scale-[1.03]" : "scale-100 opacity-82"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/95 via-[#161915]/40 to-[#161915]/30"
                    />

                    <div className="relative z-10 flex h-full flex-col justify-between p-5 text-[#FAF8F3] md:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="t-num text-[#C1984C]">{cat.number}</span>
                        {!isSelected ? (
                          <button
                            type="button"
                            onClick={() => setSelectedStoryIndex(idx)}
                            aria-label={`Focus ${cat.name} story`}
                            className="min-h-[36px] cursor-pointer text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D9C8AC] transition-colors hover:text-[#FAF8F3]"
                          >
                            Focus
                          </button>
                        ) : (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C1984C]">
                            Selected
                          </span>
                        )}
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedStoryIndex(idx)}
                          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C]"
                        >
                          <h3 className="font-display text-2xl text-[#FAF8F3] md:text-3xl">
                            {cat.name}
                          </h3>
                        </button>
                        {isSelected ? (
                          <div className="menu-text-enter mt-3">
                            <p className="text-sm leading-relaxed text-[#F4F0E8]/85">
                              {cat.heroSupporting}
                            </p>
                            <Link
                              to="/events/$category"
                              params={{ category: cat.slug }}
                              className="group mt-4 inline-flex min-h-[40px] items-center gap-2 border-b border-[#C1984C] pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C1984C] transition-colors hover:border-[#FAF8F3] hover:text-[#FAF8F3]"
                            >
                              <span>View {cat.name}</span>
                              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06: THE DIAMOND EXPERIENCE (Full-width opening photo + 3 substantial visual chapters) */}
      <section
        data-header-theme="light"
        className="bg-[#FAF8F3] py-20 text-[#252A23] md:py-28 lg:py-32"
      >
        <div className="editorial-grid">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#7A382B]">{eventsLandingCopy.experience.eyebrow}</p>
              <Heading
                className="mt-4 text-[#252A23]"
                lines={["A little more thought goes", "into every table."]}
                mobile={["A little more", "thought goes into", "every table."]}
              />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="t-body text-[#4A5046]">{eventsLandingCopy.experience.body}</p>
              <Link
                to="/diamond-experience"
                className="group mt-6 inline-flex min-h-[46px] items-center gap-3 border border-[#252A23] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#252A23] transition-colors duration-250 hover:border-[#9E7832] hover:bg-[#9E7832] hover:text-[#FAF8F3]"
              >
                <span>{eventsLandingCopy.experience.ctaLabel}</span>
                <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Full-width anchor photograph */}
          <div
            data-clip=""
            className="relative mt-10 aspect-[16/9] w-full overflow-hidden bg-[#161915] lg:mt-12 lg:aspect-[21/9]"
          >
            <img
              src={experienceHero.src}
              alt={experienceHero.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Three substantial visual chapters: 01 The menu, 02 The rhythm, 03 The setting */}
          <div className="mt-14 space-y-16 md:mt-20 md:space-y-20">
            {eventsLandingCopy.pillars.items.map((item, idx) => {
              const primary = eventMedia[item.primaryImageKey];
              const secondary = eventMedia[item.secondaryImageKey];
              const reverse = idx === 1;

              return (
                <article
                  key={item.number}
                  className="grid items-center gap-8 border-t border-[#252A23]/14 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16"
                >
                  <div className={`lg:col-span-7 ${reverse ? "lg:order-2 lg:col-start-6" : ""}`}>
                    <div className="grid grid-cols-12 items-end gap-4">
                      <div className="relative col-span-8 aspect-[4/3] overflow-hidden bg-[#161915]">
                        <img
                          src={primary.src}
                          alt={primary.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="relative col-span-4 aspect-[3/4] overflow-hidden bg-[#161915]">
                        <img
                          src={secondary.src}
                          alt={secondary.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    data-reveal=""
                    className={`lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-3xl font-medium tabular-nums text-[#9E7832] md:text-4xl">
                        {item.number}
                      </span>
                      <span className="eyebrow text-[#7A382B]">{item.label}</span>
                    </div>
                    <h3 className="display-lg mt-3 text-[#252A23]">{item.headline}</h3>
                    <p className="t-body mt-4 text-[#4A5046]">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07: GALLERY (6-8 varied proportions + Lightbox) */}
      <EventGalleryMosaic
        eyebrow="A LOOK AT DIAMOND EVENTS"
        headline="The moments around the table."
        body={eventsLandingCopy.gallery.body}
        imageKeys={landingGalleryKeys}
        ctaLabel="EXPLORE THE GALLERY"
        surface="paper"
        variant="mosaic"
      />

      {/* SECTION 08: FINAL FULL-WIDTH DARK CTA */}
      <EventEnquiryBand
        eyebrow={eventsLandingCopy.closing.eyebrow}
        headline={eventsLandingCopy.closing.headline}
        body={eventsLandingCopy.closing.body}
        ctaLabel="PLAN YOUR EVENT"
        backdropKey="wedding-hall"
        fullBleed
        secondaryLink={{ label: "Explore the Diamond Menu", to: "/menu" }}
      />
    </>
  );
}
