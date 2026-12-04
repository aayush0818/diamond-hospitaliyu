import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** Shared editorial building blocks for the internal pages. Motion is wired through
 *  the existing runtime attributes (data-clip, data-parallax, data-mask-heading, data-reveal). */

export function Lines({ lines }: { lines: string[] }) {
  return <>{lines.map((line, index) => <span key={index} className="block">{line}</span>)}</>;
}

export function EditorialHero({ eyebrow, lines, intro, image, alt, align = "bottom" }: { eyebrow: string; lines: string[]; intro?: ReactNode; image: string; alt: string; align?: "bottom" | "split" }) {
  if (align === "split") {
    return <section className="bg-ink pt-32 text-ivory md:pt-40">
      <div className="editorial-grid grid items-end gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold" data-reveal="">{eyebrow}</p>
          <h1 data-mask-heading="" className="display-xl mt-7 text-[clamp(3rem,6.4vw,5.6rem)]"><Lines lines={lines} /></h1>
          {intro ? <div data-reveal="" className="mt-8 max-w-md text-base leading-8 text-ivory/70">{intro}</div> : null}
        </div>
        <div data-clip="" className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8"><img src={image} alt={alt} data-parallax="" className="absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover" /></div>
      </div>
    </section>;
  }
  return <section className="relative flex min-h-[94vh] items-end overflow-hidden bg-ink pb-16 pt-36 text-ivory md:pb-24">
    <img src={image} alt={alt} data-parallax="" className="absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover opacity-60" />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/60" />
    <div className="editorial-grid relative w-full">
      <p className="eyebrow text-gold" data-reveal="">{eyebrow}</p>
      <h1 data-mask-heading="" className="display-xl mt-7 max-w-5xl text-[clamp(3rem,7vw,5.6rem)]"><Lines lines={lines} /></h1>
      {intro ? <div data-reveal="" className="mt-8 max-w-xl text-base leading-8 text-ivory/75">{intro}</div> : null}
    </div>
  </section>;
}

export function SectionHead({ eyebrow, lines, tone = "light", children }: { eyebrow: string; lines: string[]; tone?: "light" | "dark"; children?: ReactNode }) {
  return <div className="grid gap-8 lg:grid-cols-12">
    <div className="lg:col-span-7"><p className="eyebrow text-gold" data-reveal="">{eyebrow}</p><h2 data-mask-heading="" className="display-lg mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)]"><Lines lines={lines} /></h2></div>
    {children ? <div data-reveal="" className={`self-end text-base leading-8 lg:col-span-4 lg:col-start-9 ${tone === "dark" ? "text-ivory/70" : "text-ink/65"}`}>{children}</div> : null}
  </div>;
}

/** Image + text chapter with varied compositions so pages never read as card grids. */
export function Chapter({ index, title, body, image, alt, layout = "left", tone = "light", children }: { index?: string; title: string; body?: ReactNode; image: string; alt: string; layout?: "left" | "right" | "full" | "narrow"; tone?: "light" | "dark"; children?: ReactNode }) {
  const muted = tone === "dark" ? "text-ivory/70" : "text-ink/65";
  if (layout === "full") {
    return <article className="relative overflow-hidden">
      <div data-clip="" className="relative h-[78vh] min-h-[28rem] overflow-hidden"><img src={image} alt={alt} loading="lazy" data-parallax="" className="absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" /></div>
      <div className="editorial-grid absolute inset-x-0 bottom-0 pb-12 text-ivory md:pb-16"><div className="max-w-xl md:ml-[45%]">{index ? <p className="eyebrow text-gold">{index}</p> : null}<h3 data-mask-heading="" className="display-lg mt-4 text-[clamp(2.2rem,4vw,3.6rem)]">{title}</h3>{body ? <div data-reveal="" className="mt-5 text-base leading-8 text-ivory/80">{body}</div> : null}{children}</div></div>
    </article>;
  }
  const narrow = layout === "narrow";
  const imageFirst = layout === "left";
  return <article className="editorial-grid grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
    <div data-clip="" className={`relative overflow-hidden ${narrow ? "aspect-[3/4] lg:col-span-4" : "aspect-[4/3] lg:col-span-7"} ${imageFirst ? "" : "lg:order-2 lg:col-start-6"} ${narrow && !imageFirst ? "lg:col-start-9" : ""}`}><img src={image} alt={alt} loading="lazy" data-parallax="" className="absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover" /></div>
    <div className={`${narrow ? "lg:col-span-5" : "lg:col-span-4"} ${imageFirst ? (narrow ? "lg:col-start-6" : "lg:col-start-9") : "lg:order-1 lg:col-start-1"}`}>
      {index ? <p className="font-display text-5xl leading-none text-gold md:text-6xl" data-reveal="">{index}</p> : null}
      <h3 data-mask-heading="" className="display-lg mt-5 text-[clamp(2.1rem,3.4vw,3.2rem)]">{title}</h3>
      {body ? <div data-reveal="" className={`mt-5 max-w-md text-base leading-8 ${muted}`}>{body}</div> : null}
      {children}
    </div>
  </article>;
}

export function Pending({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <p className={`mt-5 inline-block border-t pt-3 text-[11px] uppercase tracking-[.14em] ${tone === "dark" ? "border-ivory/20 text-ivory/45" : "border-ink/15 text-ink/45"}`}>{children}</p>;
}

export function ClosingCta({ lines = ["Let’s plan your event."], line = "Tell us what you’re planning. We’ll take it from there." }: { lines?: string[]; line?: string }) {
  return <section className="bg-ink py-24 text-ivory md:py-36"><div className="editorial-grid grid gap-10 border-y border-ivory/20 py-14 md:grid-cols-12 md:py-20">
    <div className="md:col-span-3"><p className="eyebrow text-gold">Plan your occasion</p></div>
    <div className="md:col-span-8"><h2 data-mask-heading="" className="display-lg text-[clamp(2.6rem,5vw,4.6rem)]"><Lines lines={lines} /></h2><p data-reveal="" className="mt-6 text-base leading-7 text-ivory/65">{line}</p>
      <Link to="/contact" className="group mt-9 inline-flex items-center gap-4 border border-gold px-6 py-4 text-xs uppercase tracking-[.14em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink">Start a conversation <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1.5" /></Link></div>
  </div></section>;
}
