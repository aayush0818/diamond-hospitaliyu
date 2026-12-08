import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  getAdjacentThemeIds,
  thematicMenuItems,
  thematicSectionCopy,
  type EditorialThemePlate,
  type ThematicMenu,
} from "@/lib/menu-data";
import { menuEventMedia, menuFoodMedia } from "@/lib/menu-media";

function ArchitecturalMotif({ motif, accent }: { motif: EditorialThemePlate["motif"]; accent: string }) {
  const strokeProps = {
    stroke: accent,
    strokeWidth: 0.75,
    fill: "none",
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 300"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-22"
      preserveAspectRatio="none"
    >
      {/* Perimeter architectural frame */}
      <rect x="18" y="18" width="364" height="264" {...strokeProps} />
      {motif === "sanctum" && (
        <>
          <path d="M 110 282 L 110 155 Q 200 62 290 155 L 290 282" {...strokeProps} />
          <path d="M 145 282 L 145 170 Q 200 108 255 170 L 255 282" {...strokeProps} />
          <line x1="200" y1="18" x2="200" y2="96" {...strokeProps} />
        </>
      )}
      {motif === "crossroads" && (
        <>
          <line x1="18" y1="150" x2="382" y2="150" {...strokeProps} />
          <line x1="200" y1="18" x2="200" y2="282" {...strokeProps} />
          <rect x="135" y="92" width="130" height="116" {...strokeProps} />
        </>
      )}
      {motif === "bazaar" && (
        <>
          <path d="M 18 96 Q 109 148 200 96 Q 291 148 382 96" {...strokeProps} />
          <path d="M 18 118 Q 109 166 200 118 Q 291 166 382 118" {...strokeProps} />
          <line x1="200" y1="18" x2="200" y2="96" {...strokeProps} />
        </>
      )}
      {motif === "courtyard" && (
        <>
          <rect x="44" y="42" width="312" height="216" {...strokeProps} />
          <rect x="86" y="74" width="228" height="152" {...strokeProps} />
          <line x1="18" y1="18" x2="86" y2="74" {...strokeProps} />
          <line x1="382" y1="18" x2="314" y2="74" {...strokeProps} />
        </>
      )}
      {motif === "lantern" && (
        <>
          <line x1="74" y1="18" x2="74" y2="282" {...strokeProps} />
          <line x1="326" y1="18" x2="326" y2="282" {...strokeProps} />
          <circle cx="200" cy="148" r="72" {...strokeProps} />
          <line x1="128" y1="148" x2="272" y2="148" {...strokeProps} />
        </>
      )}
      {motif === "blossom" && (
        <>
          <circle cx="268" cy="128" r="88" {...strokeProps} />
          <circle cx="268" cy="128" r="46" {...strokeProps} />
          <line x1="18" y1="224" x2="382" y2="224" {...strokeProps} />
        </>
      )}
    </svg>
  );
}

/**
 * Deliberate museum-editorial typographic presentation used when Diamond has not
 * supplied an authentic event-environment photograph for a theme (PART 03 §05).
 */
function ThematicTypographicPlate({ theme }: { theme: ThematicMenu }) {
  const plate = theme.editorialPlate!;
  return (
    <div
      className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-7 transition-transform duration-700 ease-out group-hover:scale-[1.015] md:p-8"
      style={{ backgroundColor: plate.surface, color: plate.ink }}
    >
      <ArchitecturalMotif motif={plate.motif} accent={plate.accent} />

      <div className="relative z-10 flex items-center justify-between">
        <span
          className="eyebrow"
          style={{ color: plate.accent }}
        >
          THEME {theme.number}
        </span>
        <span
          className="text-[11px] uppercase tracking-[0.16em]"
          style={{ color: `${plate.ink}80` }}
        >
          Bespoke setting
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          className="font-display text-[clamp(1.75rem,1.4rem+0.9vw,2.35rem)] italic leading-[1.08] tracking-[-0.02em]"
          style={{ color: plate.ink }}
        >
          {theme.title}
        </p>
        <p
          className="mt-3 max-w-[30ch] text-[13px] leading-[1.6]"
          style={{ color: `${plate.ink}B8` }}
        >
          {theme.atmosphere}
        </p>
      </div>

      <div
        className="relative z-10 border-t pt-3"
        style={{ borderColor: `${plate.accent}3D` }}
      >
        <p
          className="text-[10.5px] uppercase tracking-[0.15em]"
          style={{ color: `${plate.ink}99` }}
        >
          {plate.settingTag}
        </p>
      </div>
    </div>
  );
}

