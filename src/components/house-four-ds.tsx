import { useEffect, useId, useMemo, useRef, useState } from "react";
import markSvg from "@/assets/diamond-mark.svg?raw";
import { usePinned, useScrollProgress } from "@/components/internal";
import {
  centralDPaths,
  centralDTransform,
  fourDIdeas,
  fourDsIntro,
  fourDStage,
} from "@/lib/house-story";

/**
 * Extracts exact <path d="..."> strings from the approved official Diamond emblem SVG.
 * Paths 0..12 and 15..31 remain strictly stationary; ONLY the four central D shapes
 * (path 13 = top D, path 14 clipped along its diagonal seams = right/bottom/left Ds)
 * are separated into individually controllable vector groups.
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
  stage,
  reducedMotion,
  onSelectD,
}: {
  stage: 0 | 1 | 2 | 3 | 4;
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

  const isResolved = stage === 4;
  const activeOrigin = stage < 4 ? D_ORIGINS[stage] : [447.7, 534.8];

  const dDataAttrs: Record<string, string> = {};
  [0, 1, 2, 3].forEach((idx) => {
    const t = centralDTransform(idx, stage);
    dDataAttrs[`data-d-${idx}-scale`] = t.scale.toFixed(2);
    dDataAttrs[`data-d-${idx}-active`] = String(idx === stage);
  });

  return (
    <svg
      viewBox="35 50 930 940"
      role="img"
      aria-label="The Diamond Hospitality emblem highlighting Dish, Detail, Diversity and Devotion at its centre"
      data-emblem-svg=""
      data-stage={stage}
      data-resolved={isResolved}
      {...dDataAttrs}
      className="h-full w-full overflow-visible select-none"
    >
      <defs>
        {/* Resting brushed antique-warm gold for the emblem */}
        <linearGradient id={`${uid}-gold-base`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#DFBA72" />
          <stop offset="48%" stopColor="#C1984C" />
          <stop offset="100%" stopColor="#9E7832" />
        </linearGradient>

        {/* High-contrast luminous champagne gold for the active emerging D */}
        <linearGradient id={`${uid}-gold-active`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFF4D0" />
          <stop offset="46%" stopColor="#E6BD6A" />
          <stop offset="100%" stopColor="#C1984C" />
        </linearGradient>

        {/* Restrained ambient spotlight behind the active central D */}
        <radialGradient id={`${uid}-active-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C1984C" stopOpacity="0.32" />
          <stop offset="58%" stopColor="#C1984C" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#C1984C" stopOpacity="0" />
        </radialGradient>

        {/* Subtle dimensional drop-shadow for the elevated emerging D */}
        <filter id={`${uid}-lift-shadow`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#070907" floodOpacity="0.88" />
        </filter>

        {/* Exact seam wedges isolating Right, Bottom, and Left Ds from path 14 */}
        {[1, 2, 3].map((idx) => (
          <clipPath key={idx} id={`${uid}-wedge-${idx}`} clipPathUnits="userSpaceOnUse">
            <polygon points={JOINED_D_WEDGES[idx]} />
          </clipPath>
        ))}
      </defs>

      {/* Restrained ambient highlight strictly behind the currently emerging D */}
      <circle
        cx={activeOrigin?.[0] ?? 447.7}
        cy={activeOrigin?.[1] ?? 534.8}
        r={isResolved ? 210 : 155}
        fill={`url(#${uid}-active-aura)`}
        style={{
          transition: reducedMotion
            ? "none"
            : "cx 520ms cubic-bezier(0.22, 1, 0.36, 1), cy 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease",
          opacity: isResolved ? 0.65 : 1,
        }}
      />

      {/* Stationary outer wreath, ornate flourishes, and central diamond star (never animated) */}
      <g
        data-emblem-stationary=""
        transform="translate(0, 976) scale(0.1, -0.1)"
        fill={`url(#${uid}-gold-base)`}
        style={{
          opacity: isResolved ? 0.96 : 0.56,
          transition: reducedMotion ? "none" : "opacity 480ms ease",
        }}
      >
        {stationaryPaths.map(({ d, i }) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Faint resting silhouettes of the 4 central Ds so the emerging D's socket remains visible;
          at stage 4 (resolved), renders the complete unclipped central paths at full luminous opacity. */}
      <g
        aria-hidden="true"
        transform="translate(0, 976) scale(0.1, -0.1)"
        fill={isResolved ? `url(#${uid}-gold-active)` : "#C1984C"}
        style={{
          opacity: isResolved ? 1 : 0.22,
          transition: reducedMotion ? "none" : "opacity 450ms ease",
        }}
      >
        <path d={topDPath} />
        <path d={joinedDPath} />
      </g>

      {/* Inactive central Ds (rendered underneath the active emerging D) */}
      {!isResolved
        ? [0, 1, 2, 3].map((idx) => {
            if (idx === stage) return null;
            return (
              <CentralDLayer
                key={`rest-${idx}`}
                index={idx as 0 | 1 | 2 | 3}
                stage={stage}
                uid={uid}
                topDPath={topDPath}
                joinedDPath={joinedDPath}
                reducedMotion={reducedMotion}
                onSelectD={onSelectD}
              />
            );
          })
        : null}

      {/* Active emerging D rendered last so it cleanly elevates over surrounding artwork */}
      {!isResolved ? (
        <CentralDLayer
          key={`active-${stage}`}
          index={stage}
          stage={stage}
          uid={uid}
          topDPath={topDPath}
          joinedDPath={joinedDPath}
          reducedMotion={reducedMotion}
          onSelectD={onSelectD}
        />
      ) : null}
    </svg>
  );
}

function CentralDLayer({
  index,
  stage,
  uid,
  topDPath,
  joinedDPath,
  reducedMotion,
  onSelectD,
}: {
  index: 0 | 1 | 2 | 3;
  stage: 0 | 1 | 2 | 3 | 4;
  uid: string;
  topDPath: string;
  joinedDPath: string;
  reducedMotion: boolean;
  onSelectD?: (index: 0 | 1 | 2 | 3) => void;
}) {
  const [originX, originY] = D_ORIGINS[index] ?? [447.7, 534.8];
  const { scale, tx, ty, highlighted, resolved } = centralDTransform(index, stage);
  const effectiveScale = reducedMotion && highlighted && !resolved ? 1.18 : scale;
  const effectiveTx = reducedMotion ? 0 : tx;
  const effectiveTy = reducedMotion ? 0 : ty;

  const isEmerging = highlighted && !resolved;
  const fill = highlighted ? `url(#${uid}-gold-active)` : `url(#${uid}-gold-base)`;
  const stroke = isEmerging ? "#FFF4D0" : resolved ? "#EED08E" : "none";
  const strokeWidth = isEmerging ? 18 : resolved ? 9 : 0;

  return (
    <g
      data-four-d-piece={index}
      data-four-d-active={isEmerging}
      onClick={onSelectD ? () => onSelectD(index) : undefined}
      style={{
        cursor: onSelectD ? "pointer" : "default",
        transformOrigin: `${originX}px ${originY}px`,
        transform: `translate(${effectiveTx}px, ${effectiveTy}px) scale(${effectiveScale})`,
        opacity: isEmerging || resolved ? 1 : 0.64,
        filter: isEmerging ? `url(#${uid}-lift-shadow)` : "none",
        transition: reducedMotion
          ? "none"
          : "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
      }}
    >
      <g clipPath={index > 0 ? `url(#${uid}-wedge-${index})` : undefined}>
        <g transform="translate(0, 976) scale(0.1, -0.1)">
          <path
            d={index === 0 ? topDPath : joinedDPath}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
}

export function HouseFourDs() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const desktopScrollDriven = usePinned(1024);
  const scrollProgress = useScrollProgress(wrapperRef, desktopScrollDriven);
  const [manualStage, setManualStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const stage: 0 | 1 | 2 | 3 | 4 = desktopScrollDriven ? fourDStage(scrollProgress) : manualStage;

  // Clicking a step on desktop scrolls naturally to that stage's scroll band; on mobile/reduced it updates state directly.
  const selectStage = (target: 0 | 1 | 2 | 3 | 4) => {
    if (!desktopScrollDriven) {
      setManualStage(target);
      return;
    }
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const travel = Math.max(0, rect.height - window.innerHeight);
    const stageMidpoints = [0.08, 0.32, 0.54, 0.75, 0.94];
    const targetY = docTop + travel * (stageMidpoints[target] ?? 0);
    window.scrollTo({ top: targetY, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const isResolved = stage === 4;
  const activeIdea = stage < 4 ? fourDIdeas[stage] : null;

  return (
    <section
      ref={wrapperRef}
      data-header-theme="dark"
      data-four-ds=""
      data-active-d={stage < 4 ? stage : 4}
      data-stage={stage}
      className={`relative bg-[#161915] text-[#FAF8F3] ${
        desktopScrollDriven ? "house-four-ds-scroll" : "pt-28 pb-20 md:py-28"
      }`}
    >
      <div
        className={
          desktopScrollDriven ? "house-four-ds-stage sticky top-0 flex items-center" : "w-full"
        }
      >
        <div className="editorial-grid w-full">
          {/* Desktop 12-column composition (3 / 5 / 4) & stacked mobile/tablet */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* LEFT: 3 Columns — Title, Supporting Label, Step Navigation */}
            <div className="lg:col-span-3">
              <p className="eyebrow text-[#C1984C]">{fourDsIntro.eyebrow}</p>
              <h2 className="mt-5 text-[#FAF8F3]">
                {fourDsIntro.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              {/* Desktop clickable step index synced to scroll */}
              <div
                role="tablist"
                aria-label="The Four Ds of Diamond"
                className="mt-8 hidden flex-col gap-2 border-t border-[#FAF8F3]/12 pt-6 lg:flex"
              >
                {fourDIdeas.map((idea, idx) => {
                  const isCurrent = stage === idx;
                  return (
                    <button
                      key={idea.name}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => selectStage(idx as 0 | 1 | 2 | 3)}
                      className={`group flex items-center justify-between py-1.5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                        isCurrent ? "text-[#C1984C]" : "text-[#FAF8F3]/50 hover:text-[#FAF8F3]/85"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="t-num">{idea.index}</span>
                        <span className="font-sans text-[13px] font-medium tracking-[0.06em] uppercase">
                          {idea.name}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-px transition-all duration-300 ${
                          isCurrent ? "w-8 bg-[#C1984C]" : "w-3 bg-[#FAF8F3]/20 group-hover:w-5"
                        }`}
                      />
                    </button>
                  );
                })}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isResolved}
                  onClick={() => selectStage(4)}
                  className={`mt-1 flex items-center justify-between border-t border-[#FAF8F3]/10 pt-3 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                    isResolved ? "text-[#C1984C]" : "text-[#FAF8F3]/45 hover:text-[#FAF8F3]/80"
                  }`}
                >
                  <span className="font-sans text-[12px] font-medium tracking-[0.08em] uppercase">
                    One Diamond
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-300 ${
                      isResolved ? "w-8 bg-[#C1984C]" : "w-3 bg-[#FAF8F3]/20"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* CENTRE: 5 Columns — Large Official Diamond Emblem (~490-520px at 1440px) */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div
                data-emblem-container=""
                className="relative aspect-square w-full max-w-[300px] sm:max-w-[360px] md:max-w-[400px] lg:h-[min(64svh,520px)] lg:w-[min(64svh,520px)] lg:max-w-full"
              >
                <DiamondEmblemVector
                  stage={stage}
                  reducedMotion={reducedMotion}
                  onSelectD={(idx) => selectStage(idx)}
                />
              </div>

              {/* Mobile & Tablet Accessible Direct Controls */}
              <div
                role="tablist"
                aria-label="Select one of the Four Ds"
                className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:hidden"
              >
                {fourDIdeas.map((idea, idx) => {
                  const isCurrent = stage === idx;
                  return (
                    <button
                      key={idea.name}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => selectStage(idx as 0 | 1 | 2 | 3)}
                      className={`min-h-[44px] border px-3.5 py-2 font-sans text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                        isCurrent
                          ? "border-[#C1984C] bg-[#C1984C] text-[#161915]"
                          : "border-[#FAF8F3]/20 text-[#FAF8F3]/75 hover:border-[#C1984C]/60 hover:text-[#FAF8F3]"
                      }`}
                    >
                      {idea.index} · {idea.name}
                    </button>
                  );
                })}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isResolved}
                  onClick={() => selectStage(4)}
                  className={`min-h-[44px] border px-3.5 py-2 font-sans text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] ${
                    isResolved
                      ? "border-[#C1984C] bg-[#C1984C] text-[#161915]"
                      : "border-[#FAF8F3]/20 text-[#FAF8F3]/65 hover:border-[#C1984C]/60 hover:text-[#FAF8F3]"
                  }`}
                >
                  One Diamond
                </button>
              </div>
            </div>

            {/* RIGHT: 4 Columns — Active D Heading, Descriptor, Copy & 4-Step Progress */}
            <div className="lg:col-span-4">
              <div
                aria-live="polite"
                className="min-h-[250px] border-t border-[#FAF8F3]/15 pt-7 lg:min-h-[320px] lg:border-t-0 lg:border-l lg:border-[#FAF8F3]/12 lg:pl-8 lg:pt-0"
              >
                {activeIdea ? (
                  <article key={activeIdea.name} className="house-d-panel-enter">
                    <p className="t-num tracking-[0.14em] text-[#C1984C]">
                      {activeIdea.index} / 04
                    </p>
                    <h3 className="house-d-heading mt-4 font-display font-normal text-[#FAF8F3]">
                      {activeIdea.name}
                    </h3>
                    <p className="t-lead mt-4 text-[#C1984C]">{activeIdea.sub}</p>
                    <p className="t-body mt-5 text-[#FAF8F3]/80">{activeIdea.body}</p>
                  </article>
                ) : (
                  <article key="resolution" className="house-d-panel-enter">
                    <p className="t-num tracking-[0.14em] text-[#C1984C]">04 / 04 · COMPLETE</p>
                    <h3 className="house-d-heading mt-4 font-display font-normal text-[#FAF8F3]">
                      {fourDsIntro.resolutionTitle}
                    </h3>
                    <p className="t-body mt-5 text-[#FAF8F3]/80">{fourDsIntro.resolutionBody}</p>
                  </article>
                )}

                {/* Four-step visual progress bar */}
                <div className="mt-8 pt-6 border-t border-[#FAF8F3]/12">
                  <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                    {fourDIdeas.map((idea, idx) => {
                      const filled = isResolved || idx <= stage;
                      const current = !isResolved && idx === stage;
                      return (
                        <div key={idea.name} className="space-y-2">
                          <div className="h-[2px] w-full bg-[#FAF8F3]/15 overflow-hidden">
                            <div
                              className="h-full bg-[#C1984C] transition-transform duration-500 origin-left"
                              style={{ transform: filled ? "scaleX(1)" : "scaleX(0)" }}
                            />
                          </div>
                          <span
                            className={`block font-sans text-[11px] tracking-[0.06em] uppercase transition-colors duration-300 ${
                              current || isResolved ? "text-[#C1984C]" : "text-[#FAF8F3]/40"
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
