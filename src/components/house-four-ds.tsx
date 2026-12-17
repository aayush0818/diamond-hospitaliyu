import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import markSvg from "@/assets/diamond-mark.svg?raw";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { usePinned, useScrollProgress } from "@/components/internal";
import {
  centralDInterpolatedTransform,
  centralDPaths,
  FOUR_D_PHASE_MIDPOINTS,
  fourDContinuousWeights,
  fourDIdeas,
  fourDPhase,
  fourDsIntro,
  type FourDPhase,
} from "@/lib/house-story";

/**
 * Extracts exact <path d="..."> strings from the approved official Diamond emblem SVG.
 * Paths 0..12 and 15..31 remain strictly stationary; ONLY the four central D shapes
 * (path 13 = top D, path 14 clipped along its diagonal seams = right/bottom/left Ds)
 * are separated into individually controllable vector groups with stable React keys.
 */
function parseDiamondMarkPaths(raw: string): string[] {
  const paths: string[] = [];
  const regex = /<path\s+d="([^"]+)"\s*\/>/g;
  let match: RegExpExecArray | null = regex.exec(raw);
  while (match !== null) {
    if (match[1]) paths.push(match[1]);
    match = regex.exec(raw);
  }
  return paths;
}

// Exact geometric centres of the 4 central D shapes in viewBox (0..1000, 0..976)
// around the emblem centre star at (447.7, 534.8).
const D_ORIGINS: readonly [number, number][] = [
  [447.2, 463.2], // 0: Top D (Dish)
  [520.0, 534.8], // 1: Right D (Detail)
  [447.7, 608.0], // 2: Bottom D (Diversity)
  [374.0, 534.8], // 3: Left D (Devotion)
];

// Tight geometric clip regions isolating ONLY the Right, Bottom, and Left D letterforms
// inside path 14 while cleanly excluding the two ornamental diagonal corner joins at y > 589.5.
const JOINED_D_WEDGES: Record<number, string> = {
  1: "472,472 576,472 576,589.5 504,589.5 472,566", // Right D (Detail)
  2: "392,590 424,565 472,565 503,590 503,658 392,658", // Bottom D (Diversity)
  3: "322,472 424,472 424,566 392,589.5 322,589.5", // Left D (Devotion)
};

