import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LUXURY_EASE, MaskedEditorialLines } from "@/components/framer-motion-primitives";
import { menuEventMedia } from "@/lib/menu-media";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

export function MenuHero() {
  const hero = menuEventMedia.hero;
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      aria-label="The Diamond Menu"
      className="relative flex min-h-[84svh] items-end overflow-hidden bg-ink text-ivory md:min-h-[90svh]"
    >
      {/* Rich culinary backdrop with calm scroll-linked parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 overflow-hidden"
      >
        <motion.img
          {...buildResponsiveImageProps(hero.src, "hero", { eager: true, fetchPriority: "high" })}
          alt={hero.alt}
          initial={prefersReducedMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 1.25, ease: LUXURY_EASE }}
          className={`editorial-photo h-full w-full object-cover ${hero.objectPosition ?? "object-center"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/52 to-ink/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent"
        />
      </motion.div>

      <div className="editorial-grid relative z-10 w-full pb-14 pt-40 md:pb-20">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
              className="flex items-center gap-4"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <p className="eyebrow text-gold">The Diamond Menu</p>
            </motion.div>

            <MaskedEditorialLines
              as="h1"
              immediate
              delay={0.14}
              lines={["Pure vegetarian craft.", "Unbound by cuisine."]}
              className="mt-6 font-display text-[clamp(2.9rem,6vw,5.75rem)] font-normal not-italic leading-[0.98] tracking-[-0.028em] text-ivory"
            />
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: LUXURY_EASE }}
            className="border-t border-ivory/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <p className="t-body max-w-[38ch] text-ivory/86">
              Eleven thematic worlds, ten cuisines, and live kitchens — composed from scratch for
              every gathering.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
