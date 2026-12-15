import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import { Heading } from "@/components/internal";
import {
  experienceDifferentiators,
  experienceDifferentiatorsIntro,
  getNextAccordionIndex,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export function ExperienceDifferentiatorsSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [previousVisualIndex, setPreviousVisualIndex] = useState(0);

  const displayIndex = hoveredIndex ?? expandedIndex;
  const displayIndexRef = useRef(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Only preload on desktop hover-capable viewports so mobile doesn't waste data on collapsed items.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) return;
    experienceDifferentiators.forEach((item) => {
      const img = new Image();
      img.src = experienceMedia[item.imageKey].src;
    });
  }, []);

  /** Track previous image index cleanly for cross-fade + directional clip transition. */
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
      className="border-t border-ink/10 bg-ivory py-24 text-ink md:py-32"
    >
      <div className="editorial-grid">
        {/* Compact Section Introduction */}
        <LuxuryReveal className="grid items-end gap-6 pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-3 text-antique-gold">
              <span aria-hidden="true" className="h-px w-8 bg-antique-gold/65" />
              <span>{experienceDifferentiatorsIntro.eyebrow}</span>
            </p>
            <div id="differentiators-heading" className="mt-4 text-ink">
              <Heading lines={[...experienceDifferentiatorsIntro.headlineLines]} animate={false} />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5 lg:col-start-8">
            {experienceDifferentiatorsIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body text-ink/72">
                {paragraph}
              </p>
            ))}
          </div>
        </LuxuryReveal>

        {/* Two-Column Interactive Image Accordion (Left 5 cols / Right 7 cols fixed 650px stage) */}
        <div
          data-diff-accordion=""
          data-active-diff={activeItem.number}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
        >
          {/* LEFT 5 COLUMNS: Seven-Item Editorial Accordion */}
          <div className="lg:col-span-5" onMouseLeave={() => setHoveredIndex(null)}>
            <div className="border-t border-[#252A23]/16">
              {experienceDifferentiators.map((item, idx) => {
                const isExpanded = idx === expandedIndex;
                const isVisualFocus = idx === displayIndex;
                const itemMedia = experienceMedia[item.imageKey];
                const panelId = `diff-panel-${item.id}`;
                const triggerId = `diff-trigger-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="border-b border-[#252A23]/16"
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
                      className="group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`font-display text-[20px] leading-none tabular-nums transition-colors duration-200 md:text-[22px] ${
                            isExpanded || isVisualFocus
                              ? "text-[#9E7832]"
                              : "text-[#4A5046]/60 group-hover:text-[#9E7832]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[17px] font-medium leading-[1.2] tracking-[0.01em] transition-colors duration-200 md:text-[18.5px] ${
                            isExpanded || isVisualFocus
                              ? "text-[#161915]"
                              : "text-[#252A23]/78 group-hover:text-[#161915]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-200 ${
                          isExpanded
                            ? "text-[#9E7832]"
                            : "text-[#4A5046]/65 group-hover:text-[#161915]"
                        }`}
                      >
                        {isExpanded ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>

                    {/* Smooth Grid-Rows Expansion (Only one item open at a time) */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-350 ease-out ${
                        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-6 pl-9 pr-2 pt-1 md:pl-10">
                          {/* Mobile & Tablet Inline Image inside the expanded item */}
                          <div className="mb-4 aspect-[16/10] w-full overflow-hidden bg-[#252A23] lg:hidden">
                            <img
                              {...buildResponsiveImageProps(itemMedia.src, "card")}
                              alt={itemMedia.alt}
                              loading="lazy"
                              decoding="async"
                              className={`h-full w-full object-cover ${itemMedia.objectPosition ?? "object-center"}`}
                            />
                          </div>

                          <div className="font-display text-[20px] font-medium leading-[1.22] text-[#161915] md:text-[22px]">
                            {item.headline}
                          </div>

                          <div className="mt-2.5 space-y-2.5">
                            {item.paragraphs.map((paragraph) => (
                              <p
                                key={paragraph}
                                className="text-[15px] leading-[1.64] text-[#4A5046]"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {item.linkTo && item.linkLabel ? (
                            <div className="mt-4">
                              <Link
                                to={item.linkTo}
                                className="group inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#9E7832] transition-colors hover:text-[#161915]"
                              >
                                {item.linkLabel}
                                <ArrowRight className="ih-arrow size-3.5" />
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
            <div
              data-diff-stage=""
              data-stage-image={activeItem.id}
              className="relative h-[660px] w-full overflow-hidden bg-ink"
            >
              {/* Outgoing photograph remains softly beneath the incoming crossfade */}
              {previousItem.id !== activeItem.id ? (
                <img
                  src={previousMedia.src}
                  alt=""
                  aria-hidden="true"
                  className={`editorial-photo absolute inset-0 h-full w-full object-cover opacity-20 transition-opacity duration-500 ${previousMedia.objectPosition ?? "object-center"}`}
                />
              ) : null}

              {/* Smooth Framer Motion crossfade + calm settle */}
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeItem.id}
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className={`editorial-photo absolute inset-0 h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
                />
              </AnimatePresence>

              {/* Subtle Bottom Gradient Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
              />

              {/* Active Number + Caption Overlay */}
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
                    className="font-display shrink-0 text-[78px] leading-[0.82] tracking-[-0.04em] text-gold/90 tabular-nums"
                  >
                    {activeItem.number}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Section Closing Line */}
        <div className="mt-14 border-t border-ink/14 pt-6">
          <p className="font-display text-[24px] font-normal leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">
            {experienceDifferentiatorsIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
