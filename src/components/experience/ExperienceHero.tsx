import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import {
  LUXURY_EASE,
  MagneticControl,
  MaskedEditorialLines,
} from "@/components/framer-motion-primitives";
import { experienceHero } from "@/lib/experience-data";
import { experienceMedia } from "@/lib/experience-media";

export function ExperienceHero() {
  const heroMedia = experienceMedia[experienceHero.imageKey];
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.11]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      ref={heroRef}
      id="experience-hero"
      aria-label="The Experience"
      data-header-theme="dark"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-16 pt-32 text-ivory md:pb-24 md:pt-40"
    >
      {/* Full-bleed candlelit hospitality backdrop with unified film grade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={heroMedia.src}
          alt={heroMedia.alt}
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          style={prefersReducedMotion ? undefined : { scale: bgScale, y: bgY }}
          className={`editorial-photo h-full w-full object-cover will-change-transform ${heroMedia.objectPosition ?? "object-center"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/38 to-ink/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/86 via-ink/42 to-transparent"
        />
      </div>

      {/* Cinema-poster single-plane editorial composition */}
      <div className="editorial-grid relative z-10 w-full">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="eyebrow inline-flex items-center gap-3 text-gold"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span>{experienceHero.eyebrow}</span>
            </motion.p>

            <MaskedEditorialLines
              as="h1"
              immediate
              lines={experienceHero.headlineLines}
              className="t-h1 mt-5 text-balance text-ivory"
            />
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:col-start-9 lg:pb-2">
            <motion.p
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.16, ease: LUXURY_EASE }}
              className="t-body text-ivory/82"
            >
              {experienceHero.supportingCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-8"
            >
              <MagneticControl>
                <a
                  href="#flow-of-the-event"
                  className="group inline-flex min-h-[44px] items-center gap-3 border-b border-ivory/35 pb-1.5 text-[11.5px] uppercase tracking-[0.16em] text-ivory/90 transition-colors hover:border-gold hover:text-gold"
                >
                  <span>{experienceHero.scrollLabel} to explore the six stages</span>
                  <ArrowDown className="size-3.5 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </MagneticControl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