function DiamondEmblemVector({
  progress,
  phase,
  reducedMotion,
  onSelectD,
}: {
  progress: number;
  phase: FourDPhase;
  reducedMotion: boolean;
  onSelectD?: (index: 0 | 1 | 2 | 3) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const allPaths = useMemo(() => parseDiamondMarkPaths(markSvg), []);

  const topDPath = allPaths[centralDPaths.top] ?? "";
  const joinedDPath = allPaths[centralDPaths.joinedSidesAndBottom] ?? "";
  const stationaryPaths = useMemo(
    () =>
      allPaths
        .map((d, i) => ({ d, i }))
        .filter(({ i }) => i !== centralDPaths.top && i !== centralDPaths.joinedSidesAndBottom),
    [allPaths],
  );

  const weights = useMemo(() => fourDContinuousWeights(progress), [progress]);
  const maxWeight = Math.max(...weights);
  const isComposed = phase === "intro" || phase === "resolved";

  // Smoothly track the spotlight aura centre towards whichever D has weight > 0
  const auraCenter = useMemo(() => {
    let cx = 447.7;
    let cy = 534.8;
    weights.forEach((w, idx) => {
      const origin = D_ORIGINS[idx];
      if (origin && w > 0) {
        cx += (origin[0] - 447.7) * w;
        cy += (origin[1] - 534.8) * w;
      }
    });
    return [cx, cy] as const;
  }, [weights]);

  const dDataAttrs: Record<string, string> = {};
  [0, 1, 2, 3].forEach((idx) => {
    const w = weights[idx] ?? 0;
    const t = centralDInterpolatedTransform(idx, w, maxWeight);
    const scale = reducedMotion ? 1 + 0.16 * w : t.scale;
    dDataAttrs[`data-d-${idx}-scale`] = scale.toFixed(2);
    dDataAttrs[`data-d-${idx}-weight`] = w.toFixed(2);
    dDataAttrs[`data-d-${idx}-active`] = String(phase === idx);
  });

  // Outer wreath stays calm and complete when composed, dims gently when a D steps forward
  const outerOpacity = 0.94 - 0.44 * maxWeight;
  // Subtle recessed socket outline of the resting 4 Ds only fades in while a D lifts out
  const socketOpacity = 0.18 * maxWeight;

  return (
    <svg
      viewBox="35 50 930 940"
      role="img"
      aria-label="The Diamond Hospitality emblem highlighting Dish, Detail, Diversity and Devotion at its centre"
      data-emblem-svg=""
      data-phase={String(phase)}
      data-composed={String(isComposed)}
      data-progress={progress.toFixed(3)}
      {...dDataAttrs}
      className="h-full w-full overflow-visible select-none"
    >
      <defs>
        {/* Resting brushed antique-warm gold for the complete emblem */}
        <linearGradient id={`${uid}-gold-base`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#DFBA72" />
          <stop offset="48%" stopColor="#C1984C" />
          <stop offset="100%" stopColor="#9E7832" />
        </linearGradient>

        {/* High-contrast luminous champagne gold for the emerging central D */}
        <linearGradient id={`${uid}-gold-active`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="45%" stopColor="#EAC16C" />
          <stop offset="100%" stopColor="#C1984C" />
        </linearGradient>

        {/* Restrained ambient glow behind the currently emerging central D */}
        <radialGradient id={`${uid}-active-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9AE5B" stopOpacity="0.34" />
          <stop offset="56%" stopColor="#C1984C" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#C1984C" stopOpacity="0" />
        </radialGradient>

        {/* Dimensional elevation shadow when a central D steps forward */}
        <filter id={`${uid}-lift-shadow`} x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#070907" floodOpacity="0.88" />
        </filter>

        {/* Exact seam wedges isolating Right, Bottom, and Left Ds from path 14 */}
        {[1, 2, 3].map((idx) => (
          <clipPath key={idx} id={`${uid}-wedge-${idx}`} clipPathUnits="userSpaceOnUse">
            <polygon points={JOINED_D_WEDGES[idx]} />
          </clipPath>
        ))}
      </defs>

      {/* Ambient glow behind the emerging D (gentle warm halo when composed) */}
      <circle
        cx={auraCenter[0]}
        cy={auraCenter[1]}
        r={148 + 46 * (1 - maxWeight)}
        fill={`url(#${uid}-active-aura)`}
        opacity={0.42 + 0.58 * maxWeight}
      />

      {/* Stationary outer wreath, ornate flourishes, and central diamond star (never moved) */}
      <g
        data-emblem-stationary=""
        transform="translate(0, 976) scale(0.1, -0.1)"
        fill={`url(#${uid}-gold-base)`}
        opacity={outerOpacity}
      >
        {stationaryPaths.map(({ d, i }) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Faint resting socket silhouette revealed only while a D steps forward */}
      <g
        aria-hidden="true"
        transform="translate(0, 976) scale(0.1, -0.1)"
        fill="#C1984C"
        opacity={socketOpacity}
      >
        <path d={topDPath} />
        <path d={joinedDPath} />
      </g>

      {/* Four individually separated central Ds with stable React keys (zero remount flicker) */}
      {([0, 1, 2, 3] as const).map((idx) => {
        const w = weights[idx] ?? 0;
        const t = centralDInterpolatedTransform(idx, w, maxWeight);
        const [originX, originY] = D_ORIGINS[idx] ?? [447.7, 534.8];
        const effectiveScale = reducedMotion ? 1 + 0.16 * w : t.scale;
        const effectiveTx = reducedMotion ? 0 : t.tx;
        const effectiveTy = reducedMotion ? 0 : t.ty;
        const isLifted = w > 0.15;
        const dPath = idx === 0 ? topDPath : joinedDPath;
        const clipUrl = idx > 0 ? `url(#${uid}-wedge-${idx})` : undefined;

        return (
          <g
            key={idx}
            data-four-d-piece={idx}
            data-four-d-active={String(phase === idx)}
            onClick={onSelectD ? () => onSelectD(idx) : undefined}
            style={{
              cursor: onSelectD ? "pointer" : "default",
              transformOrigin: `${originX}px ${originY}px`,
              transform: `translate(${effectiveTx.toFixed(2)}px, ${effectiveTy.toFixed(2)}px) scale(${effectiveScale.toFixed(4)})`,
              opacity: t.opacity,
              filter: isLifted ? `url(#${uid}-lift-shadow)` : "none",
            }}
          >
            <g clipPath={clipUrl}>
              <g transform="translate(0, 976) scale(0.1, -0.1)">
                {/* Resting brushed gold base */}
                <path d={dPath} fill={`url(#${uid}-gold-base)`} />
                {/* Luminous champagne gold & bright rim smoothly blended in by emergence weight w */}
                <path
                  d={dPath}
                  fill={`url(#${uid}-gold-active)`}
                  stroke="#FFF5D6"
                  strokeWidth={18 * w}
                  strokeLinejoin="round"
                  opacity={w}
                />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function HouseFourDs() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const desktopScrollDriven = usePinned(1024);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobileSelected, setMobileSelected] = useState<0 | 1 | 2 | 3>(0);
  const [mobileScrollProgress, setMobileScrollProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const mobileScrollDriven = !desktopScrollDriven && !reducedMotion;

  const desktopProgress = useScrollProgress(wrapperRef, desktopScrollDriven);

  // True scroll-driven Framer Motion choreography on mobile (< 1024px)
  const { scrollYProgress: rawMobileScroll } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const smoothMobileScroll = useSpring(rawMobileScroll, {
    stiffness: 190,
    damping: 30,
    mass: 0.3,
  });

  useMotionValueEvent(smoothMobileScroll, "change", (latest) => {
    if (mobileScrollDriven) {
      setMobileScrollProgress(Math.min(1, Math.max(0, latest)));
    }
  });

  const effectiveProgress = desktopScrollDriven
    ? desktopProgress
    : mobileScrollDriven
      ? mobileScrollProgress
      : FOUR_D_PHASE_MIDPOINTS[mobileSelected];

  const phase: FourDPhase =
    desktopScrollDriven || mobileScrollDriven ? fourDPhase(effectiveProgress) : mobileSelected;
  const activeIdea = typeof phase === "number" ? fourDIdeas[phase] : null;
  const isIntro = phase === "intro";
  const isResolved = phase === "resolved";

  const selectPhase = (target: FourDPhase) => {
    if ((desktopScrollDriven || mobileScrollDriven) && !reducedMotion) {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const travel = Math.max(0, rect.height - window.innerHeight);
      const targetY = docTop + travel * FOUR_D_PHASE_MIDPOINTS[target];
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    if (typeof target === "number") {
      setMobileSelected(target);
    }
  };

  return (
    <section
      ref={wrapperRef}
      data-header-theme="dark"
      data-four-ds=""
      data-phase={String(phase)}
      data-active-d={typeof phase === "number" ? phase : isResolved ? 4 : -1}
      className={`relative border-t border-ivory/15 bg-ink text-ivory ${
        desktopScrollDriven
          ? "house-four-ds-scroll"
          : mobileScrollDriven
            ? "min-h-[245svh] overflow-x-clip"
            : "py-14 md:py-16"
      }`}
    >
      {/* DESKTOP STICKY SCROLL-DRIVEN STAGE (>= 1024px) */}
      {desktopScrollDriven ? (
        <div className="house-four-ds-stage sticky top-0 flex items-center">
          <div className="editorial-grid w-full">
            <div className="grid grid-cols-12 items-center gap-8">
              {/* LEFT: 3 Columns — Title & Interactive Phase Index */}
              <div className="col-span-3">
                <p className="eyebrow text-gold">{fourDsIntro.eyebrow}</p>
                <h2 className="mt-4 text-ivory">
                  {fourDsIntro.headlineLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>

                <div
                  role="tablist"
                  aria-label="The Four Ds of Diamond"
                  className="mt-7 flex flex-col gap-1.5 border-t border-ivory/15 pt-5"
                >
                  {fourDIdeas.map((idea, idx) => {
                    const isCurrent = phase === idx;
                    return (
                      <button
                        key={idea.name}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => selectPhase(idx as 0 | 1 | 2 | 3)}
                        className={`group flex items-center justify-between py-1.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          isCurrent ? "text-gold" : "text-ivory/50 hover:text-ivory/85"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="t-num">{idea.index}</span>
                          <span className="font-sans text-[13px] font-medium uppercase tracking-[0.06em]">
                            {idea.name}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-px transition-all duration-300 ${
                            isCurrent ? "w-8 bg-gold" : "w-3 bg-ivory/20 group-hover:w-5"
                          }`}
                        />
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isResolved}
                    onClick={() => selectPhase("resolved")}
                    className={`mt-1 flex items-center justify-between border-t border-ivory/15 pt-2.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      isResolved ? "text-gold" : "text-ivory/45 hover:text-ivory/80"
                    }`}
                  >
                    <span className="font-sans text-[12px] font-medium uppercase tracking-[0.08em]">
                      Complete Mark
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-300 ${
                        isResolved ? "w-8 bg-gold" : "w-3 bg-ivory/20"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* CENTRE: 5 Columns — Large Official Diamond Emblem */}
              <div className="col-span-5 flex flex-col items-center justify-center">
                <div
                  data-emblem-container=""
                  className="relative aspect-square h-[min(62svh,500px)] w-[min(62svh,500px)] max-w-full"
                >
                  <DiamondEmblemVector
                    progress={effectiveProgress}
                    phase={phase}
                    reducedMotion={reducedMotion}
                    onSelectD={(idx) => selectPhase(idx)}
                  />
                </div>
              </div>

              {/* RIGHT: 4 Columns — Synced Principle Editorial Copy & 4-Step Progress */}
              <div className="col-span-4">
                <div aria-live="polite" className="min-h-[290px] border-l border-ivory/15 pl-8">
                  {activeIdea ? (
                    <article key={activeIdea.name} className="house-d-panel-enter">
                      <p className="t-num tracking-[0.14em] text-gold">
                        {activeIdea.index} / 04
                      </p>
                      <h3 className="house-d-heading mt-3 font-display font-normal text-ivory">
                        {activeIdea.name}
                      </h3>
                      <p className="t-lead mt-3 text-gold">{activeIdea.sub}</p>
                      <p className="t-body mt-4 text-ivory/80">{activeIdea.body}</p>
                    </article>
                  ) : isIntro ? (
                    <article key="intro" className="house-d-panel-enter">
                      <p className="t-num tracking-[0.14em] text-gold">THE MARK · COMPOSED</p>
                      <h3 className="house-d-heading mt-3 font-display font-normal text-ivory">
                        {fourDsIntro.introTitle}
                      </h3>
                      <p className="t-body mt-4 text-ivory/80">{fourDsIntro.introBody}</p>
                    </article>
                  ) : (
                    <article key="resolved" className="house-d-panel-enter">
                      <p className="t-num tracking-[0.14em] text-gold">04 / 04 · COMPLETE</p>
                      <h3 className="house-d-heading mt-3 font-display font-normal text-ivory">
                        {fourDsIntro.resolutionTitle}
                      </h3>
                      <p className="t-body mt-4 text-ivory/80">{fourDsIntro.resolutionBody}</p>
                    </article>
                  )}

                  <div className="mt-7 border-t border-ivory/15 pt-5">
                    <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                      {fourDIdeas.map((idea, idx) => {
                        const filled = isResolved || (typeof phase === "number" && idx <= phase);
                        const current = phase === idx;
                        return (
                          <div key={idea.name} className="space-y-1.5">
                            <div className="h-[2px] w-full overflow-hidden bg-ivory/15">
                              <div
                                className="h-full origin-left bg-gold transition-transform duration-300"
                                style={{ transform: filled ? "scaleX(1)" : "scaleX(0)" }}
                              />
                            </div>
                            <span
                              className={`block font-sans text-[11px] uppercase tracking-[0.06em] transition-colors duration-200 ${
                                current || isResolved ? "text-gold" : "text-ivory/40"
                              }`}
                            >
                              {idea.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : mobileScrollDriven ? (
        /* MOBILE & TABLET SCROLL-DRIVEN STICKY EMBLEM STAGE (< 1024px) */
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between pb-5 pt-[76px]">
          <div className="editorial-grid flex h-full w-full flex-col justify-between">
            {/* Top header + live champagne-gold progress hairline */}
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow text-gold">{fourDsIntro.eyebrow}</p>
                <span className="t-num text-[11px] text-gold/85">
                  {activeIdea
                    ? `${activeIdea.index} / 04`
                    : isResolved
                      ? "04 / 04"
                      : "THE MARK"}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-[1.7rem] font-normal leading-[1.06] text-ivory sm:text-[2rem]">
                {fourDsIntro.headlineLines.join(" ")}
              </h2>
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-full overflow-hidden bg-ivory/12"
              >
                <motion.div
                  className="h-full origin-left bg-gold"
                  style={{ scaleX: smoothMobileScroll }}
                />
              </div>
            </div>

            {/* Center: Official Diamond SVG Emblem scrubbing smoothly with scroll */}
            <div className="flex flex-1 flex-col items-center justify-center py-2">
              <div
                data-emblem-container=""
                className="relative aspect-square w-[min(56vw,236px)] sm:w-[264px]"
              >
                <DiamondEmblemVector
                  progress={effectiveProgress}
                  phase={phase}
                  reducedMotion={false}
                  onSelectD={(idx) => selectPhase(idx)}
                />
              </div>
            </div>

            {/* Bottom: Quick-jump D selector + synced AnimatePresence principle narrative */}
            <div>
              <div
                role="tablist"
                aria-label="The Four Ds of Diamond"
                className="grid grid-cols-4 gap-1.5"
              >
                {fourDIdeas.map((idea, idx) => {
                  const isCurrent = phase === idx;
                  const isPassed =
                    isResolved || (typeof phase === "number" && idx < phase);
                  return (
                    <button
                      key={idea.name}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => selectPhase(idx as 0 | 1 | 2 | 3)}
                      className={`relative min-h-[40px] cursor-pointer border px-1 py-1.5 text-center font-sans text-[10px] font-medium uppercase tracking-[0.06em] transition-colors active:scale-95 ${
                        isCurrent
                          ? "border-gold bg-gold text-ink"
                          : isPassed
                            ? "border-gold/45 bg-gold/10 text-gold"
                            : "border-ivory/18 text-ivory/65"
                      }`}
                    >
                      {idea.name}
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-3.5 min-h-[126px] border-t border-ivory/15 pt-3.5"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {activeIdea ? (
                    <motion.article
                      key={activeIdea.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      data-mobile-d-card={phase}
                    >
                      <p className="font-display text-[1.4rem] leading-[1.12] text-ivory">
                        <span className="text-gold">{activeIdea.name}</span> —{" "}
                        {activeIdea.sub}
                      </p>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.55] text-ivory/78">
                        {activeIdea.body}
                      </p>
                    </motion.article>
                  ) : isIntro ? (
                    <motion.article
                      key="intro"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    >
                      <p className="font-display text-[1.4rem] leading-[1.12] text-ivory">
                        {fourDsIntro.introTitle}
                      </p>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.55] text-ivory/78">
                        {fourDsIntro.introBody}
                      </p>
                    </motion.article>
                  ) : (
                    <motion.article
                      key="resolved"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    >
                      <p className="font-display text-[1.4rem] leading-[1.12] text-ivory">
                        {fourDsIntro.resolutionTitle}
                      </p>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.55] text-ivory/78">
                        {fourDsIntro.resolutionBody}
                      </p>
                    </motion.article>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* REDUCED-MOTION MOBILE FALLBACK (< 1024px) */
        <div className="editorial-grid w-full">
          <p className="eyebrow text-gold">{fourDsIntro.eyebrow}</p>
          <h2 className="mt-3 text-ivory">
            {fourDsIntro.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <div className="mt-6 flex flex-col items-center">
            <div
              data-emblem-container=""
              className="relative aspect-square w-[204px] sm:w-[236px]"
            >
              <DiamondEmblemVector
                progress={effectiveProgress}
                phase={phase}
                reducedMotion
                onSelectD={(idx) => setMobileSelected(idx)}
              />
            </div>

            <div
              role="tablist"
              aria-label="The Four Ds of Diamond"
              className="mt-4 grid w-full max-w-md grid-cols-4 gap-1.5"
            >
              {fourDIdeas.map((idea, idx) => {
                const isCurrent = mobileSelected === idx;
                return (
                  <button
                    key={idea.name}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => setMobileSelected(idx as 0 | 1 | 2 | 3)}
                    className={`min-h-[44px] cursor-pointer border px-1.5 py-2 text-center font-sans text-[10.5px] font-medium uppercase tracking-[0.06em] transition-colors ${
                      isCurrent
                        ? "border-gold bg-gold text-ink"
                        : "border-ivory/18 text-ivory/72 hover:border-gold/60"
                    }`}
                  >
                    {idea.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 min-h-[150px] border-t border-ivory/15 pt-5">
            {activeIdea ? (
              <article data-mobile-d-card={mobileSelected}>
                <p className="t-num tracking-[0.14em] text-gold">
                  {activeIdea.index} / 04 · {activeIdea.name}
                </p>
                <h3 className="mt-2 font-display text-[1.6rem] font-normal leading-[1.12] text-ivory">
                  {activeIdea.sub}
                </h3>
                <p className="t-body mt-2.5 text-ivory/78">{activeIdea.body}</p>
              </article>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
