import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import type { EventMediaAsset } from "@/lib/event-images";

export function EventLightbox({
  items,
  activeIndex,
  onClose,
  onStep,
}: {
  items: readonly EventMediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, onClose, onStep]);

  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          data-testid="event-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#161915]/96 px-4 py-16 text-[#FAF8F3] backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStartX.current;
            const end = event.changedTouches[0]?.clientX;
            if (start !== null && end !== undefined && Math.abs(end - start) > 48) {
              onStep(end < start ? 1 : -1);
            }
            touchStartX.current = null;
          }}
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 md:px-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-[#D9C8AC]">
              <span className="t-num text-[#C1984C]">
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              {current.categoryLabel ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{current.categoryLabel}</span>
                </>
              ) : null}
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 border border-[#F4F0E8]/20 px-3.5 text-xs uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors duration-200 hover:border-[#C1984C] hover:text-[#C1984C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C]"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="size-4" />
            </button>
          </div>

          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F4F0E8]/20 bg-[#161915]/70 text-[#FAF8F3] transition-colors duration-200 hover:border-[#C1984C] hover:text-[#C1984C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] md:left-7"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F4F0E8]/20 bg-[#161915]/70 text-[#FAF8F3] transition-colors duration-200 hover:border-[#C1984C] hover:text-[#C1984C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C] md:right-7"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          ) : null}

          <AnimatePresence mode="wait">
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="flex max-h-[78vh] max-w-[90vw] flex-col items-center"
            >
              <img
                src={current.src}
                alt={current.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] max-w-[88vw] object-contain"
              />
              <figcaption className="mt-4 max-w-xl text-center text-sm text-[#F4F0E8]/82">
                {current.caption ?? current.alt}
                {current.illustrative ? (
                  <span className="ml-2 text-xs uppercase tracking-[0.12em] text-[#C1984C]">
                    · Illustrative setting
                  </span>
                ) : null}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
