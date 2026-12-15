import { AnimatePresence, motion } from "framer-motion";
import { useState, type KeyboardEvent } from "react";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import { getEditorialIndexState, getEditorialPlateSlot } from "@/lib/editorial-layouts";
import { cuisineCollectionItems, cuisineSectionCopy } from "@/lib/menu-data";
import { menuFoodMedia } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export function CuisineCollectionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const indexState = getEditorialIndexState(activeIndex, cuisineCollectionItems.length);
  const activeCuisine = cuisineCollectionItems[indexState.index] ?? cuisineCollectionItems[0]!;
  const activeAsset = menuFoodMedia[activeCuisine.imageKey];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((idx + 1) % cuisineCollectionItems.length);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex(
        (idx - 1 + cuisineCollectionItems.length) % cuisineCollectionItems.length,
      );
    }
  };

  return (
    <section
      id="cuisine-collection"
      data-header-theme="dark"
      data-testid="cuisine-tasting-folio"
      data-active-cuisine={activeCuisine.id}
      className="border-t border-ivory/10 bg-ink py-20 text-ivory md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Section header — crisp upright typography */}
        <LuxuryReveal className="grid items-end gap-8 border-b border-ivory/15 pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
              <p className="eyebrow text-gold">{cuisineSectionCopy.eyebrow}</p>
            </div>
            <h2 className="menu-section-title mt-4 not-italic text-ivory">
              {cuisineSectionCopy.headline}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-body text-ivory/78">{cuisineSectionCopy.supporting}</p>
          </div>
        </LuxuryReveal>

        {/* DESKTOP (>= 1024px): Interactive Sticky Split Tasting Folio */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT 6 COLS: Monumental Vertical Index of 10 Cuisines */}
          <div
            role="tablist"
            aria-label="Curated cuisines"
            aria-orientation="vertical"
            className="border-t border-ivory/15 lg:col-span-6"
          >
            {cuisineCollectionItems.map((cuisine, idx) => {
              const isSelected = idx === indexState.index;
              return (
                <button
                  key={cuisine.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-cuisine-id={cuisine.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group relative block w-full cursor-pointer border-b border-ivory/12 py-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="cuisine-active-hairline"
                      transition={{ duration: 0.38, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-gold"
                    />
                  ) : null}

                  <div className="flex items-baseline justify-between gap-6">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`t-num text-xs transition-colors duration-300 ${
                          isSelected ? "text-gold" : "text-ivory/35 group-hover:text-gold/75"
                        }`}
                      >
                        {cuisine.number}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.65rem,2.35vw,2.35rem)] font-normal not-italic leading-[1.08] tracking-[-0.02em] transition-all duration-300 ${
                          isSelected
                            ? "translate-x-1.5 text-ivory"
                            : "text-ivory/52 group-hover:translate-x-1 group-hover:text-ivory/88"
                        }`}
                      >
                        {cuisine.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-px shrink-0 transition-all duration-300 ${
                        isSelected
                          ? "w-10 bg-gold"
                          : "w-3 bg-ivory/18 group-hover:w-6 group-hover:bg-gold/60"
                      }`}
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected ? (
                      <motion.p
                        key={`desc-${cuisine.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden pl-10 pr-6 pt-3 text-[14.5px] leading-[1.68] text-ivory/74"
                      >
                        {cuisine.description}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* RIGHT 6 COLS: Sticky Monumental Dish Plate + 10-Plate Contact Sheet Filmstrip */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-ivory/15 pb-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="text-gold">
                PLATE {indexState.counterLabel} · {activeCuisine.title}
              </span>
              <span className="text-ivory/48">LIVE KITCHEN REPERTOIRE</span>
            </div>

            <div className="relative mt-4 aspect-[5/4] max-h-[54vh] w-full overflow-hidden bg-ink">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCuisine.id}
                  initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.45, scale: 1.04 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.52, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <img
                    {...buildResponsiveImageProps(activeAsset.src, "feature", { eager: true })}
                    alt={activeAsset.alt}
                    className={`editorial-photo h-full w-full object-cover ${activeAsset.objectPosition ?? "object-center"}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-6 bottom-5 z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold">
                    {activeCuisine.number} / CUISINE
                  </p>
                  <p className="mt-1 font-display text-2xl not-italic text-ivory">
                    {activeCuisine.title}
                  </p>
                </div>
              </div>
            </div>

            {/* 10-Plate Archival Contact Sheet Strip */}
            <div className="mt-3 grid grid-cols-10 gap-1.5">
              {cuisineCollectionItems.map((cuisine, idx) => {
                const thumb = menuFoodMedia[cuisine.imageKey];
                const isSelected = idx === indexState.index;
                return (
                  <button
                    key={`thumb-${cuisine.id}`}
                    type="button"
                    aria-label={`View ${cuisine.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative aspect-square cursor-pointer overflow-hidden transition-all duration-300 ${
                      isSelected
                        ? "ring-1 ring-gold ring-offset-2 ring-offset-ink opacity-100"
                        : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <img
                      {...buildResponsiveImageProps(thumb.src, "card")}
                      alt=""
                      className="editorial-photo h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): Asymmetric Editorial Tasting Plates */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:hidden">
          {cuisineCollectionItems.map((cuisine, idx) => {
            const asset = menuFoodMedia[cuisine.imageKey];
            const slot = getEditorialPlateSlot(idx, cuisineCollectionItems.length);
            return (
              <article
                key={cuisine.id}
                data-cuisine-id={cuisine.id}
                className={`md:col-span-6 ${slot.offsetClass}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(asset.src, "card")}
                    alt={asset.alt}
                    className={`editorial-photo h-full w-full object-cover ${asset.objectPosition ?? "object-center"}`}
                  />
                </div>
                <div className="mt-4 border-t border-ivory/15 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="t-num text-gold">{cuisine.number}</span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-ivory/45">
                      CUISINE
                    </span>
                  </div>
                  <h3 className="menu-cuisine-title mt-2 not-italic text-ivory">{cuisine.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.64] text-ivory/74">
                    {cuisine.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Symmetric closing culinary note band spanning full grid width */}
        <LuxuryReveal
          delay={0.08}
          className="mt-16 grid items-center gap-6 border-t border-ivory/16 pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold">{cuisineSectionCopy.closingLabel}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[15.5px] leading-[1.68] text-ivory/78">
              {cuisineSectionCopy.closingBody}
            </p>
          </div>
        </LuxuryReveal>
      </div>
    </section>
  );
}
