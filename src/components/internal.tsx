import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { LuxuryReveal } from "@/components/framer-motion-primitives";

/** Internal-page primitives. Openings use CSS (.ih-*); scroll reveals reuse the shared
 *  runtime attributes (data-mask-heading, data-reveal, data-clip). Pinned scenes are
 *  driven by useScrollProgress so scrolling backwards reverses them naturally. */

const ms = (n: number) => ({ animationDelay: `${n}ms` });

/** Authored line breaks: separate desktop and mobile sets so headings never wrap by accident. */
export function HeroLines({
  lines,
  mobile,
  start = 150,
}: {
  lines: ReactNode[];
  mobile?: ReactNode[] | undefined;
  start?: number;
}) {
  const render = (set: ReactNode[]) =>
    set.map((line, i) => (
      <span key={i} className="block overflow-hidden pb-[0.06em]">
        <span className="ih-line" style={ms(start + i * 100)}>
          {line}
        </span>
      </span>
    ));
  if (!mobile) return <>{render(lines)}</>;
  return (
    <>
      <span className="lines-d block">{render(lines)}</span>
      <span className="lines-m">{render(mobile)}</span>
    </>
  );
}

export function Lines({ lines, mobile }: { lines: ReactNode[]; mobile?: ReactNode[] | undefined }) {
  const render = (set: ReactNode[]) =>
    set.map((line, i) => (
      <span key={i} className="block">
        {line}
      </span>
    ));
  if (!mobile) return <>{render(lines)}</>;
  return (
    <>
      <span className="lines-d block">{render(lines)}</span>
      <span className="lines-m">{render(mobile)}</span>
    </>
  );
}

type HeroProps = {
  eyebrow: string;
  lines: ReactNode[];
  mobile?: ReactNode[] | undefined;
  image?: string;
  alt?: string;
  intro?: ReactNode | undefined;
  cta?: ReactNode | undefined;
  layout?: "full" | "split";
  coordinates?: string;
};

