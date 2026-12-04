import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
        className="nav-link whitespace-nowrap"
        activeProps={{ className: "nav-link whitespace-nowrap text-gold" }}
      >
        Events
      </Link>
      <div
        className={`absolute left-0 top-full z-50 pt-5 transition-opacity duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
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
                  <span>
                    <span className="t-num mr-3 text-[11px] text-gold">{c.number}</span>
                    <span className={i === active ? "border-b border-gold pb-0.5" : ""}>
                      {c.name}
                    </span>
                  </span>
                  {c.occasions.length > 0 ? <ChevronRight className="size-3.5 shrink-0" /> : null}
                </Link>
              </li>
            ))}
          </ul>

          {cat.occasions.length > 0 ? (
            <ul className="w-72 border-l border-ivory/15 py-3">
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
            </ul>
          ) : (
            <div className="flex w-72 flex-col justify-between border-l border-ivory/15 p-6">
              <div>
                <p className="text-[11px] uppercase tracking-[.14em] text-gold">{cat.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{cat.tileDescription}</p>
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Mobile nested Events menu: categories in exact order, then ordered occasions with back control. */
export function MobileEvents({ onNavigate }: { onNavigate: () => void }) {
  const [level, setLevel] = useState<"closed" | "cats" | number>("closed");
  const row =
    "flex min-h-12 w-full items-center justify-between border-b border-ivory/15 py-3 text-left text-lg";

  if (level === "closed") {
    return (
      <button
        type="button"
        onClick={() => setLevel("cats")}
        className="flex w-full items-center justify-between border-b border-ivory/15 py-3 text-left font-display text-[clamp(2rem,9vw,3.5rem)] leading-none"
      >
        Events <ChevronRight className="size-6" />
      </button>
    );
  }

  if (level === "cats") {
    return (
      <div>
        <button
          type="button"
          onClick={() => setLevel("closed")}
          className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[.14em] text-gold"
        >
          <ChevronLeft className="size-4" /> Back
        </button>
        <Link to="/events" onClick={onNavigate} className={row}>
          All events
        </Link>
        {eventCategories.map((c, i) =>
          c.occasions.length > 0 ? (
            <button key={c.slug} type="button" onClick={() => setLevel(i)} className={row}>
              <span>
                <span className="t-num mr-3 text-xs text-gold">{c.number}</span>
                {c.name}
              </span>
              <ChevronRight className="size-4" />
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
            </Link>
          ),
        )}
      </div>
    );
  }

  const c = eventCategories[level]!;
  return (
    <div>
      <button
        type="button"
        onClick={() => setLevel("cats")}
        className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[.14em] text-gold"
      >
        <ChevronLeft className="size-4" /> Events
      </button>
      <Link
        to="/events/$category"
        params={{ category: c.slug }}
        onClick={onNavigate}
        className={`${row} text-gold`}
      >
        All {c.name}
      </Link>
      <div className="max-h-[60dvh] overflow-y-auto">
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
