import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { EventsDropdown, MobileEvents } from "@/components/events-menu";
import { LUXURY_EASE, MagneticControl } from "@/components/framer-motion-primitives";
import { LetterHover } from "@/components/motion";
import { assetUrl } from "@/lib/asset-url";
import { EDITORIAL_MENU_DESTINATIONS } from "@/lib/awwwards-motion";
import {
  SPLIT_NAV_LEFT_LINKS,
  SPLIT_NAV_RIGHT_LINKS,
  type SplitNavLink,
} from "@/lib/editorial-layouts";
import { useClientReducedMotion } from "@/lib/use-hydrated";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useConciergeBarSuppressed(
  drawerOpen: boolean,
  pathname: string,
  hideOnGalleryMobile: boolean,
) {
  const [inputFocused, setInputFocused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const checkFocus = () => {
      const el = document.activeElement;
      const isField =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement;
      setInputFocused(isField);
    };

    const checkModals = () => {
      const modals = document.querySelectorAll('[aria-modal="true"]');
      let hasExternalModal = false;
      modals.forEach((m) => {
        if (m.id !== "editorial-nav-overlay") {
          hasExternalModal = true;
        }
      });
      setModalOpen(hasExternalModal);
    };

    checkFocus();
    checkModals();

    document.addEventListener("focusin", checkFocus);
    document.addEventListener("focusout", checkFocus);
    const observer = new MutationObserver(checkModals);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    return () => {
      document.removeEventListener("focusin", checkFocus);
      document.removeEventListener("focusout", checkFocus);
      observer.disconnect();
    };
  }, []);

  if (drawerOpen) return true;
  if (pathname === "/contact") return true;
  if (hideOnGalleryMobile && pathname === "/gallery") return true;
  if (inputFocused || modalOpen) return true;
  return false;
}

/**
 * Navigation 13 — Split Navigation with Centered Logo.
 *
 * When `internal` is omitted (homepage), preserves original homepage topbar/drawer behavior
 * while fixing SSR hydration consistency.
 * When `internal` is true (all internal routes), enables:
 * - 56px mobile header height + safe-area top inset
 * - Calm mobile hierarchy: Crest + Plan (`>=44px`) + Menu (`>=44px`), removing crowded Gallery link
 * - Full-screen dialog focus containment, Escape close, background `inert`, and focus restoration
 * - Consistent `Since 1981` origin year in the drawer footer
 * - Clean mobile concierge bar suppressed on /contact, /gallery, active modals, and focused form fields
 */
