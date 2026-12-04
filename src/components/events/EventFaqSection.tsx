import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Heading } from "@/components/internal";
import type { EventFaqItem } from "@/lib/events-data";

export function EventFaqSection({
  eyebrow = "QUESTIONS",
  headline = "A few things worth knowing.",
  items,
  surface = "softwhite",
}: {
  eyebrow?: string;
  headline?: string;
  items: readonly EventFaqItem[];
  surface?: "paper" | "softwhite";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const bgClass = surface === "paper" ? "bg-[#F4F0E8]" : "bg-[#FAF8F3]";

  return (
    <section data-header-theme="light" className={`${bgClass} py-20 text-[#252A23] md:py-28`}>
      <div className="editorial-grid grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-[#7A382B]">{eyebrow}</p>
          <Heading className="mt-4 text-[#252A23]" lines={[headline]} />
        </div>

        <div className="border-t border-[#252A23]/15 lg:col-span-7 lg:col-start-6">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-faq-panel-${index}`;
            const buttonId = `${baseId}-faq-btn-${index}`;

            return (
              <div key={item.question} className="border-b border-[#252A23]/15">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7832]"
                >
                  <span className="flex items-baseline gap-4 pr-2">
                    <span className="t-num shrink-0 text-[#9E7832]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl leading-snug text-[#252A23] transition-colors group-hover:text-[#7A382B] md:text-2xl">
                      {item.question}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-9 shrink-0 items-center justify-center border transition-colors duration-200 ${
                      isOpen
                        ? "border-[#9E7832] bg-[#9E7832] text-[#FAF8F3]"
                        : "border-[#252A23]/20 text-[#4A5046] group-hover:border-[#9E7832] group-hover:text-[#9E7832]"
                    }`}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>

                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="menu-text-enter pb-6 pl-8 pr-4 md:pl-10"
                  >
                    <p className="t-body text-[#4A5046]">{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
