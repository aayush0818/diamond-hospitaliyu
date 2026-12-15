import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { LUXURY_EASE, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { VENUES_HERO } from "@/lib/venues-data";
import { VENUES_HERO_MEDIA } from "@/lib/venues-media";

export function VenuesHero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      aria-label="Venues introduction"
      className="relative isolate flex min-h-[88svh] w-full items-end overflow-hidden bg-ink text-ivory md:min-h-[94svh]"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.img
          src={VENUES_HERO_MEDIA.src}
          alt={VENUES_HERO_MEDIA.alt}
          style={{ objectPosition: VENUES_HERO_MEDIA.objectPosition }}
          initial={prefersReducedMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.25, ease: LUXURY_EASE }}
          className="editorial-photo h-full w-full object-cover"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/46 to-ink/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/75 to-transparent"
        />
      </motion.div>

      <div className="editorial-grid relative z-10 w-full pb-12 pt-36 md:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
              className="flex items-center gap-4"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">{VENUES_HERO.eyebrow}</p>
            </motion.div>
            <MaskedEditorialLines
              as="h1"
              immediate
              delay={0.14}
              lines={VENUES_HERO.headlineLines}
              className="mt-6 font-display text-[clamp(3rem,6.2vw,6rem)] font-normal not-italic leading-[0.98] tracking-[-0.028em] text-ivory"
            />
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: LUXURY_EASE }}
            className="space-y-4 border-t border-ivory/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            {VENUES_HERO.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[15px] leading-[1.68] text-ivory/84 lg:text-[15.5px]"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45, ease: LUXURY_EASE }}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/16 pt-4 text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory/60"
        >
          <span>4 EMPANELLED VENUES · FIVE-STAR HOTELS · 7 DESTINATION CITIES</span>
          <a
            href="#empanelled-venues"
            className="group inline-flex items-center gap-2 text-gold transition-colors hover:text-ivory"
          >
            <span>{VENUES_HERO.scrollLabel}</span>
            <ArrowDown
              className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
