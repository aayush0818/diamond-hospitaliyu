import { EditorialDisclosure } from "@/components/editorial-controls";
import { LuxuryStagger, LuxuryStaggerItem } from "@/components/framer-motion-primitives";
import { PARTNERSHIP_REASONS, PARTNERSHIPS_SECTION } from "@/lib/venues-data";

export function VenuesPartnershipsSection() {
  return (
    <section
      data-header-theme="dark"
      data-testid="venues-partnerships-strip"
      aria-label="Why venue partnerships matter"
      className="border-y border-ivory/10 bg-ink py-10 text-ivory lg:py-20"
    >
      <div className="editorial-grid">
        {/* Mobile (< lg): Calm summary + accessible disclosure for 5 operational benefits */}
        <div className="lg:hidden">
          <p className="eyebrow text-gold">{PARTNERSHIPS_SECTION.eyebrow}</p>
          <p className="mt-2 font-display text-[1.4rem] not-italic leading-[1.2] text-ivory">
            {PARTNERSHIPS_SECTION.headline}
          </p>

          <EditorialDisclosure
            label="Why empanelled coordination matters (01–05)"
            openLabel="Hide empanelled coordination guide"
            tone="dark"
            className="mt-4"
            buttonClassName="w-full"
          >
            <div className="divide-y divide-ivory/12 border-t border-ivory/12">
              {PARTNERSHIP_REASONS.map((reason) => (
                <div key={reason.id} className="py-3.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="t-num text-xs text-gold">{reason.number}</span>
                    <p className="font-display text-[1.05rem] not-italic text-ivory">
                      {reason.title}
                    </p>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-ivory/70">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </EditorialDisclosure>
        </div>

        {/* Desktop (>= lg): 5-column architectural strip */}
        <LuxuryStagger
          staggerDelay={0.07}
          className="hidden grid-cols-1 divide-y divide-ivory/12 md:divide-y-0 lg:grid lg:grid-cols-5 lg:divide-x lg:divide-ivory/12"
        >
          {PARTNERSHIP_REASONS.map((reason, idx) => (
            <LuxuryStaggerItem
              key={reason.id}
              className={`py-4 ${
                idx === 0
                  ? "lg:pl-0 lg:pr-6"
                  : idx === PARTNERSHIP_REASONS.length - 1
                    ? "lg:pl-6 lg:pr-0"
                    : "lg:px-6"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-[32px] leading-none text-gold/85 tabular-nums">
                  {reason.number}
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-ivory/18" />
              </div>

              <p className="eyebrow mt-5 text-gold/80">{reason.eyebrow}</p>
              <p className="mt-2 font-display text-[22px] not-italic leading-[1.2] text-ivory">
                {reason.title}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.64] text-ivory/68">
                {reason.description}
              </p>
            </LuxuryStaggerItem>
          ))}
        </LuxuryStagger>
      </div>
    </section>
  );
}
