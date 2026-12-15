import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { LUXURY_EASE, LuxuryReveal } from "@/components/framer-motion-primitives";
import type { EventFaqItem } from "@/lib/events-data";

export function EventFaqSection({
  eyebrow = "FREQUENTLY ASKED",
  headline = "Questions guests often ask first.",
  items,
  surface = "paper",
}: {
  eyebrow?: string;
  headline?: string;
  items: readonly EventFaqItem[];
  surface?: "paper" | "softwhite";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const bgClass = surface === "softwhite" ? "bg-[#FAF8F3]" : "bg-[#F4F0E8]";

  return (
    <section data-header-theme="light" className={`${bgClass} py-20 text-[#252A23] md:py-28`}>
      <div className="editorial-grid grid gap-10 lg:grid-cols-12 lg:gap-12">
        <LuxuryReveal className="lg:col-span-4">
          <p className="eyebrow text-[#9E7832]">{eyebrow}</p>
          <h2 className="t-h2 mt-3 text-balance text-[#252A23]">{headline}</h2>
        </LuxuryReveal>

        <div className="border-t border-[#252A23]/14 lg:col-span-8">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-[#252A23]/14">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-[#7A382B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1984C]"
                >
                  <span className="font-display text-lg font-medium leading-snug text-[#252A23] md:text-xl">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="flex size-8 shrink-0 items-center justify-center text-[#9E7832]"
                  >
                    <Plus className="size-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key={`${item.question}-answer`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="t-body max-w-2xl pb-6 pr-8 text-[#4A5046]">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
