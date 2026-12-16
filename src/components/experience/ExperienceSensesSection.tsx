import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMemo, useState, type KeyboardEvent } from "react";
import { SegmentedChapterSelect, type EditorialTabItem } from "@/components/editorial-controls";
import { LUXURY_EASE, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import {
  experienceSenseBands,
  experienceSensesIntro,
  type SensePanelTone,
} from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";
import { useClientReducedMotion } from "@/lib/use-hydrated";

function getBandPalette(tone: SensePanelTone) {
  switch (tone) {
    case "ochre":
      return {
        surface: "bg-gold text-ink",
        eyebrow: "text-ink/80",
        hindi: "text-ink",
        headline: "text-ink",
        copy: "text-ink/85 font-medium",
        rule: "bg-ink/25",
      };
    case "olive":
      return {
        surface: "bg-linen text-ink",
        eyebrow: "text-antique-gold",
        hindi: "text-ink",
        headline: "text-ink",
        copy: "text-ink/78",
        rule: "bg-antique-gold/45",
      };
    case "charcoal":
      return {
        surface: "bg-[#1c201b] text-ivory border-t border-ivory/15",
        eyebrow: "text-gold",
        hindi: "text-ivory",
        headline: "text-ivory",
        copy: "text-ivory/80",
        rule: "bg-gold/50",
      };
    case "deep-charcoal":
    default:
      return {
        surface: "bg-[#151814] text-ivory border-t border-ivory/15",
        eyebrow: "text-gold",
        hindi: "text-ivory",
        headline: "text-ivory",
        copy: "text-ivory/80",
        rule: "bg-gold/50",
      };
  }
}

export function ExperienceSensesSection() {
  const [activeSenseIdx, setActiveSenseIdx] = useState(0);
  const prefersReducedMotion = useClientReducedMotion();

  const senseTabs = useMemo<EditorialTabItem[]>(
    () =>
      experienceSenseBands.map((band) => ({
        id: band.id,
        prefix: band.number,
        label: band.label.replace(/^\d+\s*\/\s*THE\s+/i, ""),
      })),
    [],
  );

  const activeBand = experienceSenseBands[activeSenseIdx] ?? experienceSenseBands[0]!;
  const activeMedia = experienceMedia[activeBand.imageKey];
  const activePalette = getBandPalette(activeBand.panelTone);

  const handleDesktopTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const len = experienceSenseBands.length;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setActiveSenseIdx((idx + 1) % len);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveSenseIdx((idx - 1 + len) % len);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveSenseIdx(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveSenseIdx(len - 1);
    }
  };

  return (
    <section
      id="five-senses"
      aria-labelledby="senses-heading"
      data-header-theme="dark"
      className="overflow-x-clip bg-ink py-14 text-ivory md:py-24"
    >
      {/* Opening Header */}
      <div className="editorial-grid pb-6 md:pb-12">
        <div className="grid items-end gap-4 border-b border-ivory/15 pb-7 md:pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>{experienceSensesIntro.eyebrow}</span>
            </p>
            <div id="senses-heading" className="mt-3.5">
              <MaskedEditorialLines
                as="h2"
                lines={experienceSensesIntro.headlineLines}
                className="t-h2 text-balance text-ivory"
              />
            </div>
          </div>

          <div className="space-y-2.5 lg:col-span-4 lg:col-start-9">
            {experienceSensesIntro.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={`text-[14.5px] leading-[1.6] md:text-[15px] md:leading-[1.62] ${
                  idx === 2 ? "text-ivory/95" : "text-ivory/76"
                } ${idx > 0 ? "hidden md:block" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile (< md): Interactive 5-Sense Colour-Blocked Selector */}
      <div className="editorial-grid md:hidden">
        <SegmentedChapterSelect
          items={senseTabs}
          activeId={activeBand.id}
          onSelect={(id) => {
            const idx = experienceSenseBands.findIndex((band) => band.id === id);
            if (idx >= 0) setActiveSenseIdx(idx);
          }}
          ariaLabel="Five senses of the Diamond experience"
          layoutId="experience-sense-tab-mobile"
          tone="dark"
        />

        <div className="mt-4 overflow-hidden border border-ivory/18">
          <motion.article
            key={`mob-${activeBand.id}`}
            data-sense-mobile-card={activeBand.id}
            initial={prefersReducedMotion ? false : { opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: LUXURY_EASE }}
          >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`editorial-photo h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
                />
                <div className="pointer-events-none absolute bottom-3 left-3.5 bg-ink/84 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                  {activeBand.label}
                </div>
              </div>

              <div className={`px-5 py-5 ${activePalette.surface}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className={`eyebrow ${activePalette.eyebrow}`}>{activeBand.label}</p>
                  <span
                    lang="hi"
                    className={`font-rozha overflow-visible text-[2.4rem] leading-[1.18] ${activePalette.hindi}`}
                  >
                    {activeBand.hindi}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`my-2.5 block h-px w-10 ${activePalette.rule}`}
                />
                <h3
                  className={`font-display text-[20px] font-medium leading-[1.2] ${activePalette.headline}`}
                >
                  {activeBand.headline}
                </h3>
                <p className={`mt-2 text-[14px] leading-[1.58] ${activePalette.copy}`}>
                  {activeBand.copy}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-current/15 pt-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSenseIdx((prev) =>
                        prev <= 0 ? experienceSenseBands.length - 1 : prev - 1,
                      )
                    }
                    aria-label="Previous sense"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-current/25 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
                  >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="t-num text-[11px] uppercase tracking-[0.16em] opacity-80">
                    {activeBand.number} / 05
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveSenseIdx((prev) => (prev + 1) % experienceSenseBands.length)
                    }
                    aria-label="Next sense"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-current/25 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
                  >
                    <span>Next</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
        </div>
      </div>

      {/* Desktop & Tablet (md+): Composed Selectable 5-Sense Spread (Single Screen, Zero 2,150px Stack) */}
      <div className="editorial-grid hidden md:block">
        <div className="grid items-stretch gap-8 md:grid-cols-12 lg:gap-12">
          {/* LEFT 5 COLS: Interactive Index of the 5 Senses */}
          <div className="flex flex-col justify-between md:col-span-5">
            <div
              role="tablist"
              aria-label="Five senses selector"
              aria-orientation="vertical"
              className="divide-y divide-ivory/15 border-y border-ivory/15"
            >
              {experienceSenseBands.map((band, idx) => {
                const isSelected = idx === activeSenseIdx;
                return (
                  <button
                    key={band.id}
                    id={`sense-${band.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-sense-tab={band.id}
                    onMouseEnter={() => setActiveSenseIdx(idx)}
                    onClick={() => setActiveSenseIdx(idx)}
                    onKeyDown={(e) => handleDesktopTabKeyDown(e, idx)}
                    className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      isSelected ? "text-ivory" : "text-ivory/55 hover:text-ivory/90"
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="desktop-sense-active-rule"
                        transition={{ duration: prefersReducedMotion ? 0.01 : 0.34, ease: LUXURY_EASE }}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-[2px] bg-gold"
                      />
                    ) : null}

                    <span className="flex min-w-0 items-baseline gap-4 pl-4">
                      <span
                        className={`t-num text-xs transition-colors ${
                          isSelected ? "text-gold" : "text-ivory/40 group-hover:text-gold/75"
                        }`}
                      >
                        {band.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.16em]">
                          {band.label.replace(/^\d+\s*\/\s*/, "")}
                        </span>
                        <span className="mt-0.5 block truncate font-display text-[17px] text-current">
                          {band.headline}
                        </span>
                      </span>
                    </span>

                    <span
                      lang="hi"
                      className={`font-rozha shrink-0 text-[1.9rem] leading-none transition-colors ${
                        isSelected ? "text-gold" : "text-ivory/30 group-hover:text-gold/65"
                      }`}
                    >
                      {band.hindi}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSenseIdx((prev) =>
                      prev <= 0 ? experienceSenseBands.length - 1 : prev - 1,
                    )
                  }
                  aria-label="Previous sense"
                  className="inline-flex size-10 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSenseIdx((prev) => (prev + 1) % experienceSenseBands.length)
                  }
                  aria-label="Next sense"
                  className="inline-flex size-10 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>

              <span className="t-num text-[11px] uppercase tracking-[0.18em] text-gold">
                {activeBand.number} / 05 · Five Senses
              </span>
            </div>
          </div>

          {/* RIGHT 7 COLS: Active Photograph + Colour-Blocked Hindi Rozha Typographic Panel */}
          <div className="md:col-span-7">
            <motion.article
              key={activeBand.id}
              data-sense-band={activeBand.id}
              initial={prefersReducedMotion ? false : { opacity: 0.45, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: LUXURY_EASE }}
              className="flex h-full flex-col overflow-hidden border border-ivory/15"
            >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`editorial-photo h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
                  />
                  <div className="pointer-events-none absolute bottom-4 left-5 bg-ink/82 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory/88 backdrop-blur-sm">
                    <span className="t-num text-gold">FIG. {activeBand.number}</span>
                    <span className="ml-2">{activeBand.label}</span>
                  </div>
                </div>

                <div
                  className={`flex flex-1 flex-col justify-center px-7 py-6 lg:px-9 lg:py-7 ${activePalette.surface}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div className="max-w-md">
                      <p className={`eyebrow ${activePalette.eyebrow}`}>{activeBand.label}</p>
                      <h3
                        className={`font-display mt-2 text-[22px] font-medium leading-[1.2] tracking-[-0.01em] lg:text-[25px] ${activePalette.headline}`}
                      >
                        {activeBand.headline}
                      </h3>
                    </div>

                    <div
                      lang="hi"
                      className={`font-rozha shrink-0 overflow-visible pt-1 text-[clamp(3rem,4.5vw,4.75rem)] leading-[1.15] ${activePalette.hindi}`}
                    >
                      {activeBand.hindi}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`my-3.5 block h-px w-10 ${activePalette.rule}`}
                  />

                  <p className={`max-w-[54ch] text-[14.5px] leading-[1.6] ${activePalette.copy}`}>
                    {activeBand.copy}
                  </p>
                </div>
              </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
