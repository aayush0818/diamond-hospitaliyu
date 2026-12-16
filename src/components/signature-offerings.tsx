import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { HOME_OFFERINGS_SECTION, type HomeOffering } from "@/lib/home-data";

const steps = [
  { w: "18%", h: "38%" },
  { w: "14%", h: "62%" },
  { w: "24%", h: "100%" },
  { w: "12%", h: "54%" },
  { w: "32%", h: "26%" },
];

/**
 * Signature Offerings presentation & scroll choreography:
 * - Stepped architectural intro bridging the dark Events section into ivory.
 * - Sticky dark "SIGNATURE OFFERINGS" bar locked cleanly below the navbar so the
 *   entire accordion never jumps or jitters vertically while panels swap.
 * - Desktop (lg+): six full-width panels with constant combined height (every open
 *   panel occupies an identical fixed height while its sibling collapses along the
 *   same curve) driven smoothly by scroll and click via Lenis-coordinated scrolling.
 * - Mobile & Tablet (< lg): clean stacked editorial cards with no scroll trapping.
 */
export function SignatureOfferings({ items }: { items: readonly HomeOffering[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePref = () => setReducedMotion(mq.matches);
    updatePref();
    mq.addEventListener("change", updatePref);
    return () => mq.removeEventListener("change", updatePref);
  }, []);

  useEffect(() => {
    if (reducedMotion || items.length === 0) return;

    let rafId = 0;
    const syncFromScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track || window.innerWidth < 1024) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);

      if (performance.now() < clickLockUntilRef.current) return;

      const idx = Math.min(items.length - 1, Math.floor(raw * items.length * 0.999));
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length, reducedMotion]);

  const handleSelectPanel = useCallback(
    (index: number) => {
      setActive(index);
      const targetProgress = items.length > 0 ? (index + 0.5) / items.length : 1;
      setProgress(targetProgress);

      const track = trackRef.current;
      if (reducedMotion || !track || window.innerWidth < 1024) return;

      clickLockUntilRef.current = performance.now() + 950;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetTop = top + scrollable * Math.min(0.98, targetProgress);

      window.dispatchEvent(
        new CustomEvent("diamond:scroll-to", {
          detail: { top: targetTop },
        }),
      );
    },
    [items.length, reducedMotion],
  );

  const railScale = Math.max(
    1 / Math.max(1, items.length),
    reducedMotion ? (active + 1) / Math.max(1, items.length) : progress || 1 / Math.max(1, items.length),
  );

  return (
    <section
      data-header-theme="light"
      data-signature=""
      aria-label="Signature offerings"
      className="bg-ivory text-ink"
    >
      {/* Stepped architectural transition from dark Events section into ivory */}
      <div className="bg-ink">
        <div
          data-steps=""
          aria-hidden="true"
          className="editorial-grid flex h-[48px] items-end md:h-[76px]"
        >
          {steps.map((step, index) => (
            <span
              key={index}
              className={`block bg-ivory ${index > 2 ? "max-md:hidden" : ""}`}
              style={{ width: step.w, height: step.h }}
            />
          ))}
          <span className="block h-[20%] flex-1 bg-ivory" />
        </div>
      </div>

      {/* DESKTOP (lg+): Locked top-anchored sticky stage with constant-height smooth panel choreography */}
      <div
        ref={trackRef}
        data-testid="signature-offerings-desktop"
        className={`hidden lg:block ${reducedMotion ? "py-20" : "min-h-[320svh]"}`}
      >
        <div
          className={
            reducedMotion
              ? ""
              : "sticky top-0 flex h-screen flex-col justify-start overflow-hidden pt-[94px] xl:pt-[104px]"
          }
        >
          <div className="editorial-grid w-full">
            {/* Sticky dark SIGNATURE OFFERINGS header bar — never shifts vertically */}
            <div
              data-testid="signature-offerings-bar"
              className="flex items-end justify-between gap-8 bg-ink px-7 py-5 text-ivory xl:px-9 xl:py-5"
            >
              <div>
                <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
                <h2 className="font-display mt-1.5 text-[clamp(1.65rem,2.2vw,2.25rem)] leading-[1.08] tracking-[-0.025em] text-ivory">
                  {HOME_OFFERINGS_SECTION.headline}
                </h2>
              </div>
              <div className="flex flex-col items-end gap-2.5 pb-0.5">
                <p className="t-num text-ivory/80" aria-live="polite">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="h-px w-36 overflow-hidden bg-ivory/20">
                  <span
                    className="block h-full w-full origin-left bg-gold transition-transform duration-200 ease-out"
                    style={{ transform: `scaleX(${railScale})` }}
                  />
                </div>
              </div>
            </div>

            {/* Six constant-height stacked panels: closing row loses the exact height opening row gains */}
            <div className="border-x border-b border-ink/15 bg-ivory">
              {items.map((item, index) => {
                const isOpen = index === active;

                return (
                  <article
                    key={item.title}
                    data-signature-panel=""
                    data-active={isOpen ? "true" : "false"}
                    className={`relative border-t border-ink/15 transition-colors duration-400 first:border-t-0 ${
                      isOpen ? "bg-linen/80" : "bg-ivory hover:bg-linen/35"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] origin-top bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                        isOpen ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => handleSelectPanel(index)}
                      className="flex h-[58px] w-full cursor-pointer items-center justify-between gap-6 px-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold xl:h-[62px] xl:px-9"
                    >
                      <span className="flex items-baseline gap-6">
                        <span
                          className={`t-num w-8 shrink-0 transition-colors duration-300 ${
                            isOpen ? "text-antique-gold" : "text-ink/45"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-[clamp(1.42rem,1.75vw,1.85rem)] leading-none tracking-[-0.02em] transition-colors duration-300 ${
                            isOpen ? "text-ink" : "text-ink/60"
                          }`}
                        >
                          {item.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`eyebrow shrink-0 transition-colors duration-300 ${
                          isOpen ? "text-antique-gold" : "text-ink/40"
                        }`}
                      >
                        {isOpen ? "Active" : "View"}
                      </span>
                    </button>

                    {/* Fixed-height expandable 68 / 32 split body + dedicated right photograph */}
                    <div
                      className={`overflow-hidden transition-[height,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "h-[206px] opacity-100 xl:h-[224px]"
                          : "pointer-events-none h-0 opacity-0"
                      }`}
                    >
                      <div className="grid h-[206px] grid-cols-12 grid-rows-[minmax(0,1fr)] items-stretch gap-8 px-7 pb-6 pt-1 xl:h-[224px] xl:gap-10 xl:px-9 xl:pb-7">
                        {/* Left 68% (~col-span-8): Offering narrative */}
                        <div className="col-span-8 flex h-full min-h-0 flex-col justify-between pl-14 pt-1">
                          <p className="t-lead max-w-xl text-ink/82">{item.body}</p>
                          <div className="flex items-center gap-4 border-t border-ink/12 pt-3.5">
                            <span className="eyebrow text-antique-gold">Diamond Hospitality</span>
                            <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
                            <span className="t-caption text-ink/55">
                              {item.number} — {item.title}
                            </span>
                          </div>
                        </div>

                        {/* Right 32% (~col-span-4): Dedicated panel photograph (eager so zero flash) */}
                        <div className="col-span-4 h-full min-h-0">
                          <div className="relative h-full w-full overflow-hidden border border-ink/12 bg-ink/8">
                            <img
                              src={item.image}
                              alt={item.alt}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              style={{ objectPosition: item.objectPosition }}
                              className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                                isOpen ? "scale-100" : "scale-[1.06]"
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): Framer Motion architectural accordion mirroring desktop */}
      <div className="editorial-grid pb-14 pt-8 md:pb-16 md:pt-12 lg:hidden">
        <div className="flex items-end justify-between gap-4 bg-ink px-5 py-5 text-ivory md:px-7">
          <div>
            <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
            <h2 className="font-display mt-2 text-[1.75rem] leading-[1.08] tracking-[-0.025em] text-ivory">
              {HOME_OFFERINGS_SECTION.headline}
            </h2>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2 pb-0.5">
            <span className="t-num text-gold" aria-live="polite">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <div aria-hidden="true" className="h-px w-16 overflow-hidden bg-ivory/20">
              <motion.span
                className="block h-full w-full origin-left bg-gold"
                animate={{ scaleX: (active + 1) / Math.max(1, items.length) }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
              />
            </div>
          </div>
        </div>

        <div
          data-testid="signature-offerings-mobile"
          className="border-x border-b border-ink/15 bg-ivory"
        >
          {items.map((item, index) => {
            const isOpen = index === active;
            return (
              <article
                key={item.title}
                data-signature-panel=""
                data-active={isOpen ? "true" : "false"}
                className={`relative border-t border-ink/15 transition-colors duration-300 first:border-t-0 ${
                  isOpen ? "bg-linen/75" : "bg-ivory"
                }`}
              >
                {isOpen ? (
                  <motion.span
                    layoutId="sig-mobile-bar"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 360, damping: 34 }}
                    className="absolute inset-y-0 left-0 w-[3px] bg-gold"
                  />
                ) : null}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActive(index)}
                  className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
                >
                  <span className="flex items-baseline gap-3.5">
                    <span
                      className={`t-num w-6 shrink-0 transition-colors ${
                        isOpen ? "text-antique-gold" : "text-ink/45"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`font-display text-[1.35rem] leading-none tracking-[-0.02em] transition-colors ${
                        isOpen ? "text-ink" : "text-ink/60"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isOpen ? "text-antique-gold" : "text-ink/40"
                    }`}
                  >
                    {isOpen ? "Active" : "View"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="body"
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 px-4 pb-5 pt-1">
                        <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/12 bg-ink/8">
                          <motion.img
                            src={item.image}
                            alt={item.alt}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            initial={reducedMotion ? false : { scale: 1.07 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.65, ease: LUXURY_EASE }}
                            style={{ objectPosition: item.objectPosition }}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="t-body text-ink/78">{item.body}</p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
