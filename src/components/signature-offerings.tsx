import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HOME_OFFERINGS_SECTION, type HomeOffering } from "@/lib/home-data";

const steps = [
  { w: "18%", h: "38%" },
  { w: "14%", h: "62%" },
  { w: "24%", h: "100%" },
  { w: "12%", h: "54%" },
  { w: "32%", h: "26%" },
];

/**
 * Shared editorial accordion for Signature Offerings.
 * - One item expanded at a time; collapsed rows remain compact.
 * - Active row sizes strictly to its 6-col copy + 5-col 4:3 photo (no blank fixed-height voids).
 */
export function SignatureOfferings({ items }: { items: readonly HomeOffering[] }) {
  const [active, setActive] = useState(0);

  return (
    <section
      data-header-theme="light"
      data-signature=""
      aria-label="Signature offerings"
      className="bg-ivory pb-20 text-ink md:pb-28"
    >
      <div className="bg-ink">
        <div data-steps="" aria-hidden="true" className="editorial-grid flex h-[48px] items-end md:h-[76px]">
          {steps.map((step, index) => (
            <span
              key={index}
              className={`block bg-ivory ${index > 2 ? "max-md:hidden" : ""}`}
              style={{ width: step.w, height: step.h }}
            />
          ))}
          <span className="block h-[20%] flex-1 bg-ivory" />
        </div>
      </div>

      <div className="editorial-grid pt-14 md:pt-20">
        <div className="flex flex-col gap-4 pb-10 md:flex-row md:items-end md:justify-between md:pb-12">
          <div>
            <p className="eyebrow text-gold">{HOME_OFFERINGS_SECTION.eyebrow}</p>
            <h2 data-mask-heading="" className="display-lg mt-4">
              {HOME_OFFERINGS_SECTION.headline}
            </h2>
          </div>
          <p className="t-num text-ink/55" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>

        <div className="border-t border-ink/20" data-testid="signature-offerings-accordion">
          {items.map((item, index) => {
            const isOpen = index === active;
            const panelId = `offering-panel-${item.number}`;
            const triggerId = `offering-trigger-${item.number}`;

            return (
              <article
                key={item.title}
                data-signature-panel=""
                data-active={isOpen ? "true" : "false"}
                className={`border-b border-ink/15 transition-colors duration-300 ${
                  isOpen ? "bg-linen/55" : "bg-transparent hover:bg-linen/25"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActive(index)}
                  className="flex w-full items-center justify-between gap-6 px-3 py-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold md:px-6 md:py-6"
                >
                  <span className="flex items-baseline gap-5 md:gap-8">
                    <span
                      className={`t-num transition-colors duration-300 ${
                        isOpen ? "text-gold" : "text-ink/45"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`t-accordion transition-[color,font-size] duration-300 ${
                        isOpen
                          ? "text-[clamp(1.75rem,2.4vw,2.25rem)] text-ink"
                          : "text-ink/75"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? "border-gold text-gold"
                        : "border-ink/20 text-ink/55"
                    }`}
                  >
                    {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 items-center gap-6 px-3 pb-7 pt-1 md:px-6 md:pb-9 lg:grid-cols-12 lg:gap-10">
                      <div className="lg:col-span-6 lg:pl-12">
                        <p className="t-lead text-ink/78">{item.body}</p>
                      </div>
                      <div className="lg:col-span-5 lg:col-start-8">
                        <div className="relative aspect-[4/3] max-h-[340px] w-full overflow-hidden bg-ink/8">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            style={{ objectPosition: item.objectPosition }}
                            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                              isOpen ? "scale-100" : "scale-[1.04]"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