function ThemeDetailDrawer({
  theme,
  onClose,
  onSelectTheme,
}: {
  theme: ThematicMenu;
  onClose: () => void;
  onSelectTheme: (id: string) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const adjacent = getAdjacentThemeIds(theme.id);
  const eventAsset = theme.eventImageKey ? menuEventMedia[theme.eventImageKey] : null;
  const culinaryNoteAsset = theme.culinaryNoteImageKey
    ? menuFoodMedia[theme.culinaryNoteImageKey]
    : null;

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && adjacent) onSelectTheme(adjacent.nextId);
      if (e.key === "ArrowLeft" && adjacent) onSelectTheme(adjacent.prevId);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [adjacent, onClose, onSelectTheme]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#141713]/72 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-[600px] flex-col overflow-y-auto bg-[#F4F0E8] text-[#252A23] shadow-2xl">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#252A23]/12 bg-[#F4F0E8]/96 px-6 py-4 backdrop-blur-sm md:px-10">
          <span className="eyebrow text-[#9A7638]">
            THEMATIC EXPERIENCE {theme.number} / {String(thematicMenuItems.length).padStart(2, "0")}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close theme details"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#252A23]/20 text-[#252A23] transition-colors hover:border-[#252A23] hover:bg-[#252A23] hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7638]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Cover: genuine event photograph when supplied, or deliberate editorial plate */}
        <div className="w-full overflow-hidden bg-[#1D201B]">
          {eventAsset ? (
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={eventAsset.src}
                alt={eventAsset.alt}
                className={`h-full w-full object-cover ${eventAsset.objectPosition ?? "object-center"}`}
              />
            </div>
          ) : (
            <ThematicTypographicPlate theme={theme} />
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col px-6 py-8 md:px-10 md:py-10">
          <p className="eyebrow text-[#9A7638]">{theme.descriptor}</p>
          <h3 id="theme-drawer-title" className="menu-theme-title mt-3 text-[#252A23]">
            {theme.title}
          </h3>
          <p className="t-body mt-4 text-[#4E534A]">{theme.description}</p>

          <div className="mt-8 border-t border-[#252A23]/12 pt-6">
            <p className="eyebrow text-[#6B7065]">ATMOSPHERE &amp; SETTING</p>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#252A23]/88">
              {theme.atmosphere}
            </p>
          </div>

          <div className="mt-6 border-t border-[#252A23]/12 pt-6">
            <p className="eyebrow text-[#6B7065]">AT THE TABLE</p>
            <ul className="mt-3 space-y-2.5">
              {(theme.tableNotes ?? []).map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#252A23]/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-px w-3 shrink-0 bg-[#9A7638]"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#252A23]/12 pt-6">
            <p className="eyebrow text-[#6B7065]">WELL SUITED TO</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#252A23]/82">
              {theme.idealFor}
            </p>
          </div>

          {/* Optional secondary dish context (never used as primary cover, per PART 03 §05) */}
          {culinaryNoteAsset ? (
            <div className="mt-7 border-t border-[#252A23]/12 pt-6">
              <p className="eyebrow text-[#6B7065]">CULINARY NOTE FROM THIS MENU</p>
              <div className="mt-3 grid grid-cols-12 items-center gap-4">
                <div className="col-span-5 aspect-[4/3] overflow-hidden bg-[#E5DEC9]">
                  <img
                    src={culinaryNoteAsset.src}
                    alt={culinaryNoteAsset.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${culinaryNoteAsset.objectPosition ?? "object-center"}`}
                  />
                </div>
                <p className="col-span-7 text-[13px] leading-[1.55] text-[#5B6056]">
                  {culinaryNoteAsset.alt}
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 border-t border-[#252A23]/12 pt-6">
            <Link
              to="/contact"
              search={{ event: undefined, occasion: theme.title }}
              className="t-button inline-flex min-h-[46px] items-center gap-3 border border-[#252A23] bg-[#252A23] px-6 py-3 uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors hover:border-[#9A7638] hover:bg-[#9A7638] hover:text-[#161915]"
            >
              <span>Inquire about {theme.title}</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Footer navigation */}
        {adjacent ? (
          <div className="mt-auto flex items-center justify-between border-t border-[#252A23]/12 bg-[#ECE6DA] px-6 py-4 md:px-10">
            <button
              type="button"
              onClick={() => onSelectTheme(adjacent.prevId)}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#252A23] transition-colors hover:text-[#9A7638]"
            >
              <ArrowLeft className="size-3.5" />
              <span>Previous theme</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTheme(adjacent.nextId)}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#252A23] transition-colors hover:text-[#9A7638]"
            >
              <span>Next theme</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ThematicMenusSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedTheme = selectedId
    ? thematicMenuItems.find((item) => item.id === selectedId) ?? null
    : null;

  return (
    <section
      id="thematic-experiences"
      data-header-theme="light"
      className="bg-[#F4F0E8] py-24 text-[#252A23] md:py-32"
    >
      <div className="editorial-grid">
        {/* Section header */}
        <div className="grid items-end gap-8 border-b border-[#252A23]/14 pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#9A7638]">{thematicSectionCopy.eyebrow}</p>
            <h2 className="menu-section-title mt-4 text-[#252A23]">
              A menu can <em>change the room.</em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="t-body text-[#4E534A]">{thematicSectionCopy.supporting}</p>
          </div>
        </div>

        {/* Symmetric 3-column editorial gallery across all 11 themes + closing bespoke commission cell */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {(thematicMenuItems ?? []).map((theme) => {
            const eventAsset = theme.eventImageKey
              ? menuEventMedia[theme.eventImageKey]
              : null;

            return (
              <article
                key={theme.id}
                data-theme-id={theme.id}
                data-cover-type={eventAsset ? "event-photo" : "editorial-plate"}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(theme.id)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A7638]"
                >
                  {/* Visual frame: genuine event-environment photograph OR deliberate architectural plate */}
                  <div className="w-full overflow-hidden border border-[#252A23]/10 bg-[#222620]">
                    {eventAsset ? (
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={eventAsset.src}
                          alt={eventAsset.alt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${eventAsset.objectPosition ?? "object-center"}`}
                        />
                      </div>
                    ) : (
                      <ThematicTypographicPlate theme={theme} />
                    )}
                  </div>

                  {/* Clean editorial typography underneath — zero text floating over photographs */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center gap-3">
                      <span className="eyebrow text-[#9A7638]">{theme.number}</span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-[#252A23]/14 transition-colors duration-300 group-hover:bg-[#9A7638]/55"
                      />
                    </div>

                    <h3 className="menu-theme-title mt-3.5 text-[#252A23] transition-colors duration-300 group-hover:text-[#7E5E27]">
                      {theme.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4E534A]">
                      {theme.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#252A23]/70 transition-colors duration-200 group-hover:text-[#9A7638]">
                      <span>{thematicSectionCopy.exploreLabel}</span>
                      <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}

          {/* 12th cell balances the 3×4 desktop gallery cleanly with an honest bespoke commission note */}
          <div className="flex flex-col justify-between border border-[#252A23]/14 bg-[#EDE7DC] p-8 md:col-span-2 lg:col-span-1">
            <div>
              <p className="eyebrow text-[#9A7638]">BESPOKE EXPERIENCES</p>
              <h3 className="menu-theme-title mt-4 text-[#252A23]">
                Shaped around <em>your room.</em>
              </h3>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#4E534A]">
                Each thematic world is adapted to the architecture of the venue, the cadence of
                service and the traditions of the gathering — from intimate courtyard dinners to
                multi-day destination celebrations.
              </p>
            </div>

            <div className="mt-8 border-t border-[#252A23]/14 pt-6">
              <Link
                to="/contact"
                search={{ event: undefined, occasion: undefined }}
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#252A23] transition-colors hover:text-[#9A7638]"
              >
                <span>Discuss a thematic setting</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {selectedTheme ? (
        <ThemeDetailDrawer
          theme={selectedTheme}
          onClose={() => setSelectedId(null)}
          onSelectTheme={setSelectedId}
        />
      ) : null}
    </section>
  );
}
