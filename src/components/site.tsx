import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import logo from "@/assets/diamond-hospitality-logo.png.asset.json";
import { LuxuryReveal } from "@/components/framer-motion-primitives";
import { LetterHover, Reveal, SplitReveal } from "@/components/motion";
import { Navigation13 } from "@/components/navigation-13";
import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/asset-url";

export function SiteHeader({ light = false }: { light?: boolean }) {
  return <Navigation13 light={light} />;
}

const footerDiscover = [
  ["The House", "/house"],
  ["Menu", "/menu"],
  ["Events", "/events"],
  ["The Experience", "/diamond-experience"],
] as const;

const footerExplore = [
  ["Venues", "/venues"],
  ["Gallery", "/gallery"],
  ["Diamond Sweets", "/sweets"],
] as const;

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-ivory/12 bg-ink text-ivory">
      <div className="editorial-grid pb-12 pt-20 md:pb-14 md:pt-24">
        <LuxuryReveal y={18} className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand Signature: 4 columns */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Diamond Hospitality home" className="inline-block">
              <img
                src={assetUrl(logo.url)}
                alt="Diamond Hospitality"
                className="h-14 w-auto object-contain md:h-16"
              />
            </Link>
            <p className="font-display mt-6 max-w-[20ch] text-2xl leading-snug text-ivory/92 md:text-[1.75rem]">
              Food, people and the details that bring them together.
            </p>
            <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold/90">
              Mumbai, India · Est. 1979
            </p>
          </div>

          {/* Four Navigation Groups: 8 columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            <nav aria-label="Discover">
              <p className="eyebrow text-gold">Discover</p>
              <ul className="mt-5 space-y-3">
                {footerDiscover.map(([label, to]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-block text-[14px] leading-6 text-ivory/78 transition-colors duration-200 hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Explore">
              <p className="eyebrow text-gold">Explore</p>
              <ul className="mt-5 space-y-3">
                {footerExplore.map(([label, to]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-block text-[14px] leading-6 text-ivory/78 transition-colors duration-200 hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Plan">
              <p className="eyebrow text-gold">Plan</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link
                    to="/contact"
                    className="inline-block text-[14px] leading-6 text-ivory/78 transition-colors duration-200 hover:text-gold"
                  >
                    Plan Your Event
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    search={{ occasion: "Proposal request" }}
                    className="inline-block text-[14px] leading-6 text-ivory/78 transition-colors duration-200 hover:text-gold"
                  >
                    Request a Proposal
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-block text-[14px] leading-6 text-ivory/78 transition-colors duration-200 hover:text-gold"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <div aria-label="Connect">
              <p className="eyebrow text-gold">Connect</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 text-[14px] leading-6 text-ivory/88 transition-colors duration-200 hover:text-gold"
                  >
                    <span>Begin a Conversation</span>
                    <ArrowRight className="size-3.5 text-gold transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              </ul>
              <p className="mt-4 text-[13px] leading-relaxed text-ivory/52">
                Private consultations across Mumbai and destination venues.
              </p>
            </div>
          </div>
        </LuxuryReveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-ivory/12 pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] tracking-[0.04em] text-ivory/55">
            <span>© 2026 Diamond Hospitality</span>
            <span aria-hidden="true" className="hidden text-ivory/25 sm:inline">
              ·
            </span>
            <span>Pure Vegetarian Culinary Craft</span>
          </div>
          <img
            src={assetUrl(logo.url)}
            alt=""
            aria-hidden="true"
            className="h-8 w-auto object-contain opacity-75"
          />
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-ink px-5 pb-16 pt-32 text-ivory md:px-8 md:pb-24">
      <img
        src={image}
        alt=""
        data-parallax=""
        className="editorial-photo absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/65" />
      <div className="relative mx-auto w-full max-w-[1500px]">
        <p className="eyebrow mb-7 text-gold" data-reveal="">
          {eyebrow}
        </p>
        <SplitReveal as="h1" className="display-xl block max-w-6xl text-[clamp(3.4rem,10vw,9rem)]">
          {title}
        </SplitReveal>
        {children && (
          <Reveal className="mt-9 max-w-xl text-base leading-7 text-ivory/80">{children}</Reveal>
        )}
      </div>
    </section>
  );
}

export function GoldLink({
  to,
  children,
}: {
  to:
    | "/menu"
    | "/contact"
    | "/house"
    | "/table"
    | "/events"
    | "/diamond-experience"
    | "/gallery"
    | "/venues"
    | "/sweets";
  children: ReactNode;
}) {
  return (
    <Button
      asChild
      variant="ghost"
      className="h-auto rounded-none border-b border-gold/70 px-0 py-2 text-[10px] uppercase tracking-[0.16em] text-gold shadow-none transition-[border-color,color] hover:bg-transparent hover:text-ivory"
    >
      <Link to={to}>
        {typeof children === "string" ? <LetterHover>{children}</LetterHover> : children}
        <ArrowRight />
      </Link>
    </Button>
  );
}
