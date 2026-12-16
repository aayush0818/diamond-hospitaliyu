import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import markSvg from "@/assets/diamond-mark.svg?raw";
import { SegmentedChapterSelect } from "@/components/editorial-controls";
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
import { useClientReducedMotion } from "@/lib/use-hydrated";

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

const D_ORIGINS: readonly [number, number][] = [
  [447.2, 463.2],
  [520.0, 534.8],
  [447.7, 608.0],
  [374.0, 534.8],
];

const JOINED_D_WEDGES: Record<number, string> = {
  1: "472,472 576,472 576,589.5 504,589.5 472,566",
  2: "392,590 424,565 472,565 503,590 503,658 392,658",
  3: "322,472 424,472 424,566 392,589.5 322,589.5",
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

  const outerOpacity = 0.94 - 0.44 * maxWeight;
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
        <linearGradient id={`${uid}-gold-base`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#DFBA72" />
          <stop offset="48%" stopColor="#C1984C" />
          <stop offset="100%" stopColor="#9E7832" />
        </linearGradient>

        <linearGradient id={`${uid}-gold-active`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="45%" stopColor="#EAC16C" />
          <stop offset="100%" stopColor="#C1984C" />
        </linearGradient>

        <radialGradient id={`${uid}-active-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9AE5B" stopOpacity="0.34" />
          <stop offset="56%" stopColor="#C1984C" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#C1984C" stopOpacity="0" />
        </radialGradient>

        <filter id={`${uid}-lift-shadow`} x="-45%" y="-45%" width="190%" height="190%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#070907" floodOpacity="0.88" />
        </filter>

        {[1, 2, 3].map((idx) => (
          <clipPath key={idx} id={`${uid}-wedge-${idx}`} clipPathUnits="userSpaceOnUse">
            <polygon points={JOINED_D_WEDGES[idx]} />
          </clipPath>
        ))}
      </defs>

      <circle
        cx={auraCenter[0]}
        cy={auraCenter[1]}
        r={148 + 46 * (1 - maxWeight)}
        fill={`url(#${uid}-active-aura)`}
        opacity={0.42 + 0.58 * maxWeight}
      />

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

      <g
        aria-hidden="true"
        transform="translate(0, 976) scale(0.1, -0.1)"
        fill="#C1984C"
        opacity={socketOpacity}
      >
        <path d={topDPath} />
        <path d={joinedDPath} />
      </g>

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
                <path d={dPath} fill={`url(#${uid}-gold-base)`} />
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

/**
 * Desktop (>= 1024px, motion allowed): Pinned interactive scroll stage highlighting each D in the emblem.
 * Mobile / Reduced motion: Crisp single-screen interactive 4-D selector (replaces 245svh scroll gate).
 */
export function HouseFourDs() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const desktopScrollDriven = usePinned(1024);
  const reducedMotion = useClientReducedMotion();
  const [mobileSelected, setMobileSelected] = useState<0 | 1 | 2 | 3>(0);

  const desktopProgress = useScrollProgress(wrapperRef, desktopScrollDriven);
  const effectiveProgress = desktopScrollDriven
    ? desktopProgress
    : FOUR_D_PHASE_MIDPOINTS[mobileSelected];

  const phase: FourDPhase = desktopScrollDriven ? fourDPhase(effectiveProgress) : mobileSelected;
  const activeIdea = typeof phase === "number" ? fourDIdeas[phase] : null;
  const isIntro = phase === "intro";
  const isResolved = phase === "resolved";

  const selectPhase = (target: FourDPhase) => {
    if (desktopScrollDriven && !reducedMotion) {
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

  if (!desktopScrollDriven) {
    const mobileIdea = fourDIdeas[mobileSelected] ?? fourDIdeas[0]!;
    const tabItems = fourDIdeas.map((idea, idx) => ({
      id: String(idx),
      prefix: idea.index,
      label: idea.name,
    }));

    return (
      <section
        data-header-theme="dark"
        data-four-ds=""
        data-phase={String(mobileSelected)}
        data-active-d={mobileSelected}
        className="border-t border-ivory/15 bg-ink py-12 text-ivory md:py-16"
      >
        <div className="editorial-grid w-full">
          <div className="flex items-baseline justify-between gap-4 border-b border-ivory/14 pb-4">
            <div>
              <p className="eyebrow text-gold">{fourDsIntro.eyebrow}</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.06] text-ivory">
                {fourDsIntro.headlineLines.join(" ")}
              </h2>
            </div>
            <span className="t-num shrink-0 text-xs text-gold">{mobileIdea.index} / 04</span>
          </div>

          <div className="my-5 flex flex-col items-center">
            <div
              data-emblem-container=""
              className="relative aspect-square w-[min(56vw,216px)] sm:w-[250px]"
            >
              <DiamondEmblemVector
                progress={FOUR_D_PHASE_MIDPOINTS[mobileSelected]}
                phase={mobileSelected}
                reducedMotion={reducedMotion}
                onSelectD={(idx) => setMobileSelected(idx)}
              />
            </div>
          </div>

          <SegmentedChapterSelect
            items={tabItems}
            activeId={String(mobileSelected)}
            onSelect={(id) => setMobileSelected(Number(id) as 0 | 1 | 2 | 3)}
            ariaLabel="The Four Ds of Diamond"
            layoutId="house-four-ds-mobile-tab"
            tone="dark"
          />

          <div aria-live="polite" className="mt-5 min-h-[156px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={mobileIdea.name}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: LUXURY_EASE }}
                data-mobile-d-card={mobileSelected}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.65rem] font-normal leading-tight text-ivory">
                    <span className="text-gold">{mobileIdea.name}</span> — {mobileIdea.sub}
                  </h3>
                </div>
                <p className="t-body mt-2.5 text-ivory/80">{mobileIdea.body}</p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-ivory/14 pt-4">
            <button
              type="button"
              onClick={() => setMobileSelected(((mobileSelected + 3) % 4) as 0 | 1 | 2 | 3)}
              aria-label="Previous D principle"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ivory/22 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="text-[10.5px] uppercase tracking-[0.16em] text-ivory/50">
              Tap emblem or tabs
            </span>

            <button
              type="button"
              onClick={() => setMobileSelected(((mobileSelected + 1) % 4) as 0 | 1 | 2 | 3)}
              aria-label="Next D principle"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ivory/22 px-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <span>Next</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* DESKTOP STICKY SCROLL-DRIVEN STAGE (>= 1024px) */
  return (
    <section
      ref={wrapperRef}
      data-header-theme="dark"
      data-four-ds=""
      data-phase={String(phase)}
      data-active-d={typeof phase === "number" ? phase : isResolved ? 4 : -1}
      className="house-four-ds-scroll relative border-t border-ivory/15 bg-ink text-ivory"
    >
      <div className="house-four-ds-stage sticky top-0 flex items-center">
        <div className="editorial-grid w-full">
          <div className="grid grid-cols-12 items-center gap-8">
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
                      className={`group flex min-h-[40px] cursor-pointer items-center justify-between py-1.5 text-left transition-colors duration-200 ${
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
                  className={`mt-1 flex min-h-[40px] cursor-pointer items-center justify-between border-t border-ivory/15 pt-2.5 text-left transition-colors duration-200 ${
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

            <div className="col-span-4">
              <div aria-live="polite" className="min-h-[290px] border-l border-ivory/15 pl-8">
                {activeIdea ? (
                  <article key={activeIdea.name} className="house-d-panel-enter">
                    <p className="t-num tracking-[0.14em] text-gold">{activeIdea.index} / 04</p>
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
    </section>
  );
}
