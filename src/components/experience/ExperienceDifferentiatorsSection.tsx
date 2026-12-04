import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Heading } from "@/components/internal";
import {
  experienceDifferentiators,
  experienceDifferentiatorsIntro,
  getNextAccordionIndex,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

export function ExperienceDifferentiatorsSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [previousVisualIndex, setPreviousVisualIndex] = useState(0);

  const displayIndex = hoveredIndex ?? expandedIndex;
  const displayIndexRef = useRef(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  /** Preload all 7 differentiator images so stage switches happen without delay or flicker. */
  useEffect(() => {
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
      className="border-t border-[#252A23]/12 bg-[#F4F0E8] py-14 text-[#252A23] md:py-16 lg:py-20"
    >
      <div className="editorial-grid">
        {/* Compact Section Introduction */}
        <div className="grid items-end gap-6 pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{experienceDifferentiatorsIntro.eyebrow}</p>
            <div id="differentiators-heading" className="mt-3.5 text-[#252A23]">
              <Heading lines={[...experienceDifferentiatorsIntro.headlineLines]} />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5 lg:col-start-8">
            {experienceDifferentiatorsIntro.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[15.5px] leading-[1.64] text-[#4A5046] md:text-[16px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Two-Column Interactive Image Accordion (Left 5 cols / Right 7 cols fixed 650px stage) */}
        <div
          data-diff-accordion=""
          data-active-diff={activeItem.number}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
        >
          {/* LEFT 5 COLUMNS: Seven-Item Editorial Accordion */}
          <div
            className="lg:col-span-5"
            onMouseLeave={() => setHoveredIndex(null)}
          >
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
                              src={itemMedia.src}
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

          {/* RIGHT 7 COLUMNS: Fixed-Height (650px) Coordinated Editorial Image Stage */}
          <div className="hidden lg:col-span-7 lg:block">
            <div
              data-diff-stage=""
              data-stage-image={activeItem.id}
              className="relative h-[650px] w-full overflow-hidden bg-[#161915]"
            >
              {/* Outgoing photograph dims smoothly beneath the incoming clip reveal */}
              {previousItem.id !== activeItem.id ? (
                <img
                  src={previousMedia.src}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover opacity-20 transition-opacity duration-500 ${previousMedia.objectPosition ?? "object-center"}`}
                />
              ) : null}

              {/* Incoming photograph reveals through directional clip mask + restrained 1.025 -> 1 settle */}
              <img
                key={activeItem.id}
                src={activeMedia.src}
                alt={activeMedia.alt}
                decoding="async"
                className={`exp-stage-reveal absolute inset-0 h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
              />

              {/* Subtle Bottom Gradient Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161915]/86 via-[#161915]/18 to-transparent"
              />

              {/* Active Number + Caption Overlay */}
              <div
                key={`caption-${activeItem.id}`}
                className="exp-copy-enter absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 p-8 xl:p-10"
              >
                <div className="max-w-[520px]">
                  <p className="eyebrow text-[#C1984C]">
                    {activeItem.number} / {activeItem.label}
                  </p>
                  <div className="font-display mt-2 text-[26px] font-medium leading-[1.18] text-[#FAF8F3]">
                    {activeItem.headline}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#FAF8F3]/78">
                    {activeItem.imageCaption}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="font-display shrink-0 text-[76px] leading-[0.82] tracking-[-0.04em] text-[#C1984C]/92 tabular-nums"
                >
                  {activeItem.number}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Closing Line */}
        <div className="mt-10 border-t border-[#252A23]/14 pt-6">
          <p className="font-display text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-[#252A23] md:text-[26px]">
            {experienceDifferentiatorsIntro.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
