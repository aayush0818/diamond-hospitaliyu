import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Minus, Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Heading } from "@/components/internal";
import {
  getAdjacentThemeIds,
  thematicMenuItems,
  thematicSectionCopy,
  type ThematicMenu,
} from "@/lib/menu-data";
import { menuMedia } from "@/lib/menu-media";

function ThemeDetailDrawer({
  theme,
  onClose,
  onSelect,
}: {
  theme: ThematicMenu;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const media = menuMedia[theme.imageKey];
  const adjacent = getAdjacentThemeIds(theme.id);
  const prevTheme = adjacent ? thematicMenuItems.find((t) => t.id === adjacent.prevId) : null;
  const nextTheme = adjacent ? thematicMenuItems.find((t) => t.id === adjacent.nextId) : null;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && adjacent) onSelect(adjacent.nextId);
      if (event.key === "ArrowLeft" && adjacent) onSelect(adjacent.prevId);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [adjacent, onClose, onSelect]);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161915]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-[660px] flex-col overflow-y-auto bg-[#FAF8F3] text-[#252A23] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#252A23]/12 bg-[#FAF8F3]/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3 text-xs tracking-[0.08em] text-[#4A5046]">
            <span className="t-num text-[#9E7832]">{theme.number} / 11</span>
            <span aria-hidden="true">·</span>
            <span className="uppercase">Thematic Experience</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close theme details"
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-2 border border-[#252A23]/18 px-3 text-xs font-medium text-[#252A23] transition-colors duration-200 hover:border-[#9E7832] hover:text-[#9E7832] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
          >
            <span>Close</span>
            <X className="size-4" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#161915]">
          <img
            src={media.src}
            alt={media.alt}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
          />
        </div>

        <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 sm:py-10">
          <p className="eyebrow text-[#9E7832]">
            {theme.number} · {theme.descriptor}
          </p>
          <h3 id="theme-drawer-title" className="display-lg mt-2 text-[#252A23]">
            {theme.title}
          </h3>
          <p className="t-body mt-5 text-[#4A5046]">{theme.description}</p>

          <div className="mt-8 border-t border-[#252A23]/12 pt-6">
            <h4 className="eyebrow text-[#7A382B]">At the Table</h4>
            <ul className="mt-4 divide-y divide-[#252A23]/10">
              {theme.tableNotes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-baseline gap-4 py-3 text-sm leading-relaxed text-[#252A23]/90"
                >
                  <span className="t-num shrink-0 text-[#9E7832]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-6 border-t border-[#252A23]/12 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="eyebrow text-[#7A382B]">Atmosphere</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5046]">{theme.atmosphere}</p>
            </div>
            <div>
              <h4 className="eyebrow text-[#7A382B]">Well Suited For</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5046]">{theme.idealFor}</p>
            </div>
          </div>

          <div className="mt-8 pt-2">
            <Link
              to="/contact"
              onClick={onClose}
              className="t-button group inline-flex min-h-[44px] items-center gap-3 bg-[#252A23] px-6 py-3.5 uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors duration-250 hover:bg-[#9E7832] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
            >
              <span>Enquire about {theme.title}</span>
              <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {prevTheme && nextTheme ? (
          <div className="mt-auto grid grid-cols-2 border-t border-[#252A23]/12 bg-[#F4F0E8]">
            <button
              type="button"
              onClick={() => onSelect(prevTheme.id)}
              className="flex min-h-[56px] cursor-pointer items-center gap-3 border-r border-[#252A23]/12 px-5 py-4 text-left transition-colors duration-200 hover:bg-[#D9C8AC]/35 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9E7832]"
            >
              <ArrowLeft className="size-4 shrink-0 text-[#9E7832]" />
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A5046]">
                  Previous
                </span>
                <span className="block truncate text-sm font-medium text-[#252A23]">
                  {prevTheme.number}. {prevTheme.title}
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onSelect(nextTheme.id)}
              className="flex min-h-[56px] cursor-pointer items-center justify-end gap-3 px-5 py-4 text-right transition-colors duration-200 hover:bg-[#D9C8AC]/35 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9E7832]"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A5046]">
                  Next
                </span>
                <span className="block truncate text-sm font-medium text-[#252A23]">
                  {nextTheme.number}. {nextTheme.title}
                </span>
              </div>
              <ArrowRight className="size-4 shrink-0 text-[#9E7832]" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ThematicMenusSection() {
  const defaultId = thematicMenuItems[0]!.id;
  const [selectedId, setSelectedId] = useState<string>(defaultId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previousId, setPreviousId] = useState<string>(defaultId);
  const [mobileOpenId, setMobileOpenId] = useState<string>(defaultId);
  const [drawerThemeId, setDrawerThemeId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeTheme =
    thematicMenuItems.find((item) => item.id === activeId) ?? thematicMenuItems[0]!;
  const previousTheme = thematicMenuItems.find((item) => item.id === previousId) ?? activeTheme;
  const drawerTheme = drawerThemeId
    ? (thematicMenuItems.find((item) => item.id === drawerThemeId) ?? null)
    : null;

  const activeMedia = menuMedia[activeTheme.imageKey];
  const previousMedia = menuMedia[previousTheme.imageKey];

  const activateTheme = (nextId: string, lockSelection: boolean) => {
    if (nextId !== activeId) {
      setPreviousId(activeId);
    }
    if (lockSelection) {
      setSelectedId(nextId);
      setHoveredId(null);
    } else {
      setHoveredId(nextId);
    }
  };

  const handleIndexKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = thematicMenuItems[(index + 1) % thematicMenuItems.length]!;
      activateTheme(next.id, true);
      document.getElementById(`theme-index-btn-${next.id}`)?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        thematicMenuItems[(index - 1 + thematicMenuItems.length) % thematicMenuItems.length]!;
      activateTheme(prev.id, true);
      document.getElementById(`theme-index-btn-${prev.id}`)?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      const first = thematicMenuItems[0]!;
      activateTheme(first.id, true);
      document.getElementById(`theme-index-btn-${first.id}`)?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const last = thematicMenuItems[thematicMenuItems.length - 1]!;
      activateTheme(last.id, true);
      document.getElementById(`theme-index-btn-${last.id}`)?.focus();
    }
  };

  return (
    <section
      id="thematic-menus"
      data-header-theme="light"
      className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28 lg:py-32"
    >
      <div className="editorial-grid">
        {/* Substantial introduction row */}
        <div className="grid items-end gap-8 border-b border-[#252A23]/14 pb-10 md:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#7A382B]">{thematicSectionCopy.eyebrow}</p>
            <Heading
              className="mt-4 text-[#252A23]"
              lines={["Give the occasion", <>a <em>point of view.</em></>]}
              mobile={["Give the occasion", <>a <em>point of view.</em></>]}
            />
          </div>
          <div data-reveal="" className="space-y-3 text-[#4A5046] lg:col-span-4 lg:col-start-9">
            {thematicSectionCopy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="t-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* DESKTOP & TABLET (>= 768px): THE THEME INDEX (5-col list + 7-col continuous stage) */}
        <div
          className="mt-10 hidden items-start gap-8 md:grid md:grid-cols-12 lg:mt-14 lg:gap-10"
          onMouseLeave={() => {
            if (hoveredId && hoveredId !== selectedId) {
              setPreviousId(hoveredId);
              setHoveredId(null);
            }
          }}
        >
          {/* Left side: 5 columns — vertically stacked editorial index */}
          <div
            role="tablist"
            aria-label="Eleven thematic menus"
            aria-orientation="vertical"
            className="border-t border-[#252A23]/14 md:col-span-5"
          >
            {thematicMenuItems.map((item, idx) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  id={`theme-index-btn-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="theme-feature-stage"
                  onMouseEnter={() => activateTheme(item.id, false)}
                  onFocus={() => activateTheme(item.id, false)}
                  onClick={() => activateTheme(item.id, true)}
                  onKeyDown={(e) => handleIndexKeyDown(e, idx)}
                  className={`group flex h-[58px] w-full cursor-pointer items-center justify-between gap-4 border-b border-[#252A23]/14 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E7832] ${
                    isActive
                      ? "bg-[#FAF8F3]/65 text-[#252A23]"
                      : "text-[#4A5046] hover:text-[#252A23]"
                  }`}
                >
                  <span
                    className={`flex min-w-0 items-center gap-3.5 transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isActive ? "translate-x-2" : "group-hover:translate-x-1"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-[1.5px] shrink-0 transition-all duration-300 ${
                        isActive ? "w-5 bg-[#C1984C]" : "w-0 bg-transparent"
                      }`}
                    />
                    <span
                      className={`t-num shrink-0 transition-colors duration-300 ${
                        isActive
                          ? "font-semibold text-[#9E7832]"
                          : "text-[#4A5046]/70 group-hover:text-[#9E7832]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`truncate text-base tracking-[-0.01em] transition-colors duration-300 lg:text-[17px] ${
                        isActive ? "font-semibold text-[#252A23]" : "font-normal"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>

                  <ArrowRight
                    aria-hidden="true"
                    className={`mr-2 size-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-[#9E7832] opacity-100"
                        : "-translate-x-1 text-[#4A5046]/50 opacity-60 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right side: 7 columns — single continuously sized photographic feature stage */}
          <div
            id="theme-feature-stage"
            role="tabpanel"
            aria-labelledby={`theme-index-btn-${activeTheme.id}`}
            data-testid="theme-feature-stage"
            data-active-theme={activeTheme.id}
            className="sticky top-28 md:col-span-7"
          >
            <div className="relative h-[560px] w-full overflow-hidden bg-[#161915] lg:h-[638px]">
              {/* Outgoing theme photo stays cleanly beneath during the clip-path wipe */}
              <img
                src={previousMedia.src}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover ${previousMedia.objectPosition ?? "object-center"}`}
              />

              {/* Incoming theme photo with directional clip-path wipe + crossfade (720ms) */}
              <img
                key={activeTheme.id}
                src={activeMedia.src}
                alt={activeMedia.alt}
                referrerPolicy="no-referrer"
                className={`menu-theme-wipe absolute inset-0 h-full w-full object-cover ${activeMedia.objectPosition ?? "object-center"}`}
              />

              {/* Smooth bottom gradient ensuring strong metadata contrast while keeping upper imagery luminous */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-[#161915]/96 via-[#161915]/72 to-transparent"
              />

              {/* Overlaid editorial metadata */}
              <div
                key={`copy-${activeTheme.id}`}
                className="menu-text-enter absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-7 text-[#FAF8F3] lg:p-10"
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className="t-num text-[#C1984C]">{activeTheme.number}</span>
                  <span aria-hidden="true" className="text-[#F4F0E8]/40">
                    /
                  </span>
                  <span className="text-[#D9C8AC]">{activeTheme.descriptor}</span>
                </div>

                <h3 className="display-lg mt-2.5 text-[#FAF8F3]">{activeTheme.title}</h3>

                <p className="t-support mt-3 max-w-[540px] text-[#F4F0E8]/86">
                  {activeTheme.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#F4F0E8]/18 pt-4">
                  <button
                    type="button"
                    onClick={() => setDrawerThemeId(activeTheme.id)}
                    className="group inline-flex min-h-[40px] cursor-pointer items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C1984C] transition-colors duration-250 hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1984C]"
                  >
                    <span>{thematicSectionCopy.exploreLabel}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-250 group-hover:translate-x-1" />
                  </button>
                  <span className="t-num text-xs text-[#F4F0E8]/55">{activeTheme.number} / 11</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE (< 768px): Single-column vertical editorial accordion (one expanded at a time) */}
        <div className="mt-8 border-y border-[#252A23]/15 divide-y divide-[#252A23]/15 md:hidden">
          {thematicMenuItems.map((item) => {
            const isOpen = mobileOpenId === item.id;
            const media = menuMedia[item.imageKey];
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-theme-panel-${item.id}`}
                  onClick={() => setMobileOpenId((current) => (current === item.id ? "" : item.id))}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
                >
                  <span className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`t-num shrink-0 ${
                        isOpen ? "font-semibold text-[#9E7832]" : "text-[#4A5046]"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`text-lg tracking-[-0.01em] ${
                        isOpen ? "font-semibold text-[#252A23]" : "font-medium text-[#252A23]/85"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? "border-[#9E7832] text-[#9E7832]"
                        : "border-[#252A23]/18 text-[#4A5046]"
                    }`}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>

                {isOpen ? (
                  <div id={`mobile-theme-panel-${item.id}`} className="menu-text-enter pb-6 pt-2">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161915]">
                      <img
                        src={media.src}
                        alt={media.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${media.objectPosition ?? "object-center"}`}
                      />
                    </div>
                    <p className="eyebrow mt-4 text-[#9E7832]">{item.descriptor}</p>
                    <p className="t-body mt-2 text-[#4A5046]">{item.description}</p>
                    <button
                      type="button"
                      onClick={() => setDrawerThemeId(item.id)}
                      className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A382B]"
                    >
                      <span>{thematicSectionCopy.exploreLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {drawerTheme ? (
        <ThemeDetailDrawer
          theme={drawerTheme}
          onClose={() => setDrawerThemeId(null)}
          onSelect={(id) => {
            setDrawerThemeId(id);
            setSelectedId(id);
            setHoveredId(null);
          }}
        />
      ) : null}
    </section>
  );
}
