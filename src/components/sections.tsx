import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Reveal, SplitReveal, Stagger } from "@/components/motion";

export function RatingBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 bg-ivory/95 px-6 py-5 text-ink ${className}`} data-reveal="">
      <div>
        <div className="mb-2 flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3.5 fill-gold text-gold" />)}</div>
        <p className="font-display text-4xl leading-none">4.9<span className="align-super text-sm">/5</span></p>
      </div>
      <div className="border-l border-ink/15 pl-5 text-xs leading-5">
        <p className="font-semibold">Excellent</p>
        <p className="text-ink/60">Based on 412 client reviews</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink/40">Sample rating</p>
      </div>
    </div>
  );
}

export function DishRow({ name, description, price, tone = "light" }: { name: string; description: string; price: string; tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-ivory/60" : "text-foreground/60";
  const accent = tone === "dark" ? "text-gold" : "text-wine";
  const rule = tone === "dark" ? "border-ivory/15" : "border-ink/15";
  return (
    <div className={`group grid grid-cols-[1fr_auto] items-start gap-6 border-b ${rule} py-6 transition-colors duration-300 hover:border-gold`}>
      <div>
        <h3 className="font-display text-2xl leading-tight transition-transform duration-500 ease-[cubic-bezier(.165,.84,.44,1)] group-hover:translate-x-2 md:text-3xl">{name}</h3>
        <p className={`mt-2 max-w-xl text-[13px] leading-6 ${muted}`}>{description}</p>
      </div>
      <span className={`whitespace-nowrap pt-1 text-sm ${accent}`}>{price}</span>
    </div>
  );
}

export function NumberedItem({ index, title, body, tone = "dark" }: { index: string; title: string; body: string; tone?: "light" | "dark" }) {
  const rule = tone === "dark" ? "border-ivory/15" : "border-ink/15";
  const muted = tone === "dark" ? "text-ivory/65" : "text-foreground/65";
  return (
    <div className={`grid gap-4 border-t ${rule} py-8 md:grid-cols-[auto_1fr] md:gap-12`}>
      <span className="font-display text-3xl text-gold md:text-5xl">{index}</span>
      <div>
        <h3 className="font-display text-3xl leading-tight md:text-4xl">{title}</h3>
        <p className={`mt-3 max-w-2xl text-sm leading-7 ${muted}`}>{body}</p>
      </div>
    </div>
  );
}

export type Review = { source: string; quote: string; author: string };

export function ReviewCarousel({ reviews, tone = "light" }: { reviews: Review[]; tone?: "light" | "dark" }) {
  const [ref, api] = useEmblaCarousel({ align: "start", duration: 40, containScroll: "trimSnaps", dragFree: false });
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setProgress(Math.min(1, Math.max(0, api.scrollProgress())));
    update();
    api.on("scroll", update).on("reInit", update);
    return () => { api.off("scroll", update).off("reInit", update); };
  }, [api]);
  const cardTone = tone === "dark" ? "bg-ink text-ivory" : "bg-ivory text-ink";
  return (
    <div>
      <div ref={ref} className="cursor-grab overflow-hidden active:cursor-grabbing">
        <div className="flex touch-pan-y gap-3">
          {reviews.map((review) => (
            <article key={review.author} className={`min-w-[86%] shrink-0 border border-current/10 p-8 md:min-w-[48%] lg:min-w-[32.4%] ${cardTone}`}>
              <div className="mb-6 flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3.5 fill-gold text-gold" />)}</div>
              <p className="eyebrow text-gold">{review.source}</p>
              <p className="mt-5 font-display text-2xl leading-snug">“{review.quote}”</p>
              <p className="mt-7 text-xs uppercase tracking-[0.16em] opacity-55">{review.author}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-9 flex items-center gap-5">
        <button type="button" onClick={prev} aria-label="Previous review" className="h-11 w-11 border border-current/25 transition-colors duration-300 hover:border-gold hover:text-gold"><ArrowLeft className="mx-auto size-4" /></button>
        <button type="button" onClick={next} aria-label="Next review" className="h-11 w-11 border border-current/25 transition-colors duration-300 hover:border-gold hover:text-gold"><ArrowRight className="mx-auto size-4" /></button>
        <div className="h-px flex-1 bg-current/20"><div className="h-px bg-gold transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} /></div>
        <span className="text-[10px] uppercase tracking-[0.18em] opacity-50">Drag</span>
      </div>
    </div>
  );
}

export function SplitHeadline({ top, topCaption, bottom, bottomCaption, body, children }: { top: string; topCaption: string; bottom: string; bottomCaption: string; body: string; children?: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[1500px]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8">
        <SplitReveal as="h2" className="display-xl block text-[clamp(3.4rem,12vw,11rem)]">{top}</SplitReveal>
        <p className="eyebrow pb-4 text-gold" data-reveal="">{topCaption}</p>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8">
        <p className="eyebrow pb-4 text-gold" data-reveal="">{bottomCaption}</p>
        <SplitReveal as="span" className="display-xl block text-[clamp(3.4rem,12vw,11rem)]">{bottom}</SplitReveal>
      </div>
      <Reveal className="mt-10 max-w-2xl text-sm leading-7 opacity-75">{body}</Reveal>
      {children && <Reveal className="mt-9">{children}</Reveal>}
    </div>
  );
}

export function SectionShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`px-5 py-24 md:px-8 md:py-36 ${className}`}><div className="mx-auto max-w-[1500px]">{children}</div></section>;
}

export { Reveal, SplitReveal, Stagger };
