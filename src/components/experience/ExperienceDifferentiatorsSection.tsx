import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { SegmentedChapterSelect, type EditorialTabItem } from "@/components/editorial-controls";
import {
  LUXURY_EASE,
  LuxuryReveal,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import {
  experienceDifferentiators,
  experienceDifferentiatorsIntro,
  getNextAccordionIndex,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";
import { useClientReducedMotion } from "@/lib/use-hydrated";

export function ExperienceDifferentiatorsSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [previousVisualIndex, setPreviousVisualIndex] = useState(0);
  const prefersReducedMotion = useClientReducedMotion();

  const displayIndex = hoveredIndex ?? expandedIndex;
  const displayIndexRef = useRef(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const mobileTabs = useMemo<EditorialTabItem[]>(
    () =>
      experienceDifferentiators.map((item) => ({
        id: item.id,
        prefix: item.number,
        label: item.label.split(" ").slice(0, 2).join(" "),
      })),
    [],
  );

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) return;
    experienceDifferentiators.forEach((item) => {
      const img = new Image();
      img.src = experienceMedia[item.imageKey].src;
    });
  }, []);

  useEffect(() => {
    if (displayIndex !== displayIndexRef.current) {
      setPreviousVisualIndex(displayIndexRef.current);
      displayIndexRef.current = displayIndex;
    }
  }, [displayIndex]);

  const handleSelect = useCallback((idx: number) => {
    setExpandedIndex(idx);
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const nextIdx = getNextAccordionIndex(idx, event.key, experienceDifferentiators.length);
    if (nextIdx === null) return;
    event.preventDefault();
    buttonRefs.current[nextIdx]?.focus();
    setExpandedIndex(nextIdx);
  }, []);

  const activeItem = experienceDifferentiators[displayIndex] ?? experienceDifferentiators[0]!;
  const previousItem =
    experienceDifferentiators[previousVisualIndex] ?? experienceDifferentiators[0]!;
  const activeMedia = experienceMedia[activeItem.imageKey];
  const previousMedia = experienceMedia[previousItem.imageKey];

  return (
    <section
      id="what-makes-diamond-different"
      aria-labelledby="differentiators-heading"
      data-header-theme="light"
      className="border-t border-ink/10 bg-ivory py-14 text-ink md:py-32"
    >
      <div className="editorial-grid">
        {/* Compact Section Introduction */}
        <LuxuryReveal className="grid items-end gap-4 pb-8 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold/70" />
              <span>{experienceDifferentiatorsIntro.eyebrow}</span>
            </p>
            <div id="differentiators-heading" className="mt-3.5">
              <MaskedEditorialLines
                as="h2"
                lines={experienceDifferentiatorsIntro.headlineLines}
                className="t-h2 text-balance text-ink"
              />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5 lg:col-start-8">
            {experienceDifferentiatorsIntro.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`t-body text-ink/72 ${idx > 0 ? "hidden md:block" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </LuxuryReveal>

        {/* MOBILE (< 1024px): Compact 01–07 Pillar Selector */}
        <div className="lg:hidden">
          <SegmentedChapterSelect
            items={mobileTabs}
            activeId={
              (experienceDifferentiators[expandedIndex] ?? experienceDifferentiators[0]!).id
            }
            onSelect={(id) => {
              const idx = experienceDifferentiators.findIndex((item) => item.id === id);
              if (idx >= 0) setExpandedIndex(idx);
            }}
            ariaLabel="Seven Diamond differentiators"
            layoutId="experience-diff-tab"
            tone="light"
          />

          <div className="mt-4 overflow-hidden border border-ink/14 bg-linen/55">
            {(() => {
              const mobileItem =
                experienceDifferentiators[expandedIndex] ?? experienceDifferentiators[0]!;
              const mobileMedia = experienceMedia[mobileItem.imageKey];
              return (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={mobileItem.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.28,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                      <img
                        {...buildResponsiveImageProps(mobileMedia.src, "card")}
                        alt={mobileMedia.alt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`editorial-photo h-full w-full object-cover ${mobileMedia.objectPosition ?? "object-center"}`}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/80 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between text-ivory">
                        <span className="eyebrow text-gold">{mobileItem.label}</span>
                        <span className="t-num font-display text-lg leading-none text-ivory">
                          {mobileItem.number} / 07
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-display text-[21px] font-medium leading-[1.2] text-ink">
                        {mobileItem.headline}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink/74">
                        {mobileItem.paragraphs[0]}
                      </p>

                      {mobileItem.linkTo && mobileItem.linkLabel ? (
                        <div className="mt-3.5">
                          <Link
                            to={mobileItem.linkTo}
                            className="group inline-flex min-h-[44px] items-center gap-2.5 border-b border-antique-gold/45 pb-0.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-antique-gold transition-colors hover:border-ink hover:text-ink"
                          >
                            <span>{mobileItem.linkLabel}</span>
                            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      ) : null}

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedIndex((prev) =>
                              prev <= 0 ? experienceDifferentiators.length - 1 : prev - 1,
                            )
                          }
                          aria-label="Previous pillar"
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                        >
                          <ArrowLeft className="size-3.5" aria-hidden="true" />
                          <span>Prev</span>
                        </button>

                        <span className="t-num text-[11px] uppercase tracking-[0.16em] text-antique-gold">
                          {mobileItem.number} of 07
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedIndex(
                              (prev) => (prev + 1) % experienceDifferentiators.length,
                            )
                          }
                          aria-label="Next pillar"
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ink/18 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-antique-gold hover:text-antique-gold"
                        >
                          <span>Next</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              );
            })()}
          </div>
        </div>

        {/* Desktop Two-Column Interactive Image Accordion (>= 1024px) */}
        <div
          data-diff-accordion=""
          data-active-diff={activeItem.number}
          className="hidden grid-cols-1 items-start gap-8 lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12"
        >
          {/* LEFT 5 COLUMNS: Seven-Item Editorial Accordion */}
          <div className="lg:col-span-5" onMouseLeave={() => setHoveredIndex(null)}>
            <div className="border-t border-ink/10">
              {experienceDifferentiators.map((item, idx) => {
                const isExpanded = idx === expandedIndex;
                const isVisualFocus = idx === displayIndex;
                const itemMedia = experienceMedia[item.imageKey];
                const panelId = `diff-panel-${item.id}`;
                const triggerId = `diff-trigger-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="border-b border-ink/10"
                    onMouseEnter={() => setHoveredIndex(idx)}
                  >
                    <button
                      ref={(el) => {
                        buttonRefs.current[idx] = el;
                      }}
                      id={triggerId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => handleSelect(idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="group flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold md:min-h-[64px] md:py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`t-num font-display text-[20px] leading-none transition-colors duration-200 md:text-[22px] ${
                            isExpanded || isVisualFocus
                              ? "text-antique-gold"
                              : "text-ink/45 group-hover:text-antique-gold"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[17px] font-medium leading-[1.2] tracking-[0.01em] transition-colors duration-200 md:text-[18.5px] ${
                            isExpanded || isVisualFocus
                              ? "text-ink"
                              : "text-ink/70 group-hover:text-ink"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-200 ${
                          isExpanded ? "text-antique-gold" : "text-ink/50 group-hover:text-ink"
                        }`}
                      >
                        {isExpanded ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-350 ease-out ${
                        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pl-7 pr-1 pt-1 md:pb-6 md:pl-10 md:pr-2">
                          <div className="mb-3.5 aspect-[16/10] w-full overflow-hidden bg-ink lg:hidden">
                            <img
                              {...buildResponsiveImageProps(itemMedia.src, "card")}
                              alt={itemMedia.alt}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className={`editorial-photo h-full w-full object-cover ${itemMedia.objectPosition ?? "object-center"}`}
                            />
                          </div>

                          <div className="font-display text-[19px] font-medium leading-[1.22] text-ink md:text-[22px]">
                            {item.headline}
                          </div>

                          <div className="mt-2 space-y-2.5">
                            {item.paragraphs.map((paragraph, pIdx) => (
                              <p
                                key={paragraph}
                                className={`text-[14.5px] leading-[1.6] text-ink/70 md:text-[15px] md:leading-[1.64] ${
                                  pIdx > 0 ? "hidden md:block" : ""
                                }`}
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {item.linkTo && item.linkLabel ? (
                            <div className="mt-4">
                              <Link
                                to={item.linkTo}
                                className="group inline-flex items-center gap-2.5 border-b border-antique-gold/40 pb-0.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-antique-gold transition-colors hover:border-ink hover:text-ink"
                              >
                                {item.linkLabel}
                                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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

          {/* RIGHT 7 COLUMNS: Sticky Coordinated Editorial Image Stage */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div className="mb-3 flex items-baseline justify-between border-b border-ink/10 pb-2.5 text-[10.5px] uppercase tracking-[0.16em]">
              <span className="t-num font-medium text-antique-gold">
                FIG. {activeItem.number} · {activeItem.label}
              </span>
              <span className="text-ink/55">SEVEN PILLARS</span>
            </div>

            <div
              data-diff-stage=""
              data-stage-image={activeItem.id}
              className="relative h-[640px] w-full overflow-hidden bg-ink"
            >
              {previousItem.id !== activeItem.id ? (
                <img
                  src={previousMedia.src}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`editorial-photo absolute inset-0 h-full w-full object-cover opacity-20 transition-opacity duration-500 ${previousMedia.objectPosition ?? "object-center"}`}
                />
              ) : null}

              <AnimatePresence initial={false}>
                <motion.img
                  key={activeItem.id}
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.52, ease: LUXURY_EASE }}
                  className={`editorial-photo absolute inset-0 h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
                />
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`caption-${activeItem.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 p-8 xl:p-10"
                >
                  <div className="max-w-[520px]">
                    <p className="eyebrow text-gold">
                      {activeItem.number} / {activeItem.label}
                    </p>
                    <div className="font-display mt-2 text-[28px] font-normal leading-[1.15] text-ivory">
                      {activeItem.headline}
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.58] text-ivory/78">
                      {activeItem.imageCaption}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="t-num font-display shrink-0 text-[78px] leading-[0.82] tracking-[-0.04em] text-gold/90"
                  >
                    {activeItem.number}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Section Closing Line */}
        <div className="mt-8 border-t border-ink/10 pt-5 md:mt-14 md:pt-6">
          <p className="font-display !italic text-[21px] font-normal leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
            {experienceDifferentiatorsIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
