import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  computeMagneticOffset,
  getRouteCurtainLabel,
  splitEditorialLines,
} from "@/lib/awwwards-motion";
import { computeWrittenWordState, tokenizeManifestoParagraphs } from "@/lib/editorial-layouts";
import { useClientReducedMotion } from "@/lib/use-hydrated";

/** Calibrated Awwwards "Slow Web" expo-out bezier — weighted arrival, never bouncy. */
export const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export const LUXURY_VIEWPORT = {
  once: true,
  amount: "some",
} as const;

interface LuxuryRevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
}

/** Restrained viewport reveal for editorial headlines, copy columns, and closing bands. */
export function LuxuryReveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.8,
  className = "",
  ...rest
}: LuxuryRevealProps) {
  const prefersReducedMotion = useClientReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={LUXURY_VIEWPORT}
      transition={{ duration: prefersReducedMotion ? 0.01 : duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface LuxuryStaggerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
}

/** Staggered viewport container for editorial grids and collections. */
export function LuxuryStagger({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.04,
  className = "",
  ...rest
}: LuxuryStaggerProps) {
  const prefersReducedMotion = useClientReducedMotion();
  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={LUXURY_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
            delayChildren: prefersReducedMotion ? 0 : delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface LuxuryStaggerItemProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  y?: number;
}

/** Child item paired with LuxuryStagger for calm, rhythmic entrances. */
export function LuxuryStaggerItem({
  children,
  y = 24,
  className = "",
  ...rest
}: LuxuryStaggerItemProps) {
  const prefersReducedMotion = useClientReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: prefersReducedMotion ? 0.01 : 0.72, ease: LUXURY_EASE },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural masked line-by-line display typography reveal.
 * Lines glide smoothly up from behind an overflow mask with heavy expo deceleration.
 */
export function MaskedEditorialLines({
  id,
  lines,
  text,
  maxCharsPerLine = 28,
  as = "h1",
  className = "",
  immediate = false,
  delay = 0.04,
}: {
  id?: string | undefined;
  lines?: readonly string[] | undefined;
  text?: string | undefined;
  maxCharsPerLine?: number | undefined;
  as?: "h1" | "h2" | "h3" | "p" | undefined;
  className?: string | undefined;
  immediate?: boolean | undefined;
  delay?: number | undefined;
}) {
  const prefersReducedMotion = useClientReducedMotion();
  const resolvedLines =
    lines && lines.length > 0 ? lines : text ? splitEditorialLines(text, maxCharsPerLine) : [];

  const Tag = as;

  return (
    <Tag id={id} className={className}>
      {resolvedLines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.22em] -mb-[0.16em] pt-[0.04em]"
        >
          <motion.span
            className="block"
            initial={
              prefersReducedMotion
                ? false
                : immediate
                  ? { y: "24%", opacity: 1 }
                  : { y: "105%", opacity: 0 }
            }
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : { whileInView: { y: "0%", opacity: 1 }, viewport: LUXURY_VIEWPORT })}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.88,
              delay: prefersReducedMotion ? 0 : delay + index * 0.09,
              ease: LUXURY_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Editorial clip-path image curtain with vertical unmasking over 0.78s,
 * 1.06 -> 1.0 counter-scale settle, and unified Leica film grade.
 */
export function CurtainImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  objectPosition = "50% 50%",
  priority = false,
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  imgClassName?: string | undefined;
  objectPosition?: string | undefined;
  priority?: boolean | undefined;
  delay?: number | undefined;
}) {
  const prefersReducedMotion = useClientReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : priority
            ? { clipPath: "inset(6% 0% 0% 0%)" }
            : { clipPath: "inset(18% 0% 0% 0%)", opacity: 0.72 }
      }
      {...(priority
        ? { animate: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } }
        : {
            whileInView: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
            viewport: LUXURY_VIEWPORT,
          })}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.78, delay, ease: LUXURY_EASE }}
      className={`relative overflow-hidden bg-ink ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        referrerPolicy="no-referrer"
        initial={prefersReducedMotion ? false : { scale: 1.06 }}
        {...(priority
          ? { animate: { scale: 1 } }
          : { whileInView: { scale: 1 }, viewport: LUXURY_VIEWPORT })}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.9, delay, ease: LUXURY_EASE }}
        style={{ objectPosition }}
        className={`editorial-photo h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

/**
 * Tactile damped magnetic pull wrapper for primary editorial CTAs.
 * Active on fine-pointer desktop devices; automatically disabled for touch/reduced motion.
 */
export function MagneticControl({
  children,
  className = "",
  strength = 0.22,
  maxOffset = 8,
}: {
  children: ReactNode;
  className?: string | undefined;
  strength?: number | undefined;
  maxOffset?: number | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useClientReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.45 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const next = computeMagneticOffset(event.clientX, event.clientY, rect, strength, maxOffset);
    rawX.set(next.x);
    rawY.set(next.y);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...(prefersReducedMotion ? {} : { style: { x, y } })}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cinematic obsidian curtain route transition for client-side navigations.
 * SSR first paint renders immediately at full opacity with zero blocking veil.
 */
export function LuxuryPageShell({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  const prefersReducedMotion = useClientReducedMotion();
  const previousRouteRef = useRef(routeKey);
  const [curtain, setCurtain] = useState<{ key: string; label: string } | null>(null);

  useEffect(() => {
    if (routeKey === previousRouteRef.current) return;
    previousRouteRef.current = routeKey;

    if (prefersReducedMotion) return;

    const label = getRouteCurtainLabel(routeKey);
    const id = `${routeKey}-${Date.now()}`;
    setCurtain({ key: id, label });

    const timer = window.setTimeout(() => {
      setCurtain((curr) => (curr?.key === id ? null : curr));
    }, 580);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, routeKey]);

  return (
    <>
      <AnimatePresence>
        {curtain ? (
          <motion.div
            key={curtain.key}
            aria-hidden="true"
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.56, delay: 0.06, ease: LUXURY_EASE }}
            className="pointer-events-none fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink text-ivory"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gold/55" />
              <span className="size-1.5 rotate-45 bg-gold" />
              <span className="h-px w-8 bg-gold/55" />
            </div>
            <p className="font-display mt-5 text-3xl tracking-[-0.015em] text-ivory md:text-4xl">
              {curtain.label}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        key={routeKey}
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.36, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </>
  );
}

/**
 * Scroll-driven "text being written" editorial manifesto.
 * Words progressively illuminate from etched ghost ink through a warm champagne-gold
 * writing edge into crisp full ink as the visitor scrolls.
 */
export function ScrollWrittenManifesto({
  eyebrow,
  headline,
  paragraphs,
  signature,
  coordinates,
  tone = "light",
  mode = "inline",
  align = "left",
  bold = false,
  showMetaHeader = true,
  testId,
}: {
  eyebrow?: string | undefined;
  headline?: readonly string[] | undefined;
  paragraphs: readonly string[];
  signature?: string | undefined;
  coordinates?: string | undefined;
  tone?: "light" | "dark" | undefined;
  mode?: "pinned" | "inline" | undefined;
  align?: "left" | "center" | undefined;
  bold?: boolean | undefined;
  showMetaHeader?: boolean | undefined;
  testId?: string | undefined;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useClientReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const isPinned = mode === "pinned" && isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isPinned ? ["start start", "end end"] : ["start 0.86", "end 0.44"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  const [progress, setProgress] = useState(0);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    setProgress((prev) => (Math.abs(prev - latest) > 0.002 ? latest : prev));
  });

  useEffect(() => {
    if (prefersReducedMotion) setProgress(1);
  }, [prefersReducedMotion]);

  const tokenizedParagraphs = useMemo(() => tokenizeManifestoParagraphs(paragraphs), [paragraphs]);
  const totalWords = useMemo(
    () => tokenizedParagraphs.reduce((sum, p) => sum + p.length, 0),
    [tokenizedParagraphs],
  );

  const effectiveProgress = prefersReducedMotion ? 1 : progress;
  const dark = tone === "dark";
  const centered = align === "center";
  const inkColor = dark ? "rgb(250, 248, 243)" : "rgb(22, 25, 21)";
  const edgeGoldColor = dark ? "rgb(214, 181, 108)" : "rgb(154, 118, 56)";
  const signatureReveal = Math.max(0, Math.min(1, (effectiveProgress - 0.8) / 0.18));
  const hasHeadline = Boolean(headline && headline.length > 0);

  const content = (
    <div className="editorial-grid w-full">
      {showMetaHeader && eyebrow ? (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-b pb-5 ${
            dark ? "border-ivory/15" : "border-ink/12"
          }`}
        >
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className={`h-px w-8 ${dark ? "bg-gold/75" : "bg-antique-gold"}`}
            />
            <p className={`eyebrow ${dark ? "text-gold" : "text-antique-gold"}`}>{eyebrow}</p>
          </div>

          {coordinates ? (
            <span
              className={`hidden text-[10.5px] font-medium uppercase tracking-[0.18em] sm:inline ${
                dark ? "text-ivory/50" : "text-ink/50"
              }`}
            >
              {coordinates}
            </span>
          ) : null}
        </div>
      ) : eyebrow ? (
        <div className={`mb-10 flex flex-col gap-4 ${centered ? "items-center" : "items-start"}`}>
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className={`h-px w-9 ${dark ? "bg-gold/65" : "bg-antique-gold/60"}`}
            />
            <span
              aria-hidden="true"
              className={`size-1.5 rotate-45 ${dark ? "bg-gold" : "bg-antique-gold"}`}
            />
            <span
              aria-hidden="true"
              className={`h-px w-9 ${dark ? "bg-gold/65" : "bg-antique-gold/60"}`}
            />
          </div>
          <p className={`eyebrow ${dark ? "text-gold" : "text-antique-gold"}`}>{eyebrow}</p>
        </div>
      ) : null}

      <div
        className={
          hasHeadline
            ? "mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start"
            : showMetaHeader
              ? "mt-10 lg:mt-14"
              : ""
        }
      >
        {hasHeadline && headline ? (
          <div className="lg:col-span-4">
            <h2
              className={`font-display text-[clamp(2rem,3.4vw,3.15rem)] font-normal not-italic leading-[1.06] tracking-[-0.024em] ${
                dark ? "text-ivory" : "text-ink"
              }`}
            >
              {headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <div className="mt-8 hidden lg:block">
              <div className={`h-px w-full overflow-hidden ${dark ? "bg-ivory/14" : "bg-ink/12"}`}>
                <div
                  className={`h-full origin-left ${dark ? "bg-gold" : "bg-antique-gold"}`}
                  style={{ transform: `scaleX(${Math.max(0.03, effectiveProgress)})` }}
                />
              </div>
            </div>
          </div>
        ) : null}

        <div
          className={
            hasHeadline
              ? "space-y-6 lg:col-span-8 lg:pl-6"
              : `mx-auto max-w-[54rem] space-y-7 ${centered ? "text-center" : ""}`
          }
        >
          {tokenizedParagraphs.map((words, pIdx) => (
            <p
              key={`manifesto-p-${pIdx}`}
              className={`font-display not-italic !max-w-none ${
                bold ? "font-medium tracking-[-0.014em]" : "font-normal tracking-[-0.012em]"
              } ${centered ? "mx-auto text-center" : ""} ${
                pIdx === 0
                  ? "text-[clamp(1.38rem,2.75vw,2.6rem)] leading-[1.34]"
                  : "text-[clamp(1.18rem,2.05vw,1.95rem)] leading-[1.4]"
              }`}
            >
              {words.map((token) => {
                const state = computeWrittenWordState(
                  effectiveProgress,
                  token.globalIndex,
                  totalWords,
                );
                const opacity = 0.22 + state.reveal * 0.78;
                const translateY = (1 - state.reveal) * 3;
                return (
                  <span
                    key={`${token.globalIndex}-${token.word}`}
                    data-word-reveal={state.reveal.toFixed(2)}
                    className="mr-[0.26em] inline-block transition-colors duration-200 will-change-[opacity,transform]"
                    style={{
                      opacity,
                      transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)`,
                      color: state.isWritingEdge ? edgeGoldColor : inkColor,
                    }}
                  >
                    {token.word}
                  </span>
                );
              })}
            </p>
          ))}

          {signature ? (
            <div
              className={`mt-8 pt-5 transition-opacity duration-500 md:mt-12 md:pt-7 ${
                centered ? "mx-auto max-w-md text-center" : ""
              }`}
              style={{
                opacity: 0.35 + signatureReveal * 0.65,
                transform: `translate3d(0, ${((1 - signatureReveal) * 8).toFixed(1)}px, 0)`,
              }}
            >
              <div
                className={`mb-4 h-px w-full overflow-hidden md:mb-5 ${
                  dark ? "bg-ivory/15" : "bg-ink/12"
                }`}
              >
                <div
                  className={`h-full origin-left ${dark ? "bg-gold" : "bg-antique-gold"}`}
                  style={{ transform: `scaleX(${Math.max(0.05, effectiveProgress)})` }}
                />
              </div>
              <p
                className={`font-sans text-[11px] font-medium uppercase tracking-[0.22em] ${
                  centered ? "mx-auto text-center" : ""
                } ${dark ? "text-gold" : "text-antique-gold"}`}
              >
                {signature}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <section
      ref={containerRef}
      data-header-theme={dark ? "dark" : "light"}
      data-testid={testId}
      data-write-progress={effectiveProgress.toFixed(2)}
      className={`relative ${
        dark ? "bg-ink text-ivory" : "bg-ivory text-ink"
      } ${isPinned ? (totalWords <= 55 ? "h-[165svh]" : "h-[205svh]") : "py-14 md:py-26 lg:py-32"}`}
    >
      {isPinned ? (
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
          {content}
        </div>
      ) : (
        content
      )}
    </section>
  );
}