export function Navigation13({
  light = false,
  internal = false,
}: {
  light?: boolean;
  internal?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [hoveredOverlayIdx, setHoveredOverlayIdx] = useState(0);
  const [hoveredNavRoute, setHoveredNavRoute] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeOverlayButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const pathname = useLocation({ select: (state) => state.pathname });
  const prefersReducedMotion = useClientReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.25,
  });

  const hideConciergeBar = useConciergeBarSuppressed(open, pathname, internal);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let previous = window.scrollY;
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const current = window.scrollY;
      setScrolled(current > 56);
      setHidden(current > previous && current > window.innerHeight * 0.65 && !open);
      previous = current;

      const probe = window.innerWidth >= 1024 ? 44 : 28;
      let isLightSection = false;
      document.querySelectorAll<HTMLElement>("[data-header-theme]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom >= probe) {
          isLightSection = section.dataset["headerTheme"] === "light";
        }
      });
      setOnLight(isLightSection);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";

    // Mark other landmarks inert while navigation dialog is open so keyboard/screen-reader focus cannot escape.
    const inertTargets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main, footer").forEach((el) => {
      if (!el.inert) {
        el.inert = true;
        inertTargets.push(el);
      }
    });

    const focusFrame = window.requestAnimationFrame(() => {
      if (closeOverlayButtonRef.current) {
        closeOverlayButtonRef.current.focus();
      } else {
        const first = overlayRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
        first?.focus();
      }
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const container = overlayRef.current;
      if (!container) return;
      const focusables = [
        ...(toggleRef.current && toggleRef.current.offsetParent !== null
          ? [toggleRef.current]
          : []),
        ...Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
          (el) => el.offsetParent !== null,
        ),
      ];
      if (focusables.length === 0) return;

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
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = "";
      inertTargets.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isEventsActive = pathname === "/events" || pathname.startsWith("/events/");
  const activePreview =
    EDITORIAL_MENU_DESTINATIONS[hoveredOverlayIdx] ?? EDITORIAL_MENU_DESTINATIONS[0]!;

  const isLightTone = !open && (scrolled ? onLight : onLight || light);

  const headerSurfaceClass = open
    ? "border-b border-ivory/12 bg-ink text-ivory"
    : scrolled
      ? isLightTone
        ? "border-b border-ink/12 bg-ivory/92 text-ink shadow-[0_10px_30px_-24px_rgba(20,22,18,0.28)] backdrop-blur-md"
        : "border-b border-ivory/12 bg-ink/88 text-ivory shadow-[0_10px_30px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md"
      : isLightTone
        ? "border-b border-ink/8 bg-transparent text-ink"
        : "border-b border-ivory/10 bg-gradient-to-b from-ink/55 via-ink/20 to-transparent text-ivory";

  const renderSplitLink = (item: SplitNavLink) => {
    const isRouteActive =
      item.to === "/events"
        ? isEventsActive
        : pathname === item.to || pathname.startsWith(`${item.to}/`);
    const isIndicatorActive = hoveredNavRoute ? hoveredNavRoute === item.to : isRouteActive;

    return (
      <div
        key={item.to}
        onMouseEnter={() => setHoveredNavRoute(item.to)}
        className="relative flex items-center py-2"
      >
        {item.hasDropdown ? (
          <EventsDropdown />
        ) : (
          <Link
            to={item.to}
            className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
              isRouteActive ? "text-gold" : "text-current hover:text-gold"
            }`}
          >
            <LetterHover>{item.label}</LetterHover>
          </Link>
        )}

        {isIndicatorActive ? (
          <motion.span
            layoutId="nav13-split-indicator"
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gold"
          />
        ) : null}
      </div>
    );
  };

  return (
    <>
      <header
        ref={headerRef}
        data-navigation-block="navigation-13"
        style={internal ? { paddingTop: "env(safe-area-inset-top)" } : undefined}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter,border-color,color,box-shadow] ease-[cubic-bezier(.19,1,.22,1)] ${
          internal ? "duration-200" : "duration-[420ms]"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"} ${headerSurfaceClass}`}
      >
        <div
          onMouseLeave={() => setHoveredNavRoute(null)}
          className="editorial-grid grid h-[56px] grid-cols-[1fr_auto_1fr] items-center gap-3 lg:h-[94px] lg:gap-5 xl:gap-7"
        >
          {/* ZONE 1 (LEFT): Balanced 4-link split rail on desktop; mobile Plan/Inquire link */}
          <nav
            aria-label="Primary navigation left"
            className="hidden items-center justify-start gap-4 lg:flex xl:gap-7"
          >
            {SPLIT_NAV_LEFT_LINKS.map(renderSplitLink)}
          </nav>

          {/* Mobile left quick Plan link so centered crest stays balanced */}
          <div className="flex items-center justify-start lg:hidden">
            {internal ? (
              pathname !== "/contact" ? (
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-[11px] font-medium uppercase tracking-[0.16em] text-current transition-colors hover:text-gold"
                >
                  <span className="border-b border-gold/75 pb-0.5">Plan</span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )
            ) : (
              <Link
                to="/contact"
                className="hidden items-center gap-1.5 border-b border-gold/60 pb-0.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-gold sm:inline-flex"
              >
                <span>Inquire</span>
              </Link>
            )}
          </div>

          {/* ZONE 2 (CENTER): Prominent Centered Sculptural Brand Emblem */}
          <Link
            to="/"
            aria-label="Diamond Hospitality home"
            onClick={() => setOpen(false)}
            className="group flex min-h-[44px] items-center justify-center justify-self-center px-2"
          >
            <img
              src={assetUrl(logo.url)}
              alt="Diamond Hospitality"
              className={`w-auto object-contain transition-[height,opacity,transform] duration-300 group-hover:opacity-85 ${
                scrolled ? "h-9 lg:h-[58px]" : "h-10 lg:h-[70px]"
              }`}
            />
          </Link>

          {/* ZONE 3 (RIGHT): Balanced 3-link split rail + Inquire CTA on desktop; mobile drawer trigger on < lg */}
          <div className="flex items-center justify-end gap-4 xl:gap-6">
            <nav
              aria-label="Primary navigation right"
              className="hidden items-center gap-4 lg:flex xl:gap-7"
            >
              {SPLIT_NAV_RIGHT_LINKS.map(renderSplitLink)}
            </nav>

            {/* Keep homepage mobile Gallery quick link intact; omit on internal mobile header to keep crest uncluttered */}
            {!internal ? (
              <Link
                to="/gallery"
                className={`text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 lg:hidden ${
                  pathname === "/gallery" ? "text-gold" : "text-current hover:text-gold"
                }`}
              >
                Gallery
              </Link>
            ) : null}

            <span
              aria-hidden="true"
              className={`hidden h-4 w-px lg:block ${isLightTone ? "bg-ink/18" : "bg-ivory/20"}`}
            />

            <Link
              to="/contact"
              className={`group hidden shrink-0 items-center gap-2 border px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 lg:inline-flex xl:px-4 ${
                isLightTone
                  ? "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory"
                  : "border-gold/55 text-gold hover:border-gold hover:bg-gold hover:text-ink"
              }`}
            >
              <span>Inquire</span>
              <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="editorial-nav-overlay"
              onClick={() => setOpen((prev) => !prev)}
              className="group inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end gap-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-current transition-colors duration-200 hover:text-gold lg:hidden"
            >
              {open ? <span className="hidden sm:inline">Close</span> : null}
              <span
                aria-hidden="true"
                className="flex size-10 flex-col items-center justify-center gap-1.5 border border-current/25 transition-colors duration-300 group-hover:border-gold"
              >
                {open ? (
                  <X className="size-4" />
                ) : (
                  <>
                    <span className="block h-px w-4 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                    <span className="block h-px w-4 bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
        {!open && !prefersReducedMotion ? (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progressScaleX }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold/85"
          />
        ) : null}
      </header>

      {/* Full-Screen Obsidian Editorial Index Overlay (Desktop + Mobile) */}
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={overlayRef}
            id="editorial-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.62, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col bg-ink text-ivory"
          >
            <div className="h-[56px] shrink-0 lg:h-[94px]" aria-hidden="true" />

            <div className="editorial-grid flex flex-1 overflow-y-auto overscroll-contain py-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-10">
              {/* Left 7 cols: Monumental Cormorant Garamond Chapter Index */}
              <nav aria-label="Complete navigation" className="flex w-full flex-col lg:col-span-7">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <p className="eyebrow text-gold/80">HOUSE INDEX</p>
                  <button
                    ref={closeOverlayButtonRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-ivory/20 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:border-gold hover:text-gold lg:hidden"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>

                <div className="border-t border-ivory/14">
                  {EDITORIAL_MENU_DESTINATIONS.map((item, index) =>
                    item.to === "/events" ? (
                      <motion.div
                        key={item.to}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.48,
                          delay: prefersReducedMotion ? 0 : 0.1 + index * 0.045,
                          ease: LUXURY_EASE,
                        }}
                        onMouseEnter={() => setHoveredOverlayIdx(index)}
                      >
                        <div className="lg:hidden">
                          <MobileEvents
                            drawerOpen={open}
                            isActive={isEventsActive}
                            onNavigate={() => setOpen(false)}
                          />
                        </div>
                        <Link
                          to="/events"
                          onClick={() => setOpen(false)}
                          onFocus={() => setHoveredOverlayIdx(index)}
                          className={`group hidden items-baseline justify-between border-b border-ivory/14 py-3.5 transition-colors duration-300 lg:flex ${
                            isEventsActive ? "text-gold" : "text-ivory hover:text-gold"
                          }`}
                        >
                          <span className="flex items-baseline gap-6">
                            <span className="t-num text-xs text-gold/75">{item.number}</span>
                            <span className="font-display text-[clamp(2rem,3.3vw,3.1rem)] leading-none tracking-[-0.015em] transition-transform duration-300 group-hover:translate-x-2">
                              {item.label}
                            </span>
                          </span>
                          <ArrowRight className="size-4 text-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={item.to}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.48,
                          delay: prefersReducedMotion ? 0 : 0.1 + index * 0.045,
                          ease: LUXURY_EASE,
                        }}
                        onMouseEnter={() => setHoveredOverlayIdx(index)}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          onFocus={() => setHoveredOverlayIdx(index)}
                          className="group flex min-h-[54px] items-baseline justify-between border-b border-ivory/14 py-3 text-ivory transition-colors duration-300 hover:text-gold lg:py-3.5"
                          activeProps={{
                            className:
                              "group flex min-h-[54px] items-baseline justify-between border-b border-ivory/14 py-3 text-gold transition-colors duration-300 lg:py-3.5",
                          }}
                        >
                          <span className="flex items-baseline gap-4 lg:gap-6">
                            <span className="t-num text-xs text-gold/75">{item.number}</span>
                            <span className="font-display text-[clamp(1.65rem,6vw,2.15rem)] leading-none tracking-[-0.015em] transition-transform duration-300 group-hover:translate-x-2 lg:text-[clamp(2rem,3.3vw,3.1rem)]">
                              {item.label}
                            </span>
                          </span>
                          <ArrowRight className="size-4 text-gold opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 lg:opacity-0" />
                        </Link>
                      </motion.div>
                    ),
                  )}
                </div>

                {/* Mobile quick CTA */}
                <div className="mt-7 lg:hidden">
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-gold px-5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ivory"
                  >
                    <span>Plan your event</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <p className="mt-4 text-center text-[11px] uppercase tracking-[0.16em] text-ivory/50">
                    {internal
                      ? "Mumbai · Destinations · Pure Vegetarian Craft Since 1981"
                      : "Mumbai · Destination Celebrations"}
                  </p>
                </div>
              </nav>

              {/* Right 5 cols (Desktop): Live Editorial Preview Photograph + Studio Details */}
              <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-8">
                <div className="relative aspect-[4/5] w-full max-w-[400px] overflow-hidden border border-ivory/12 bg-ink">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePreview.to}
                      src={activePreview.previewImage}
                      alt={activePreview.previewAlt}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="editorial-photo h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="eyebrow text-gold">{activePreview.number}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory/85">
                      {activePreview.caption}
                    </p>
                  </div>
                </div>

                <div className="flex max-w-[400px] items-center justify-between border-t border-ivory/14 pt-6">
                  <div>
                    <p className="eyebrow text-gold/85">Mumbai · Destinations</p>
                    <p className="mt-1 text-xs text-ivory/60">
                      {internal
                        ? "Pure Vegetarian Craft Since 1981"
                        : "Pure Vegetarian Craft Since 1979"}
                    </p>
                  </div>
                  <MagneticControl>
                    <Link
                      to="/contact"
                      onClick={() => setOpen(false)}
                      className="inline-flex min-h-[44px] items-center gap-2.5 bg-gold px-5 text-[11.5px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:bg-ivory"
                    >
                      <span>Plan an Event</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </MagneticControl>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Floating Thumb-Zone Concierge Bar (< lg, 54px + safe-area height) */}
      {!hideConciergeBar ? (
        <nav
          aria-label="Mobile quick actions"
          data-testid="mobile-concierge-bar"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-ink/94 text-ivory shadow-[0_-12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="editorial-grid flex h-[54px] items-center justify-between gap-3">
            <Link
              to={pathname === "/menu" ? "/events" : "/menu"}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/90 transition-colors hover:text-gold active:text-gold"
            >
              <span aria-hidden="true" className="h-px w-3.5 bg-gold/75" />
              <span>{pathname === "/menu" ? "Occasions" : "Explore Menu"}</span>
            </Link>

            <Link
              to="/contact"
              className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-gold px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ivory active:scale-[0.98]"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </nav>
      ) : null}
    </>
  );
}
