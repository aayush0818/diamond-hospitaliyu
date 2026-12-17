import { LuxuryStagger, LuxuryStaggerItem } from "@/components/framer-motion-primitives";
import { PARTNERSHIP_REASONS } from "@/lib/venues-data";

export function VenuesPartnershipsSection() {
  return (
    <section
      data-header-theme="dark"
      data-testid="venues-partnerships-strip"
      aria-label="Why venue partnerships matter"
      className="border-y border-ivory/10 bg-ink py-14 text-ivory lg:py-20"
    >
      <div className="editorial-grid">
        <LuxuryStagger
          staggerDelay={0.07}
          className="grid grid-cols-1 divide-y divide-ivory/12 md:grid-cols-2 md:divide-y-0 lg:grid-cols-5 lg:divide-x lg:divide-ivory/12"
        >
          {PARTNERSHIP_REASONS.map((reason, idx) => (
            <LuxuryStaggerItem
              key={reason.id}
              className={`py-7 md:border-b md:border-ivory/12 md:px-6 lg:border-b-0 lg:py-4 ${
                idx === 0
                  ? "md:pl-0 lg:pl-0 lg:pr-6"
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