/**
 * Museum-grade photographic plate with scroll-linked subtle inner parallax,
 * architectural clip-path reveal, unified Leica film grade (.editorial-photo),
 * and clean unboxed archival captions.
 */
export function ParallaxEditorialFrame({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  objectPosition = "50% 50%",
  plateNumber,
  caption,
  tone = "light",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  aspectClass?: string | undefined;
  objectPosition?: string | undefined;
  plateNumber?: string | undefined;
  caption?: string | undefined;
  tone?: "light" | "dark" | undefined;
  priority?: boolean | undefined;
  className?: string | undefined;
}) {
  const frameRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useClientReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const dark = tone === "dark";

  return (
    <figure ref={frameRef} className={`group m-0 ${className}`}>
      <motion.div
        initial={
          prefersReducedMotion || priority
            ? false
            : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0.78 }
        }
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={LUXURY_VIEWPORT}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.92, ease: LUXURY_EASE }}
        className={`relative w-full overflow-hidden bg-ink ${aspectClass}`}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          referrerPolicy="no-referrer"
          style={
            prefersReducedMotion
              ? { objectPosition }
              : { y: parallaxY, scale: 1.09, objectPosition }
          }
          className="editorial-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.12]"
        />
      </motion.div>

      {plateNumber || caption ? (
        <figcaption
          className={`mt-3 flex items-baseline justify-between gap-4 border-t pt-2.5 text-[11px] uppercase tracking-[0.14em] ${
            dark ? "border-ivory/15 text-ivory/60" : "border-ink/12 text-ink/55"
          }`}
        >
          {plateNumber ? (
            <span className={`shrink-0 font-medium ${dark ? "text-gold" : "text-antique-gold"}`}>
              {plateNumber}
            </span>
          ) : null}
          {caption ? <span className="truncate text-right">{caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Magazine-editorial media plate with strict aspect ratio framing, clip-path
 * curtain reveal, counter-scale settle, and perimeter micro-typography.
 */
export function EditorialMediaPlate({
  src,
  alt,
  aspectClass = "aspect-[4/5]",
  objectPosition = "50% 50%",
  figureCode,
  caption,
  metaRight,
  tone = "light",
  priority = false,
  delay = 0,
  className = "",
  imgClassName = "",
  frameClassName = "",
}: {
  src: string;
  alt: string;
  aspectClass?: string | undefined;
  objectPosition?: string | undefined;
  figureCode?: string | undefined;
  caption?: string | undefined;
  metaRight?: string | undefined;
  tone?: "light" | "dark" | undefined;
  priority?: boolean | undefined;
  delay?: number | undefined;
  className?: string | undefined;
  imgClassName?: string | undefined;
  frameClassName?: string | undefined;
}) {
  const dark = tone === "dark";
  return (
    <figure className={`group m-0 ${className}`}>
      <CurtainImage
        src={src}
        alt={alt}
        objectPosition={objectPosition}
        priority={priority}
        delay={delay}
        className={`w-full ${aspectClass} ${frameClassName}`}
        imgClassName={imgClassName}
      />
      {figureCode || caption || metaRight ? (
        <figcaption
          className={`mt-3 flex items-baseline justify-between gap-4 border-t pt-2.5 text-[10.5px] uppercase tracking-[0.15em] ${
            dark ? "border-ivory/15 text-ivory/60" : "border-ink/10 text-ink/55"
          }`}
        >
          <span className="flex min-w-0 items-baseline gap-2.5">
            {figureCode ? (
              <span
                className={`t-num shrink-0 font-medium ${dark ? "text-gold" : "text-antique-gold"}`}
              >
                {figureCode}
              </span>
            ) : null}
            {caption ? <span className="truncate">{caption}</span> : null}
          </span>
          {metaRight ? <span className="t-num shrink-0 opacity-75">{metaRight}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Standardized bottom-aligned architectural hero for internal pages.
 * Full-bleed scroll-parallax photography, calibrated obsidian gradients, and
 * readable contrast scrims. On mobile (`< md`), holds a compact height (~60-66svh)
 * so the first chapter begins promptly.
 */
export function UnifiedInternalHero({
  eyebrow,
  headlineLines,
  headlineText,
  lead,
  imageSrc,
  imageAlt,
  imageObjectPosition = "50% 45%",
  scrollHref,
  scrollLabel,
  breadcrumb,
  actions,
  bottomBar,
  ariaLabel,
  testId,
  variant = "monumental",
}: {
  eyebrow: string;
  chapterIndex?: string | undefined;
  headlineLines?: readonly string[] | undefined;
  headlineText?: string | undefined;
  lead: string;
  imageSrc: string;
  imageAlt: string;
  imageObjectPosition?: string | undefined;
  coordinates?: string | undefined;
  regionLabel?: string | undefined;
  scrollHref?: string | undefined;
  scrollLabel?: string | undefined;
  breadcrumb?: ReactNode | undefined;
  actions?: ReactNode | undefined;
  bottomBar?: ReactNode | undefined;
  ariaLabel?: string | undefined;
  testId?: string | undefined;
  variant?: "monumental" | "documentary" | undefined;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useClientReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const isDoc = variant === "documentary";

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      data-testid={testId}
      aria-label={ariaLabel ?? eyebrow}
      className={`relative isolate flex w-full flex-col justify-end overflow-hidden bg-ink text-ivory ${
        isDoc ? "min-h-[58svh] md:min-h-[76svh]" : "min-h-[60svh] md:min-h-[84svh]"
      }`}
    >
      <motion.div
        {...(prefersReducedMotion ? {} : { style: { y: bgY } })}
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          initial={prefersReducedMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 1.1, ease: LUXURY_EASE }}
          style={{ objectPosition: imageObjectPosition }}
          className="editorial-photo h-full w-full object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/66 to-ink/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/82 to-transparent"
        />
      </motion.div>

      <div className="editorial-grid relative z-10 w-full pb-8 pt-24 md:pb-14 md:pt-32 lg:pb-18">
        <div className="max-w-4xl">
          {breadcrumb ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.45,
                delay: 0.04,
                ease: LUXURY_EASE,
              }}
              className="mb-3"
            >
              {breadcrumb}
            </motion.div>
          ) : null}

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.5,
              delay: 0.06,
              ease: LUXURY_EASE,
            }}
            className="flex items-center gap-3.5"
          >
            <span aria-hidden="true" className="h-px w-7 bg-gold/75" />
            <p className="eyebrow text-gold">{eyebrow}</p>
          </motion.div>

          <MaskedEditorialLines
            as="h1"
            immediate
            delay={0.12}
            lines={headlineLines}
            text={headlineText}
            maxCharsPerLine={28}
            className="t-h1 mt-3.5 text-balance text-ivory md:mt-5"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.55,
              delay: 0.22,
              ease: LUXURY_EASE,
            }}
            className="t-lead mt-3.5 max-w-[46ch] text-ivory/90 md:mt-5 md:max-w-[58ch]"
          >
            {lead}
          </motion.p>

          {actions || scrollHref ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.55,
                delay: 0.3,
                ease: LUXURY_EASE,
              }}
              className="mt-5 flex flex-wrap items-center gap-4 md:mt-7 md:gap-6"
            >
              {actions}
              {scrollHref && scrollLabel ? (
                <a
                  href={scrollHref}
                  className="inline-flex min-h-[44px] items-center border-b border-ivory/40 pb-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/88 transition-colors hover:border-gold hover:text-gold"
                >
                  {scrollLabel}
                </a>
              ) : null}
            </motion.div>
          ) : null}
        </div>
      </div>

      {bottomBar ? <div className="relative z-10 w-full">{bottomBar}</div> : null}
    </section>
  );
}