export function PageOpening({
  eyebrow,
  lines,
  mobile,
  image,
  alt = "",
  intro,
  cta,
  layout = "full",
  coordinates = "MUMBAI · THANE · SINCE 1981",
}: HeroProps) {
  const lineCount = Math.max(lines.length, mobile?.length ?? 0);
  const introAt = Math.max(500, 150 + lineCount * 100 + 180);
  const head = (
    <>
      <div className="ih-fade flex items-center gap-4" style={ms(100)}>
        <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
        <p className="eyebrow text-gold">{eyebrow}</p>
      </div>
      <h1 className="display-xl mt-6 max-w-[1100px] not-italic text-[clamp(2.8rem,5.8vw,5.6rem)]">
        <HeroLines lines={lines} mobile={mobile} />
      </h1>
    </>
  );
  if (layout === "split" || !image) {
    return (
      <section data-header-theme="dark" className="bg-ink pt-32 text-ivory md:pt-40">
        <div className="editorial-grid grid items-end gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className={image ? "lg:col-span-6" : "lg:col-span-10"}>
            {head}
            {intro ? (
              <div
                className="ih-fade mt-8 max-w-[430px] text-base leading-8 text-ivory/75"
                style={ms(introAt)}
              >
                {intro}
              </div>
            ) : null}
            {cta ? (
              <div className="ih-fade mt-8" style={ms(introAt + 200)}>
                {cta}
              </div>
            ) : null}
          </div>
          {image ? (
            <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5 lg:col-start-8">
              <img
                src={image}
                alt={alt}
                referrerPolicy="no-referrer"
                className="editorial-photo ih-img absolute inset-0 h-full w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </section>
    );
  }
  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[86svh] items-end overflow-hidden bg-ink pb-14 pt-36 text-ivory md:min-h-[94svh] md:pb-20"
    >
      <img
        src={image}
        alt={alt}
        fetchPriority="high"
        referrerPolicy="no-referrer"
        className="editorial-photo ih-img absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/42 to-ink/32"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/75 to-transparent"
      />
      <div className="editorial-grid relative z-10 w-full">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">{head}</div>
          {intro || cta ? (
            <div className="self-end border-t border-ivory/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {intro ? (
                <div
                  className="ih-fade max-w-[430px] text-[15.5px] leading-[1.72] text-ivory/82"
                  style={ms(introAt)}
                >
                  {intro}
                </div>
              ) : null}
              {cta ? (
                <div className="ih-fade mt-7" style={ms(introAt + 200)}>
                  {cta}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div
          className="ih-fade mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/16 pt-4 text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory/60"
          style={ms(introAt + 120)}
        >
          <span>{coordinates}</span>
          <span className="text-gold/85">Scroll to read</span>
        </div>
      </div>
    </section>
  );
}

export function Heading({
  lines,
  mobile,
  className = "",
  as: Tag = "h2",
  animate = true,
}: {
  lines: ReactNode[];
  mobile?: ReactNode[] | undefined;
  className?: string;
  as?: "h2" | "h3";
  animate?: boolean;
}) {
  return (
    <Tag
      {...(animate ? { "data-mask-heading": "" } : {})}
      className={`display-lg pb-[0.1em] not-italic text-[clamp(2.2rem,4.4vw,4.1rem)] ${className}`}
    >
      <Lines lines={lines} mobile={mobile} />
    </Tag>
  );
}

export function Frame({
  src,
  alt,
  className = "",
  imgClassName = "",
  hover = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  hover?: boolean;
}) {
  return (
    <div
      data-clip=""
      className={`relative overflow-hidden bg-ink ${hover ? "ih-hover" : ""} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`editorial-photo absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/** Intentional, data-ready frame shown where approved material has not been supplied. */
export function AwaitingFrame({
  label,
  className = "",
  tone = "light",
}: {
  label: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal=""
      className={`relative flex items-end overflow-hidden border p-6 ${dark ? "border-ivory/15 bg-ivory/[.03] text-ivory/45" : "border-ink/12 bg-linen/40 text-ink/45"} ${className}`}
    >
      <p className="relative text-[11px] uppercase tracking-[.14em]">{label}</p>
    </div>
  );
}

export function PlanCta({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      to="/contact"
      className={`t-button group inline-flex items-center gap-4 border border-gold px-7 py-4 uppercase tracking-[.16em] transition-colors duration-300 hover:bg-gold hover:text-ink ${tone === "dark" ? "text-gold" : "text-ink"}`}
    >
      Plan your event <ArrowRight className="ih-arrow size-3.5" />
    </Link>
  );
}

export function ClosingPlan({
  lines = ["Let’s plan", "the occasion."],
}: {
  lines?: ReactNode[];
}) {
  return (
    <section data-header-theme="dark" className="bg-ink py-14 text-ivory md:py-28">
      <LuxuryReveal className="editorial-grid grid gap-6 border-y border-ivory/18 py-10 md:grid-cols-12 md:items-end md:gap-10 md:py-20">
        <div className="md:col-span-3">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-gold/70" />
            <p className="eyebrow text-gold">Plan your event</p>
          </div>
        </div>
        <div className="md:col-span-9">
          <Heading lines={lines} animate={false} />
          <div className="mt-7 md:mt-10">
            <PlanCta />
          </div>
        </div>
      </LuxuryReveal>
    </section>
  );
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
/** True when a pinned desktop scene should run (wide viewport, motion allowed). */
export function usePinned(minWidth = 1024) {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const rm = window.matchMedia(reducedQuery);
    const update = () => setPinned(mq.matches && !rm.matches);
    update();
    mq.addEventListener("change", update);
    rm.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      rm.removeEventListener("change", update);
    };
  }, [minWidth]);
  return pinned;
}

/** 0..1 progress of a tall wrapper travelling past a sticky 100vh stage. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      setProgress((prev) => (Math.abs(prev - p) > 0.0005 ? p : prev));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);
  return progress;
}

/** Map p inside [a,b] to 0..1. */
export const span = (p: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (p - a) / (b - a)));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function usePinnedScene() {
  const ref = useRef<HTMLDivElement>(null);
  const pinned = usePinned();
  const progress = useScrollProgress(ref, pinned);
  return { ref, pinned, progress };
}

/** Adds data-in="true" once 20% of the element is visible (used for CSS-driven line draws). */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

/** Four-part Diamond mark: each piece can travel along its own vector and dim independently. */
const PIECES = [
  { d: "M60 40 L100 40 L100 80 L20 80 Z", v: [-1, -0.8] },
  { d: "M100 40 L140 40 L180 80 L100 80 Z", v: [1, -0.8] },
  { d: "M20 80 L100 80 L100 180 Z", v: [-1, 0.9] },
  { d: "M100 80 L180 80 L100 180 Z", v: [1, 0.9] },
] as const;
export function DiamondMark({
  spread = 0,
  active = -1,
  className = "",
}: {
  spread?: number;
  active?: number;
  className?: string;
}) {
  return (
    <svg viewBox="-60 -40 320 280" aria-hidden="true" className={className}>
      {PIECES.map((piece, i) => {
        const dim = active >= 0 && active !== i;
        return (
          <g
            key={i}
            style={{
              transform: `translate(${piece.v[0] * spread * 34}px, ${piece.v[1] * spread * 34}px)`,
              opacity: dim ? 0.22 : 1,
              transition: "opacity .45s cubic-bezier(.22,1,.36,1)",
            }}
          >
            <path
              d={piece.d}
              fill="currentColor"
              fillOpacity={active === i ? 0.18 : 0.06}
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {i < 2 ? (
              <path
                d={i === 0 ? "M60 40 L60 80 M80 40 L60 80" : "M140 40 L140 80 M120 40 L140 80"}
                stroke="currentColor"
                strokeWidth=".6"
                fill="none"
                opacity=".6"
              />
            ) : (
              <path
                d={i === 2 ? "M60 80 L100 180" : "M140 80 L100 180"}
                stroke="currentColor"
                strokeWidth=".6"
                fill="none"
                opacity=".6"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
