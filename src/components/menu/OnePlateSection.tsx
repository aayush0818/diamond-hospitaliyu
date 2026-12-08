import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { usePinnedScene } from "@/components/internal";
import { onePlateCopy } from "@/lib/menu-data";
import {
  getPlateTimelineState,
  getProgressForPlateStage,
  PLATE_STAGES,
} from "@/lib/plate-animation";

const OnePlateCanvas = lazy(() => import("@/components/menu/OnePlateCanvas"));

function PlateStageFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#161915]">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-28 w-28 rounded-full border border-[#C1984C]/35 bg-[#E5DEC9]/10" />
        <p className="eyebrow text-[#C1984C]/75">PREPARING THE PLATE</p>
      </div>
    </div>
  );
}

export function OnePlateSection() {
  const { ref, pinned, progress } = usePinnedScene();
  const [manualStageIndex, setManualStageIndex] = useState(5);

  const effectiveProgress = pinned ? progress : getProgressForPlateStage(manualStageIndex);
  const timelineState = getPlateTimelineState(effectiveProgress);
  const activeStage = PLATE_STAGES[timelineState.activeStageIndex] ?? PLATE_STAGES[0]!;

  const jumpToStage = (stageIndex: number) => {
    if (!pinned) {
      setManualStageIndex(stageIndex);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const travel = Math.max(0, rect.height - window.innerHeight);
    const targetProgress = getProgressForPlateStage(stageIndex);
    window.scrollTo({
      top: sectionTop + targetProgress * travel,
      behavior: "smooth",
    });
  };

  /* Mobile / Tablet / Reduced-Motion: clean unpinned stage with accessible direct stage controls */
  if (!pinned) {
    return (
      <section
        id="behind-every-plate"
        data-header-theme="light"
        data-testid="one-plate-section"
        data-active-stage={activeStage.number}
        className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="max-w-2xl border-b border-[#252A23]/14 pb-10">
            <p className="eyebrow text-[#9A7638]">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-4 text-[#252A23]">
              A dish does not arrive at the table <em>by itself.</em>
            </h2>
            <p className="t-body mt-5 text-[#4E534A]">{onePlateCopy.supporting}</p>
          </div>

          {/* Interactive 3D plating viewport */}
          <div className="mt-10 overflow-hidden border border-[#252A23]/14 bg-[#161915]">
            <div className="relative h-[320px] w-full sm:h-[380px] md:h-[440px]">
              <ClientOnly fallback={<PlateStageFallback />}>
                <Suspense fallback={<PlateStageFallback />}>
                  <OnePlateCanvas progress={effectiveProgress} />
                </Suspense>
              </ClientOnly>
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-baseline justify-between gap-4 bg-[#161915]/88 px-4 py-2.5 text-[#FAF8F3]">
                <span className="t-num text-[#C1984C]">{activeStage.number} / 06</span>
                <span className="text-xs uppercase tracking-[0.14em] text-[#FAF8F3]/85">
                  {activeStage.label}
                </span>
              </div>
            </div>
          </div>

          {/* Accessible stage controls */}
          <div
            role="tablist"
            aria-label="Stages of preparing a plate"
            className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {PLATE_STAGES.map((stage) => {
              const isCurrent = stage.index === timelineState.activeStageIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => jumpToStage(stage.index)}
                  className={`min-h-[44px] border px-3 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7638] ${
                    isCurrent
                      ? "border-[#252A23] bg-[#252A23] text-[#FAF8F3]"
                      : "border-[#252A23]/18 bg-transparent text-[#252A23]/75 hover:border-[#9A7638]"
                  }`}
                >
                  <span className="block text-[11px] font-medium tracking-[0.12em] text-[#C1984C]">
                    {stage.number}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.06em]">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 font-display text-2xl leading-snug text-[#252A23]">
            {activeStage.caption}
          </p>

          <p className="mt-10 border-t border-[#252A23]/14 pt-8 font-display text-2xl leading-snug text-[#252A23] md:text-3xl">
            {onePlateCopy.closingLine}
          </p>
        </div>
      </section>
    );
  }

  /* Desktop (>= 1024px, motion allowed): 4-col narrative + 8-col continuous pinned 3D plating stage */
  return (
    <section
      id="behind-every-plate"
      ref={ref}
      data-header-theme="light"
      data-testid="one-plate-section"
      data-active-stage={activeStage.number}
      className="relative bg-[#F4F0E8] text-[#252A23]"
      style={{ height: "340svh" }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pb-8 pt-24">
        <div className="editorial-grid grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 4 columns — editorial framing + 6-stage interactive progression */}
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#9A7638]">{onePlateCopy.eyebrow}</p>
            <h2 className="menu-plate-title mt-3 text-[#252A23]">
              A dish does not arrive at the table <em>by itself.</em>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4E534A]">{onePlateCopy.supporting}</p>

            {/* Vertical 6-stage progress rail */}
            <div className="relative mt-6 border-t border-[#252A23]/14 pt-4">
              <ol className="space-y-1.5">
                {PLATE_STAGES.map((stage) => {
                  const isActive = stage.index === timelineState.activeStageIndex;
                  const isCompleted = stage.index < timelineState.activeStageIndex;
                  return (
                    <li key={stage.number} className="relative pl-6">
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-[3px] top-1.5 w-[2px] transition-colors duration-300 ${
                          isActive
                            ? "bg-[#C1984C]"
                            : isCompleted
                              ? "bg-[#252A23]"
                              : "bg-[#252A23]/15"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => jumpToStage(stage.index)}
                        aria-current={isActive ? "step" : undefined}
                        className="group block w-full cursor-pointer py-1 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7638]"
                        style={{
                          opacity: isActive ? 1 : isCompleted ? 0.72 : 0.42,
                        }}
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`t-num shrink-0 transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-[#9A7638]"
                                : "text-[#4E534A] group-hover:text-[#9A7638]"
                            }`}
                          >
                            {stage.number}
                          </span>
                          <span
                            className={`text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-[#252A23]"
                                : "font-medium text-[#252A23]/80 group-hover:text-[#252A23]"
                            }`}
                          >
                            {stage.label}
                          </span>
                        </div>
                        {isActive ? (
                          <p
                            key={stage.number}
                            className="menu-text-enter mt-1 pl-7 text-xs leading-relaxed text-[#4E534A]"
                          >
                            {stage.caption}
                          </p>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* RIGHT: 8 columns — unobstructed 3D culinary plating stage */}
          <div className="lg:col-span-8">
            <div className="relative h-[min(600px,64vh)] w-full overflow-hidden border border-[#252A23]/12 bg-[#161915]">
              <ClientOnly fallback={<PlateStageFallback />}>
                <Suspense fallback={<PlateStageFallback />}>
                  <OnePlateCanvas progress={effectiveProgress} />
                </Suspense>
              </ClientOnly>

              {/* Subtle grounded bottom caption strip (solid rgba, zero backdrop-filter over WebGL) */}
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-baseline justify-between gap-4 bg-[#161915]/88 px-5 py-3 text-[#FAF8F3]">
                <div className="flex items-baseline gap-3">
                  <span className="t-num text-[#C1984C]">{activeStage.number} / 06</span>
                  <span className="text-sm font-medium tracking-[0.01em]">
                    {activeStage.caption}
                  </span>
                </div>
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  {PLATE_STAGES.map((stage) => (
                    <span
                      key={stage.number}
                      className={`block h-[2px] w-6 transition-colors duration-300 ${
                        stage.index <= timelineState.activeStageIndex
                          ? "bg-[#C1984C]"
                          : "bg-[#F4F0E8]/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Closing reflection directly beneath the stage */}
            <div className="mt-4 border-t border-[#252A23]/14 pt-3.5">
              <p
                className="font-display text-xl leading-snug text-[#252A23] transition-[opacity,transform] duration-300 xl:text-2xl"
                style={{
                  opacity: 0.62 + timelineState.closingOpacity * 0.38,
                  transform: `translateY(${(1 - timelineState.closingOpacity) * 6}px)`,
                }}
              >
                {onePlateCopy.closingLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
