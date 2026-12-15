import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LUXURY_EASE } from "@/components/framer-motion-primitives";
import { eventCategories } from "@/lib/events-data";

/** Desktop two-panel Events dropdown: 6 approved categories on the left, ordered occasions on the right. */
export function EventsDropdown() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const click = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", key);
    document.addEventListener("mousedown", click);
    return () => {
      window.removeEventListener("keydown", key);
      document.removeEventListener("mousedown", click);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = window.setTimeout(() => setOpen(false), 160);
  };

  const cat = eventCategories[active]!;

  return (
    <div ref={box} className="relative" onMouseEnter={show} onMouseLeave={hide} onFocus={show}>
      <Link
        to="/events"
        aria-expanded={open}
        aria-haspopup="true"
        className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.15em] text-current transition-colors duration-200 hover:text-gold"
        activeProps={{
          className:
            "whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.15em] text-gold transition-colors duration-200",
        }}
      >
        Events
      </Link>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="absolute left-0 top-full z-50 pt-5"
          >
            <div className="flex border border-ivory/15 bg-ink text-ivory normal-case tracking-normal shadow-2xl">
              <ul className="w-64 py-3">
                {eventCategories.map((c, i) => (
                  <li key={c.slug}>
                    <Link
                      to="/events/$category"
                      params={{ category: c.slug }}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between gap-4 px-6 py-3 text-sm transition-colors ${
                        i === active ? "text-ivory" : "text-ivory/55"
                      }`}
                    >
                      <span className="relative">
                        <span className="t-num mr-3 text-[11px] text-gold">{c.number}</span>
                        <span className="relative inline-block pb-0.5">
                          {c.name}
                          {i === active ? (
                            <motion.span
                              layoutId="events-nav-underline"
                              transition={{ duration: 0.28, ease: LUXURY_EASE }}
                              className="absolute inset-x-0 bottom-0 h-px bg-gold"
                            />
                          ) : null}
                        </span>
                      </span>
                      {c.occasions.length > 0 ? (
                        <ChevronRight className="size-3.5 shrink-0" />
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>

              <AnimatePresence mode="wait" initial={false}>
                {cat.occasions.length > 0 ? (
                  <motion.ul
                    key={cat.slug}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -4 }}
                    transition={{ duration: 0.18, ease: LUXURY_EASE }}
                    className="w-72 border-l border-ivory/15 py-3"
                  >
                    <li className="px-6 pb-2 pt-3 text-[11px] uppercase tracking-[.14em] text-gold">
                      {cat.name}
                    </li>
                    {cat.occasions.map((occasion) => (
                      <li key={occasion.slug}>
                        <Link
                          to="/events/$category/$sub"
                          params={{ category: cat.slug, sub: occasion.slug }}
                          onClick={() => setOpen(false)}
                          className="flex items-baseline gap-3 px-6 py-2 text-sm text-ivory/75 transition-colors hover:text-gold focus-visible:text-gold"
                        >
                          <span className="t-num text-[11px] text-gold/70">{occasion.number}</span>
                          <span>{occasion.title}</span>
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                ) : (
                  <motion.div
                    key={cat.slug}
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -4 }}
                    transition={{ duration: 0.18, ease: LUXURY_EASE }}
                    className="flex w-72 flex-col justify-between border-l border-ivory/15 p-6"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-[.14em] text-gold">{cat.name}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                        {cat.tileDescription}
                      </p>
                    </div>
                    <Link
                      to="/events/$category"
                      params={{ category: cat.slug }}
                      onClick={() => setOpen(false)}
                      className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[.14em] text-gold hover:text-ivory"
                    >
                      <span>Explore Destinations</span>
                      <ChevronRight className="size-3.5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/** Mobile nested Events menu: categories in exact order, then ordered occasions with back control. */
export function MobileEvents({
  onNavigate,
  drawerOpen = true,
  isActive = false,
}: {
  onNavigate: () => void;
  drawerOpen?: boolean;
  isActive?: boolean;
}) {
  const [level, setLevel] = useState<"closed" | "cats" | number>("closed");

  useEffect(() => {
    if (!drawerOpen) setLevel("closed");
  }, [drawerOpen]);

  const row =
    "flex min-h-[48px] w-full items-center justify-between border-b border-ivory/15 py-3 text-left text-[15.5px] text-ivory/90 transition-colors hover:text-gold";

  if (level === "closed") {
    return (
      <button
        type="button"
        onClick={() => setLevel("cats")}
        className={`group flex min-h-[54px] w-full cursor-pointer items-baseline justify-between border-b border-ivory/14 py-3 text-left transition-colors duration-300 hover:text-gold ${
          isActive ? "text-gold" : "text-ivory"
        }`}
      >
        <span className="flex items-baseline gap-4">
          <span className="t-num text-xs text-gold/75">03</span>
          <span className="font-display text-[clamp(1.65rem,6vw,2.15rem)] leading-none tracking-[-0.015em]">
            Events
          </span>
        </span>
        <ChevronRight className="size-4 text-gold opacity-75 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    );
  }

  if (level === "cats") {
    return (
      <div className="border-b border-ivory/15 pb-3 pt-1">
        <button
          type="button"
          onClick={() => setLevel("closed")}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-gold"
        >
          <ChevronLeft className="size-4" /> Back to menu
        </button>
        <div className="mt-1 pl-2 border-l border-gold/30">
          <Link to="/events" onClick={onNavigate} className={`${row} font-medium text-gold`}>
            <span>All Events Overview</span>
            <ChevronRight className="size-4" />
          </Link>
          {eventCategories.map((c, i) =>
            c.occasions.length > 0 ? (
              <button key={c.slug} type="button" onClick={() => setLevel(i)} className={row}>
                <span>
                  <span className="t-num mr-3 text-xs text-gold">{c.number}</span>
                  {c.name}
                </span>
                <ChevronRight className="size-4 text-ivory/50" />
              </button>
            ) : (
              <Link
                key={c.slug}
                to="/events/$category"
                params={{ category: c.slug }}
                onClick={onNavigate}
                className={row}
              >
                <span>
                  <span className="t-num mr-3 text-xs text-gold">{c.number}</span>
                  {c.name}
                </span>
                <ChevronRight className="size-4 text-ivory/50" />
              </Link>
            ),
          )}
        </div>
      </div>
    );
  }

  const c = eventCategories[level]!;
  return (
    <div className="border-b border-ivory/15 pb-3 pt-1">
      <button
        type="button"
        onClick={() => setLevel("cats")}
        className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-gold"
      >
        <ChevronLeft className="size-4" /> All event categories
      </button>
      <div className="mt-1 pl-2 border-l border-gold/30">
        <Link
          to="/events/$category"
          params={{ category: c.slug }}
          onClick={onNavigate}
          className={`${row} font-medium text-gold`}
        >
          <span>All {c.name}</span>
          <ChevronRight className="size-4" />
        </Link>
        {c.occasions.map((occasion) => (
          <Link
            key={occasion.slug}
            to="/events/$category/$sub"
            params={{ category: c.slug, sub: occasion.slug }}
            onClick={onNavigate}
            className={row}
          >
            <span>
              <span className="t-num mr-3 text-xs text-gold/80">{occasion.number}</span>
              {occasion.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
