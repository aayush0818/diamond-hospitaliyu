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
 * - Sticky dark "SIGNATURE OFFERINGS" bar locked cleanly above a spacious two-column
 *   stage: 7 columns of breathable editorial accordion rows paired with a dedicated
 *   5-column visual frame so photographs never feel squeezed into thin strips.
 * - Silky Framer Motion crossfades, animated indicator rail, and Lenis-coordinated scroll.
 * - Mobile & Tablet (< lg): breathable stacked editorial accordion with 4:3 photography.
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

      clickLockUntilRef.current = performance.now() + 1000;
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

  const activeItem = items[active] ?? items[0];
  const railScale = Math.max(
    1 / Math.max(1, items.length),
    reducedMotion
      ? (active + 1) / Math.max(1, items.length)
      : progress || 1 / Math.max(1, items.length),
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

      {/* DESKTOP (lg+): Locked spacious sticky split stage with silky editorial transitions */}
      <div
        ref={trackRef}
        data-testid="signature-offerings-desktop"
        className={`hidden lg:block ${reducedMotion ? "py-24" : "min-h-[340svh]"}`}
      >
        <div
          className={
            reducedMotion
              ? ""
              : "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-6 pt-[92px] xl:pb-8 xl:pt-[102px]"
          }
        >
          <div className="editorial-grid w-full">
            {/* Dark architectural header bar */}
            <div
              data-testid="signature-offerings-bar"
              className="flex items-end justify-between gap-8 bg-ink px-8 py-5 text-ivory xl:px-10 xl:py-6"
            >
              <div>
                <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
                <h2 className="font-display mt-2 text-[clamp(1.75rem,2.4vw,2.45rem)] leading-[1.06] tracking-[-0.025em] text-ivory">
                  {HOME_OFFERINGS_SECTION.headline}
                </h2>
              </div>
              <div className="flex flex-col items-end gap-2.5 pb-0.5">
                <p className="t-num text-gold" aria-live="polite">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="h-px w-40 overflow-hidden bg-ivory/20">
                  <motion.span
                    className="block h-full w-full origin-left bg-gold"
                    animate={{ scaleX: railScale }}
                    transition={
                      reducedMotion
                        ? { duration: 0.01 }
                        : { duration: 0.45, ease: LUXURY_EASE }
                    }
                  />
                </div>
              </div>
            </div>

            {/* Spacious 12-col split: 7-col breathable narrative index + 5-col full-height editorial stage */}
            <div className="grid grid-cols-12 border-x border-b border-ink/15 bg-ivory">
              {/* Left 7 columns: Six spacious interactive panels */}
              <div className="col-span-7 flex flex-col justify-between divide-y divide-ink/12 border-r border-ink/12">
                {items.map((item, index) => {
                  const isOpen = index === active;

                  return (
                    <article
                      key={item.title}
                      data-signature-panel=""
                      data-active={isOpen ? "true" : "false"}
                      className={`relative transition-colors duration-500 ease-[cubic-bezier(.19,1,.22,1)] ${
                        isOpen ? "bg-linen/80" : "bg-ivory hover:bg-linen/35"
                      }`}
                    >
                      {isOpen ? (
                        <motion.span
                          layoutId="sig-desktop-bar"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 30,
                            mass: 0.85,
                          }}
                          className="absolute inset-y-0 left-0 w-[3px] bg-gold"
                        />
                      ) : null}

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => handleSelectPanel(index)}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 px-8 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold xl:px-10 xl:py-[18px]"
                      >
                        <span className="flex items-baseline gap-6">
                          <span
                            className={`t-num w-8 shrink-0 transition-colors duration-400 ${
                              isOpen ? "text-antique-gold" : "text-ink/42"
                            }`}
                          >
                            {item.number}
                          </span>
                          <span
                            className={`font-display text-[clamp(1.42rem,1.75vw,1.88rem)] leading-none tracking-[-0.02em] transition-colors duration-400 ${
                              isOpen ? "text-ink" : "text-ink/60"
                            }`}
                          >
                            {item.title}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`eyebrow shrink-0 transition-colors duration-400 ${
                            isOpen ? "text-antique-gold" : "text-ink/38"
                          }`}
                        >
                          {isOpen ? "Active" : "View"}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            key="desktop-panel-body"
                            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: reducedMotion ? 0.01 : 0.56,
                              ease: LUXURY_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-8 pb-5 pl-[5.5rem] pt-0.5 xl:px-10 xl:pb-6 xl:pl-[6rem]">
                              <p className="t-lead max-w-xl text-ink/84">{item.body}</p>
                              <div className="mt-4 flex items-center gap-4 border-t border-ink/12 pt-3">
                                <span className="eyebrow text-antique-gold">
                                  Diamond Hospitality
                                </span>
                                <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
                                <span className="t-caption text-ink/55">
                                  {item.number} — {item.title}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>

              {/* Right 5 columns: Dedicated large editorial visual stage (zero clipping or squeeze) */}
              <div className="col-span-5 flex flex-col justify-between bg-ink p-5 xl:p-6">
                <div className="relative h-full min-h-[380px] w-full flex-1 overflow-hidden border border-ivory/12 bg-ink xl:min-h-[440px]">
                  {items.map((item, index) => {
                    const isActive = index === active;
                    return (
                      <motion.div
                        key={item.title}
                        aria-hidden={!isActive}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 1.045,
                        }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.72,
                          ease: LUXURY_EASE,
                        }}
                        style={{ zIndex: isActive ? 10 : 1 }}
                        className={`absolute inset-0 will-change-[opacity,transform] ${
                          isActive ? "" : "pointer-events-none"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          style={{ objectPosition: item.objectPosition }}
                          className="editorial-photo h-full w-full object-cover"
                        />
                      </motion.div>
                    );
                  })}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-ink/88 via-ink/35 to-transparent"
                  />

                  {activeItem ? (
                    <div className="absolute inset-x-6 bottom-5 z-20 flex items-baseline justify-between gap-4 border-t border-ivory/18 pt-3 text-ivory">
                      <span className="font-display text-2xl leading-none">
                        {activeItem.title}
                      </span>
                      <span className="t-num text-xs text-gold">
                        {activeItem.number} / {String(items.length).padStart(2, "0")}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): Spacious architectural accordion */}
      <div className="editorial-grid pb-16 pt-10 md:pb-20 md:pt-14 lg:hidden">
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
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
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
                className={`relative border-t border-ink/15 transition-colors duration-400 first:border-t-0 ${
                  isOpen ? "bg-linen/75" : "bg-ivory"
                }`}
              >
                {isOpen ? (
                  <motion.span
                    layoutId="sig-mobile-bar"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 280, damping: 32 }}
                    className="absolute inset-y-0 left-0 w-[3px] bg-gold"
                  />
                ) : null}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActive(index)}
                  className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`t-num w-6 shrink-0 transition-colors ${
                        isOpen ? "text-antique-gold" : "text-ink/45"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`font-display text-[1.4rem] leading-none tracking-[-0.02em] transition-colors ${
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
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.52, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 px-5 pb-6 pt-1">
                        <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/12 bg-ink/8">
                          <motion.img
                            src={item.image}
                            alt={item.alt}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            initial={reducedMotion ? false : { scale: 1.06 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.68, ease: LUXURY_EASE }}
                            style={{ objectPosition: item.objectPosition }}
                            className="editorial-photo h-full w-full object-cover"
                          />
                        </div>
                        <p className="t-body text-ink/80">{item.body}</p>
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
