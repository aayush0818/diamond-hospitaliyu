import { useCallback, useEffect, useRef, useState } from "react";
import { HOME_OFFERINGS_SECTION, type HomeOffering } from "@/lib/home-data";

const steps = [
  { w: "18%", h: "38%" },
  { w: "14%", h: "62%" },
  { w: "24%", h: "100%" },
  { w: "12%", h: "54%" },
  { w: "32%", h: "26%" },
];

/**
 * Original Signature Offerings presentation & scroll choreography:
 * - Stepped architectural intro bridging the dark Events section into ivory.
 * - Sticky dark "SIGNATURE OFFERINGS" bar with active index & gold progress rail.
 * - Desktop (lg+): six full-width stacked panels that smoothly expand and collapse
 *   as you scroll (and on click), revealing a 68/32 editorial split with offering copy
 *   on the left and its dedicated photograph on the right.
 * - Mobile & Tablet (< lg): clean stacked editorial cards with no scroll trapping.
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

  const handleSelectPanel = useCallback(
    (index: number) => {
      setActive(index);
      setProgress(items.length > 1 ? (index + 0.5) / items.length : 1);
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

      {/* DESKTOP (lg+): Sticky dark bar + 6 full-width scroll-expanding 68/32 panels */}
      <div
        ref={trackRef}
        data-testid="signature-offerings-desktop"
        className={`hidden lg:block ${reducedMotion ? "py-20" : "min-h-[280svh]"}`}
      >
        <div
          className={`${reducedMotion ? "" : "sticky top-0 flex min-h-screen flex-col justify-center pb-8 pt-[84px]"}`}
        >
          <div className="editorial-grid w-full">
            {/* Sticky dark SIGNATURE OFFERINGS header bar */}
            <div
              data-testid="signature-offerings-bar"
              className="flex items-end justify-between gap-8 bg-ink px-7 py-5 text-ivory xl:px-9 xl:py-6"
            >
              <div>
                <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
                <h2 className="font-display mt-2 text-[clamp(1.75rem,2.4vw,2.45rem)] leading-[1.08] tracking-[-0.025em] text-ivory">
                  {HOME_OFFERINGS_SECTION.headline}
                </h2>
              </div>
              <div className="flex flex-col items-end gap-2.5 pb-0.5">
                <p className="t-num text-ivory/75" aria-live="polite">
                  {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <div aria-hidden="true" className="h-px w-36 overflow-hidden bg-ivory/20">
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

            {/* Six large panels expanding and collapsing in a 68/32 split */}
            <div className="border-x border-b border-ink/15 bg-ivory">
              {items.map((item, index) => {
                const isOpen = index === active;

                return (
                  <article
                    key={item.title}
                    data-signature-panel=""
                    data-active={isOpen ? "true" : "false"}
                    className={`relative border-t border-ink/15 transition-colors duration-500 first:border-t-0 ${
                      isOpen ? "bg-linen/75" : "bg-ivory hover:bg-linen/35"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] bg-gold transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                        isOpen ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => handleSelectPanel(index)}
                      className={`flex w-full items-center justify-between gap-6 px-7 text-left transition-all duration-400 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold xl:px-9 ${
                        isOpen ? "pb-3 pt-6" : "py-4"
                      }`}
                    >
                      <span className="flex items-baseline gap-6">
                        <span
                          className={`t-num w-8 shrink-0 transition-colors duration-300 ${
                            isOpen ? "text-gold" : "text-ink/45"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display transition-colors duration-300 ${
                            isOpen
                              ? "text-[clamp(1.8rem,2.3vw,2.4rem)] leading-[1.08] tracking-[-0.025em] text-ink"
                              : "text-[1.35rem] leading-tight tracking-[-0.02em] text-ink/65"
                          }`}
                        >
                          {item.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`eyebrow shrink-0 transition-opacity duration-300 ${
                          isOpen ? "text-gold opacity-100" : "text-ink/40 opacity-75"
                        }`}
                      >
                        {isOpen ? "Active" : "View"}
                      </span>
                    </button>

                    {/* Expandable 68 / 32 split body + dedicated right photograph */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid grid-cols-12 items-stretch gap-8 px-7 pb-6 pt-1 xl:gap-10 xl:px-9 xl:pb-7">
                          {/* Left 68% (~col-span-8): Offering narrative */}
                          <div className="col-span-8 flex flex-col justify-between pl-14 pt-1">
                            <p className="t-lead max-w-xl text-ink/82">{item.body}</p>
                            <div className="mt-6 flex items-center gap-4 border-t border-ink/12 pt-3.5">
                              <span className="eyebrow text-gold">Diamond Hospitality</span>
                              <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
                              <span className="t-caption text-ink/55">
                                {item.number} — {item.title}
                              </span>
                            </div>
                          </div>

                          {/* Right 32% (~col-span-4): Dedicated panel photograph */}
                          <div className="col-span-4">
                            <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/12 bg-ink/8">
                              <img
                                src={item.image}
                                alt={item.alt}
                                loading={index === 0 ? "eager" : "lazy"}
                                decoding="async"
                                style={{ objectPosition: item.objectPosition }}
                                className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                                  isOpen ? "scale-100" : "scale-[1.06]"
                                }`}
                              />
                            </div>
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

      {/* MOBILE & TABLET (< lg): Stacked editorial cards */}
      <div className="editorial-grid pb-20 pt-10 md:pb-24 md:pt-14 lg:hidden">
        <div className="bg-ink px-5 py-6 text-ivory md:px-7">
          <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
          <h2 className="display-lg mt-3 text-ivory">{HOME_OFFERINGS_SECTION.headline}</h2>
        </div>

        <div
          className="divide-y divide-ink/15 border-x border-b border-ink/15 bg-ivory"
          data-testid="signature-offerings-mobile"
        >
          {items.map((item) => (
            <article key={item.title} data-signature-panel="" className="px-5 py-7 md:px-7 md:py-9">
              <div className="flex items-baseline gap-4">
                <span className="t-num text-gold">{item.number}</span>
                <h3 className="t-accordion text-ink">{item.title}</h3>
              </div>
              <p className="t-body mt-3.5 text-ink/75">{item.body}</p>
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden bg-ink/8">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.objectPosition }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
