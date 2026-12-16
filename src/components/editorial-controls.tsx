import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { useClientReducedMotion } from "@/lib/use-hydrated";

export interface EditorialTabItem {
  readonly id: string;
  readonly label: string;
  readonly prefix?: string | undefined;
  readonly countLabel?: string | undefined;
}

/**
 * Accessible, sharp-edged editorial tab bar with ArrowLeft / ArrowRight / Home / End
 * keyboard support and horizontal center scrolling without viewport jump.
 */
export function SegmentedChapterSelect({
  items,
  activeId,
  onSelect,
  ariaLabel,
  layoutId,
  tone = "light",
  className = "",
}: {
  items: readonly EditorialTabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
  layoutId: string;
  tone?: "light" | "dark" | undefined;
  className?: string | undefined;
}) {
  const dark = tone === "dark";
  const prefersReducedMotion = useClientReducedMotion();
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
      const targetLeft = activeBtn.offsetLeft - list.clientWidth / 2 + activeBtn.offsetWidth / 2;
      list.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeId, prefersReducedMotion]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
    const currentIdx = Math.max(
      0,
      items.findIndex((item) => item.id === activeId),
    );
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = items.length - 1;
    }
    if (nextIdx === null) return;
    const nextItem = items[nextIdx];
    if (!nextItem) return;
    event.preventDefault();
    onSelect(nextItem.id);
    tabRefs.current[nextItem.id]?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`no-scrollbar flex gap-1 overflow-x-auto border-b ${
        dark ? "border-ivory/16" : "border-ink/14"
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
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(item.id)}
            className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
              isActive
                ? dark
                  ? "text-ivory"
                  : "text-ink"
                : dark
                  ? "text-ivory/55 hover:text-ivory/85"
                  : "text-ink/55 hover:text-ink/85"
            }`}
          >
            {item.prefix ? (
              <span
                className={`t-num text-[10px] ${
                  isActive ? (dark ? "text-gold" : "text-antique-gold") : "opacity-60"
                }`}
              >
                {item.prefix}
              </span>
            ) : null}
            <span>{item.label}</span>
            {item.countLabel ? (
              <span
                className={`t-num text-[10px] ${
                  isActive ? (dark ? "text-gold/85" : "text-antique-gold") : "opacity-50"
                }`}
              >
                {item.countLabel}
              </span>
            ) : null}
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.28,
                  ease: LUXURY_EASE,
                }}
                className={`pointer-events-none absolute inset-x-0 -bottom-px h-[2px] ${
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

/**
 * Accessible disclosure control with a real button trigger, 44px target height,
 * sharp hairline geometry, and reduced-motion-safe reveal.
 */
export function EditorialDisclosure({
  label,
  openLabel,
  defaultOpen = false,
  tone = "light",
  className = "",
  buttonClassName = "",
  children,
}: {
  label: string;
  openLabel?: string | undefined;
  defaultOpen?: boolean | undefined;
  tone?: "light" | "dark" | undefined;
  className?: string | undefined;
  buttonClassName?: string | undefined;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const dark = tone === "dark";
  const prefersReducedMotion = useClientReducedMotion();

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={`group inline-flex min-h-[44px] cursor-pointer items-center justify-between gap-4 border px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
          dark
            ? "border-ivory/22 bg-ivory/[0.03] text-ivory hover:border-gold hover:text-gold"
            : "border-ink/20 bg-linen/45 text-ink hover:border-antique-gold hover:text-antique-gold"
        } ${buttonClassName}`}
      >
        <span>{open && openLabel ? openLabel : label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : "rotate-0"
          } ${dark ? "text-gold" : "text-antique-gold"}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.34, ease: LUXURY_EASE }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const LIGHTBOX_FOCUSABLE = 'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export interface LightboxImageItem {
  readonly id?: string | undefined;
  readonly src: string;
  readonly alt: string;
  readonly caption?: string | undefined;
  readonly category?: string | undefined;
  readonly note?: string | undefined;
}

/**
 * Uncropped, focus-trapped full-screen lightbox that restores trigger focus on close
 * and supports Escape, ArrowLeft, ArrowRight, and Prev/Next buttons.
 */
export function EditorialLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  ariaLabel = "Image viewer",
}: {
  items: readonly LightboxImageItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  ariaLabel?: string | undefined;
}) {
  const isOpen = activeIndex !== null && items.length > 0;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useClientReducedMotion();

  const safeIndex =
    activeIndex !== null && items.length > 0
      ? ((activeIndex % items.length) + items.length) % items.length
      : 0;
  const current = isOpen ? items[safeIndex] : undefined;

  const step = useCallback(
    (delta: number) => {
      if (items.length <= 1) return;
      onChangeIndex((safeIndex + delta + items.length) % items.length);
    },
    [items.length, onChangeIndex, safeIndex],
  );

  useEffect(() => {
    if (!isOpen) return;

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";

    const inertTargets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("header, main, footer").forEach((el) => {
      if (!el.inert) {
        el.inert = true;
        inertTargets.push(el);
      }
    });

    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(LIGHTBOX_FOCUSABLE),
        ).filter((el) => el.offsetParent !== null);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
      inertTargets.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("keydown", onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, step]);

  return (
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[130] flex flex-col bg-ink/96 text-ivory backdrop-blur-md"
        >
          {/* Top toolbar */}
          <div className="editorial-grid flex h-16 shrink-0 items-center justify-between gap-4 border-b border-ivory/12">
            <div className="flex min-w-0 items-center gap-3">
              <span className="t-num text-xs font-medium text-gold">
                {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              {current.category ? (
                <span className="truncate text-[11px] uppercase tracking-[0.15em] text-ivory/65">
                  · {current.category}
                </span>
              ) : null}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 border border-ivory/22 px-3.5 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <span>Close</span>
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Uncropped photograph canvas */}
          <div
            onClick={onClose}
            className="relative flex min-h-0 flex-1 items-center justify-center p-4 md:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full max-w-6xl items-center justify-center"
            >
              <img
                src={current.src}
                alt={current.alt}
                referrerPolicy="no-referrer"
                className="max-h-[calc(100dvh-13rem)] w-auto max-w-full border border-ivory/14 bg-ink object-contain shadow-2xl"
              />
            </div>
          </div>

          {/* Bottom caption & Prev / Next bar */}
          <div className="editorial-grid flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-ivory/12 py-4">
            <div className="min-w-0 flex-1">
              {current.caption ? (
                <p className="text-sm leading-snug text-ivory/90">{current.caption}</p>
              ) : null}
              {current.note ? <p className="mt-0.5 text-xs text-ivory/55">{current.note}</p> : null}
            </div>

            {items.length > 1 ? (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photograph"
                  className="inline-flex size-11 cursor-pointer items-center justify-center border border-ivory/22 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photograph"
                  className="inline-flex size-11 cursor-pointer items-center justify-center border border-ivory/22 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
