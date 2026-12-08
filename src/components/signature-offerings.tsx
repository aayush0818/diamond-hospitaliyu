import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HOME_OFFERINGS_SECTION, type HomeOffering } from "@/lib/home-data";

const steps = [
  { w: "18%", h: "38%" },
  { w: "14%", h: "62%" },
  { w: "24%", h: "100%" },
  { w: "12%", h: "54%" },
  { w: "32%", h: "26%" },
];

/**
 * Restored animated Signature Offerings showcase.
 * - Desktop (lg+): smooth scroll-linked sticky editorial presentation with
 *   synchronized clip-path image choreography, progress indicator, and click-to-jump
 *   navigation across all 6 offerings (reversible on scroll up/down, never scroll-jacking).
 * - Tablet/Mobile (< lg) & reduced-motion: crisp interactive accordion with zero extra scroll height.
 */
export function SignatureOfferings({ items }: { items: readonly HomeOffering[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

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

  const handleDesktopSelect = useCallback(
    (index: number) => {
      setActive(index);
      setProgress(items.length > 1 ? index / (items.length - 1) : 0);
      const track = trackRef.current;
      if (reducedMotion || !track || window.innerWidth < 1024) return;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetProgress = (index + 0.35) / items.length;
      window.scrollTo({
        top: top + scrollable * Math.min(0.98, targetProgress),
        behavior: "smooth",
      });
    },
    [items.length, reducedMotion],
  );

  const current = items[active] ?? items[0];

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

      {/* DESKTOP (lg+): Animated sticky scroll-linked showcase */}
      <div
        ref={trackRef}
        data-testid="signature-offerings-desktop"
        className={`hidden lg:block ${reducedMotion ? "py-24" : "min-h-[340svh]"}`}
      >
        <div
          className={`${reducedMotion ? "" : "sticky top-0 flex min-h-screen items-center pb-10 pt-28"}`}
        >
          <div className="editorial-grid w-full">
            {/* Section header + scroll progress rail */}
            <div className="flex items-end justify-between gap-8 border-b border-ink/15 pb-6">
              <div>
                <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
                <h2 data-mask-heading="" className="display-lg mt-3">
                  {HOME_OFFERINGS_SECTION.headline}
                </h2>
              </div>
              <div className="flex flex-col items-end gap-3 pb-1">
                <p className="t-num text-ink/65" aria-live="polite">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="h-px w-36 overflow-hidden bg-ink/15">
                  <span
                    className="block h-full w-full origin-left bg-gold transition-transform duration-300 ease-out"
                    style={{
                      transform: `scaleX(${Math.max(
                        1 / items.length,
                        reducedMotion ? (active + 1) / items.length : progress || 1 / items.length,
                      )})`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Synchronized 2-column animated editorial presentation */}
            <div className="mt-10 grid grid-cols-12 items-center gap-12 xl:gap-16">
              <div className="col-span-6">
                <div className="border-t border-ink/15">
                  {items.map((item, index) => {
                    const isOpen = index === active;
                    return (
                      <article
                        key={item.title}
                        data-signature-panel=""
                        data-active={isOpen ? "true" : "false"}
                        className={`relative border-b border-ink/15 transition-colors duration-400 ${
                          isOpen ? "bg-linen/50" : "bg-transparent hover:bg-linen/25"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-[2px] bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                            isOpen ? "scale-y-100" : "scale-y-0"
                          }`}
                        />
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => handleDesktopSelect(index)}
                          className="flex w-full items-baseline gap-6 px-5 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
                        >
                          <span
                            className={`t-num shrink-0 transition-colors duration-300 ${
                              isOpen ? "text-gold" : "text-ink/40"
                            }`}
                          >
                            {item.number}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`t-accordion block transition-colors duration-300 ${
                                isOpen ? "text-ink" : "text-ink/60"
                              }`}
                            >
                              {item.title}
                            </span>
                            <span
                              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <span className="overflow-hidden">
                                <span className="mt-2.5 block max-w-lg text-[15px] font-normal leading-relaxed text-ink/75">
                                  {item.body}
                                </span>
                              </span>
                            </span>
                          </span>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Right synchronized visual stage */}
              <div className="col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/12 bg-ink/8">
                  {items.map((item, index) => {
                    const isOpen = index === active;
                    return (
                      <div
                        key={item.title}
                        aria-hidden={!isOpen}
                        className={`absolute inset-0 transition-[clip-path,opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                          isOpen
                            ? "z-10 scale-100 opacity-100 [clip-path:inset(0%_0%_0%_0%)]"
                            : "pointer-events-none z-0 scale-[1.045] opacity-0 [clip-path:inset(8%_0%_0%_0%)]"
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
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-3.5">
                  <span className="eyebrow text-gold">{current?.number}</span>
                  <span className="font-display text-xl text-ink">{current?.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): Interactive animated editorial accordion */}
      <div className="editorial-grid pb-20 pt-14 md:pb-24 md:pt-20 lg:hidden">
        <div className="flex items-end justify-between gap-4 pb-8">
          <div>
            <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
            <h2 className="display-lg mt-4">{HOME_OFFERINGS_SECTION.headline}</h2>
          </div>
          <p className="t-num shrink-0 text-ink/55" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>

        <div className="border-t border-ink/20" data-testid="signature-offerings-accordion">
          {items.map((item, index) => {
            const isOpen = index === active;
            const panelId = `offering-panel-${item.number}`;
            const triggerId = `offering-trigger-${item.number}`;

            return (
              <article
                key={item.title}
                data-signature-panel=""
                data-active={isOpen ? "true" : "false"}
                className={`border-b border-ink/15 transition-colors duration-300 ${
                  isOpen ? "bg-linen/55" : "bg-transparent hover:bg-linen/25"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActive(index)}
                  className="flex w-full items-center justify-between gap-5 px-3 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold md:px-5 md:py-6"
                >
                  <span className="flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`t-num transition-colors duration-300 ${
                        isOpen ? "text-gold" : "text-ink/45"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`t-accordion transition-colors duration-300 ${
                        isOpen ? "text-ink" : "text-ink/75"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center border transition-colors duration-300 ${
                      isOpen ? "border-gold text-gold" : "border-ink/20 text-ink/55"
                    }`}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-5 px-3 pb-7 pt-1 md:px-5 md:pb-8">
                      <p className="t-lead text-ink/78">{item.body}</p>
                      <div className="relative aspect-[4/3] max-h-[340px] w-full overflow-hidden bg-ink/8">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          style={{ objectPosition: item.objectPosition }}
                          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                            isOpen ? "scale-100" : "scale-[1.04]"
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
    </section>
  );
}
