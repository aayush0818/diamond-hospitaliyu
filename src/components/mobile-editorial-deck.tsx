import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";

export interface MobileEditorialDeckProps<T> {
  items: readonly T[];
  getKey: (item: T, index: number) => string;
  renderCard: (item: T, index: number, isActive: boolean) => ReactNode;
  tone?: "light" | "dark";
  cardWidthClass?: string;
  ariaLabel: string;
  hintText?: string;
  className?: string;
  targetIndex?: number;
  onActiveChange?: (index: number) => void;
}

/**
 * Touch-first horizontal swipe deck for mobile & tablet (< lg).
 * Replaces exhausting 6–11 card vertical scroll marathons with fluid snap momentum,
 * active-card focus scale, animated champagne-gold progress bar, and 44px tactile controls.
 */
export function MobileEditorialDeck<T>({
  items,
  getKey,
  renderCard,
  tone = "light",
  cardWidthClass = "w-[84vw] max-w-[340px]",
  ariaLabel,
  hintText = "Swipe",
  className = "",
  targetIndex,
  onActiveChange,
}: MobileEditorialDeckProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const dark = tone === "dark";

  const updateActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || items.length <= 1) return;
    const trackCenter = track.scrollLeft + track.clientWidth * 0.42;
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth * 0.5;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });
    setActiveIndex((prev) => {
      if (prev !== closest) {
        onActiveChange?.(closest);
        return closest;
      }
      return prev;
    });
  }, [items.length, onActiveChange]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateActiveFromScroll();
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, [updateActiveFromScroll]);

  const scrollToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(items.length - 1, nextIndex));
      const slide = slideRefs.current[clamped];
      const track = trackRef.current;
      if (!slide || !track) return;
      track.scrollTo({
        left: Math.max(0, slide.offsetLeft - 18),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveIndex(clamped);
      onActiveChange?.(clamped);
    },
    [items.length, onActiveChange, prefersReducedMotion],
  );

  useEffect(() => {
    if (typeof targetIndex === "number" && targetIndex !== activeIndex) {
      scrollToSlide(targetIndex);
    }
  }, [targetIndex, activeIndex, scrollToSlide]);

  const progress = items.length > 1 ? (activeIndex + 1) / items.length : 1;

  return (
    <div className={`relative ${className}`} role="region" aria-label={ariaLabel}>
      {/* Edge-to-edge swipeable snap track */}
      <div
        ref={trackRef}
        className="no-scrollbar -mx-[1.125rem] flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-[1.125rem] pb-2 pt-1"
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={getKey(item, index)}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: isActive ? 1 : 0.96,
                      opacity: isActive ? 1 : 0.78,
                    }
              }
              transition={{ duration: 0.34, ease: LUXURY_EASE }}
              className={`shrink-0 snap-start ${cardWidthClass}`}
            >
              {renderCard(item, index, isActive)}
            </motion.div>
          );
        })}
        {/* Trailing spacer so last card aligns cleanly */}
        <div aria-hidden="true" className="w-2 shrink-0" />
      </div>

      {/* Compact editorial progress rail & tactile arrows */}
      {items.length > 1 ? (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span
              className={`t-num shrink-0 text-[11px] font-medium tracking-[0.14em] ${
                dark ? "text-gold" : "text-antique-gold"
              }`}
            >
              {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <div
              aria-hidden="true"
              className={`h-[1.5px] flex-1 overflow-hidden ${
                dark ? "bg-ivory/15" : "bg-ink/12"
              }`}
            >
              <motion.div
                className={`h-full origin-left ${dark ? "bg-gold" : "bg-antique-gold"}`}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
              />
            </div>
            <span
              className={`shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] ${
                dark ? "text-ivory/45" : "text-ink/45"
              }`}
            >
              {hintText}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-label={`Previous in ${ariaLabel}`}
              disabled={activeIndex === 0}
              onClick={() => scrollToSlide(activeIndex - 1)}
              className={`inline-flex size-10 items-center justify-center border transition-all duration-200 active:scale-95 disabled:opacity-30 ${
                dark
                  ? "border-ivory/20 text-ivory hover:border-gold hover:text-gold"
                  : "border-ink/18 text-ink hover:border-antique-gold hover:text-antique-gold"
              }`}
            >
              <ArrowLeft className="size-3.5" />
            </button>
            <button
              type="button"
              aria-label={`Next in ${ariaLabel}`}
              disabled={activeIndex === items.length - 1}
              onClick={() => scrollToSlide(activeIndex + 1)}
              className={`inline-flex size-10 items-center justify-center border transition-all duration-200 active:scale-95 disabled:opacity-30 ${
                dark
                  ? "border-ivory/20 text-ivory hover:border-gold hover:text-gold"
                  : "border-ink/18 text-ink hover:border-antique-gold hover:text-antique-gold"
              }`}
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export interface MobileSegmentTabItem {
  id: string;
  label: string;
  prefix?: string;
}

/**
 * Scrollable single-row editorial tab strip with gliding champagne-gold indicator.
 * Touch targets >= 44px tall, zero pill bloat.
 */
export function MobileSegmentTabs({
  items,
  activeId,
  onSelect,
  tone = "light",
  layoutId,
  ariaLabel,
  className = "",
}: {
  items: readonly MobileSegmentTabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  tone?: "light" | "dark";
  layoutId: string;
  ariaLabel: string;
  className?: string;
}) {
  const dark = tone === "dark";
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const didMountRef = useRef(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const list = listRef.current;
    const activeBtn = tabRefs.current[activeId];
    if (list && activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - list.clientWidth / 2 + activeBtn.offsetWidth / 2;
      list.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeId]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`no-scrollbar -mx-[1.125rem] flex gap-1 overflow-x-auto border-b px-[1.125rem] ${
        dark ? "border-ivory/15" : "border-ink/12"
      } ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[item.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(item.id)}
            className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 active:scale-[0.98] ${
              isActive
                ? dark
                  ? "text-ivory"
                  : "text-ink"
                : dark
                  ? "text-ivory/50 hover:text-ivory/80"
                  : "text-ink/50 hover:text-ink/80"
            }`}
          >
            {item.prefix ? (
              <span
                className={`t-num text-[10px] ${
                  isActive
                    ? dark
                      ? "text-gold"
                      : "text-antique-gold"
                    : "opacity-60"
                }`}
              >
                {item.prefix}
              </span>
            ) : null}
            <span>{item.label}</span>
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                className={`absolute inset-x-0 -bottom-px h-[2px] ${
                  dark ? "bg-gold" : "bg-antique-gold"
                }`}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
