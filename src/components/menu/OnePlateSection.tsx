import { Heading, usePinnedScene } from "@/components/internal";
import {
  getPlatingStageState,
  getProgressForStage,
  onePlateCopy,
  platingStages,
} from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";

export function OnePlateSection() {
  const { ref, pinned, progress } = usePinnedScene();
  const stageState = getPlatingStageState(progress);
  const activeStage = platingStages[stageState.activeIndex] ?? platingStages[0]!;

  const jumpToStage = (stageIndex: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const travel = Math.max(0, rect.height - window.innerHeight);
    const targetProgress = getProgressForStage(stageIndex);
    window.scrollTo({
      top: sectionTop + targetProgress * travel,
      behavior: "smooth",
    });
  };

  /* Mobile / Tablet / Reduced-Motion: unpinned five vertically stacked compact stages */
  if (!pinned) {
    return (
      <section
        id="behind-every-plate"
        data-header-theme="light"
        className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="max-w-2xl border-b border-[#252A23]/14 pb-10">
            <p className="eyebrow text-[#7A382B]">{onePlateCopy.eyebrow}</p>
            <Heading
              className="mt-4 text-[#252A23]"
              lines={[<>One plate. <em>Many hands.</em></>]}
              mobile={["One plate.", <><em>Many hands.</em></>]}
            />
            <div className="mt-5 space-y-3 text-[#4A5046]">
              {onePlateCopy.paragraphs.map((paragraph) => (
                <p key={paragraph} className="t-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <ol className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {platingStages.map((stage) => {
              const media = menuMedia[stage.imageKey];
              return (
                <li key={stage.number} className="flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading={stage.index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                    />
                  </div>
                  <div className="mt-4 border-t border-[#252A23]/14 pt-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="t-num text-[#9E7832]">{stage.number}</span>
                      <h3 className="t-h3 text-[#252A23]">{stage.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5046]">{stage.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-12 border-t border-[#252A23]/14 pt-8 font-display text-2xl leading-snug text-[#252A23] md:text-3xl">
            {onePlateCopy.closingLine}
          </p>
        </div>
      </section>
    );
  }

  /* Desktop (>= 1024px, motion allowed): 4-col narrative + 8-col pinned photographic stage */
  return (
    <section
      id="behind-every-plate"
      ref={ref}
      data-header-theme="light"
      data-testid="one-plate-section"
      data-active-stage={activeStage.number}
      className="relative bg-[#F4F0E8] text-[#252A23]"
      style={{ height: "275svh" }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pb-8 pt-24">
        <div className="editorial-grid grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 4 columns — narrative + vertical progress indicator */}
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#7A382B]">{onePlateCopy.eyebrow}</p>
            <h2 className="display-lg mt-3 text-[#252A23]">
              One plate. <em>Many hands.</em>
            </h2>

            <div className="mt-4 space-y-2 text-[#4A5046]">
              {onePlateCopy.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Vertical progress indicator beside the 5 short chapters */}
            <div className="relative mt-6 border-t border-[#252A23]/14 pt-4">
              <ol className="space-y-2">
                {platingStages.map((stage) => {
                  const isActive = stage.index === stageState.activeIndex;
                  const isCompleted = stage.index < stageState.activeIndex;
                  return (
                    <li key={stage.number} className="relative pl-6">
                      {/* Vertical track segment */}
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
                        className="group block w-full cursor-pointer py-1 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
                        style={{
                          opacity: isActive ? 1 : isCompleted ? 0.72 : 0.42,
                        }}
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`t-num shrink-0 transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-[#9E7832]"
                                : "text-[#4A5046] group-hover:text-[#9E7832]"
                            }`}
                          >
                            {stage.number}
                          </span>
                          <span
                            className={`text-sm tracking-[-0.01em] transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-[#252A23]"
                                : "font-medium text-[#252A23]/80 group-hover:text-[#252A23]"
                            }`}
                          >
                            {stage.title}
                          </span>
                        </div>
                        {isActive ? (
                          <p
                            key={stage.number}
                            className="menu-text-enter mt-1 pl-7 text-xs leading-relaxed text-[#4A5046]"
                          >
                            {stage.summary}
                          </p>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* RIGHT: 8 columns — large pinned photographic visual stage (~660px) */}
          <div className="lg:col-span-8">
            <div className="relative h-[min(640px,68vh)] w-full overflow-hidden bg-[#161915]">
              {platingStages.map((stage, idx) => {
                const media = menuMedia[stage.imageKey];
                const opacity = stageState.layerOpacities[idx] ?? 0;
                const maskProgress = stageState.layerMasks[idx] ?? 0;
                const topInset = idx === 0 ? 0 : Math.round((1 - maskProgress) * 14);
                return (
                  <img
                    key={stage.number}
                    src={media.src}
                    alt={media.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    aria-hidden={idx !== stageState.activeIndex}
                    className={`absolute inset-0 h-full w-full object-cover will-change-[opacity,clip-path] ${media.objectPosition ?? "object-center"}`}
                    style={{
                      opacity,
                      clipPath: idx === 0 ? "none" : `inset(${topInset}% 0% 0% 0%)`,
                    }}
                  />
                );
              })}

              {/* Subtle bottom gradient + restrained chapter caption bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161915]/85 via-[#161915]/30 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-6 bottom-5 flex items-baseline justify-between gap-4 text-[#FAF8F3]">
                <div className="flex items-baseline gap-3">
                  <span className="t-num text-[#C1984C]">{activeStage.number} / 05</span>
                  <span className="text-sm font-medium tracking-[0.01em]">{activeStage.title}</span>
                </div>
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  {platingStages.map((stage) => (
                    <span
                      key={stage.number}
                      className={`block h-[2px] w-7 transition-colors duration-300 ${
                        stage.index <= stageState.activeIndex ? "bg-[#C1984C]" : "bg-[#F4F0E8]/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Closing line anchored directly below the visual stage */}
            <div className="mt-4 border-t border-[#252A23]/14 pt-3.5">
              <p
                className="font-display text-xl leading-snug text-[#252A23] transition-[opacity,transform] duration-300 xl:text-2xl"
                style={{
                  opacity: 0.62 + stageState.closingOpacity * 0.38,
                  transform: `translateY(${(1 - stageState.closingOpacity) * 6}px)`,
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
