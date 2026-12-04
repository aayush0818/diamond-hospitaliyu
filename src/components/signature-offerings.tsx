import { useEffect, useRef, useState } from "react";

export type Offering = { title: string; body: string; image: string };

const steps = [
  { w: "18%", h: "38%" }, { w: "14%", h: "62%" }, { w: "24%", h: "100%" }, { w: "12%", h: "54%" }, { w: "32%", h: "26%" },
];

/** Signature Offerings — stepped architectural intro, a sticky dark heading bar, and six
 *  large panels inside a sticky stage. Scroll progress through the tall wrapper decides the
 *  active panel; React only re-renders when that index changes (not per scroll frame). */
export function SignatureOfferings({ items }: { items: Offering[] }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const element = wrapper.current;
      if (!element || element.offsetParent === null) return;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(0.9999, Math.max(0, -rect.top / travel));
      const next = Math.floor(progress * items.length);
      setActive((current) => (current === next ? current : next));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [items.length]);

  const jumpTo = (index: number) => {
    const element = wrapper.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    const travel = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((index + 0.5) / items.length), behavior: "smooth" });
  };

  return (
    <section data-header-theme="light" data-signature="" aria-label="Signature offerings" className="bg-ivory text-ink">
      <div className="bg-ink">
        <div data-steps="" aria-hidden="true" className="editorial-grid flex h-[56px] items-end md:h-[96px]">
          {steps.map((step, index) => <span key={index} className={`block bg-ivory ${index > 2 ? "max-md:hidden" : ""}`} style={{ width: step.w, height: step.h }} />)}
          <span className="block h-[20%] flex-1 bg-ivory" />
        </div>
      </div>
      <div className="editorial-grid pb-16 pt-14 md:pb-24 md:pt-20">
        <h2 data-mask-heading="" className="display-lg text-[clamp(2.5rem,4.2vw,3.6rem)]">More than what<br />is on the plate.</h2>
      </div>

      {/* Desktop: sticky bar + sticky stage driven by scroll */}
      <div ref={wrapper} data-signature-track="" className="relative hidden lg:block" style={{ height: `${items.length * 75 + 25}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="bg-ink text-ivory"><div className="editorial-grid flex h-[84px] items-center justify-between"><h3 className="font-display text-[30px] uppercase leading-none">Signature Offerings</h3><span className="text-xs tracking-[.14em] text-ivory/60">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span></div></div>
          <div className="flex min-h-0 flex-1 flex-col">
            {items.map((item, index) => {
              const open = index === active;
              return (
                <article key={item.title} data-signature-panel="" data-active={open ? "true" : "false"} className={`relative min-h-0 overflow-hidden border-b border-ink/15 transition-[flex-grow,flex-basis,background-color] duration-[700ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none ${open ? "flex-[1_1_0%] bg-linen" : "flex-[0_0_64px]"}`}>
                  <button type="button" onClick={() => jumpTo(index)} aria-current={open ? "true" : undefined} className="editorial-grid grid h-full w-full grid-cols-[68fr_32fr] gap-10 text-left focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-gold">
                    <div className="flex min-h-0 flex-col py-4">
                      <div className="flex items-baseline gap-8">
                        <span className={`text-xs tracking-[.14em] transition-colors duration-500 ${open ? "text-gold" : "text-ink/45"}`}>{String(index + 1).padStart(2, "0")}</span>
                        <span className={`font-display uppercase leading-[1.05] transition-[font-size] duration-[700ms] ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none ${open ? "text-[clamp(2.2rem,3.2vw,3rem)]" : "text-[1.55rem]"}`}>{item.title}</span>
                      </div>
                      <p className={`ml-[3.25rem] mt-auto max-w-lg pb-4 text-base leading-[1.7] text-ink/70 transition-[opacity,transform] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${open ? "translate-y-0 opacity-100 delay-[250ms] duration-[500ms]" : "pointer-events-none translate-y-2 opacity-0 duration-[180ms]"}`}>{item.body}</p>
                    </div>
                    <div className="relative my-4 overflow-hidden">
                      <img src={item.image} alt={`${item.title} — Diamond Hospitality`} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform,clip-path] duration-[750ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${open ? "scale-100 opacity-100 [clip-path:inset(0_0_0_0)]" : "scale-[1.05] opacity-0 [clip-path:inset(0_0_100%_0)]"}`} />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: stacked panels, every offering visible */}
      <div className="lg:hidden">
        <div className="sticky top-0 z-10 bg-ink text-ivory"><div className="editorial-grid flex h-16 items-center"><h3 className="font-display text-xl uppercase">Signature Offerings</h3></div></div>
        <div className="editorial-grid pb-16">
          {items.map((item, index) => (
            <article key={item.title} data-signature-panel="" className="border-b border-ink/15 py-8">
              <div className="flex items-baseline gap-4"><span className="text-xs tracking-[.14em] text-gold">{String(index + 1).padStart(2, "0")}</span><h4 className="font-display text-[1.9rem] uppercase leading-tight">{item.title}</h4></div>
              <p className="mt-4 text-[15px] leading-7 text-ink/70">{item.body}</p>
              <div className="relative mt-6 aspect-[16/11] overflow-hidden"><img src={item.image} alt={`${item.title} — Diamond Hospitality`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
