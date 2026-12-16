import { EditorialDisclosure } from "@/components/editorial-controls";
import { PARTNERSHIP_REASONS, PARTNERSHIPS_SECTION } from "@/lib/venues-data";

/**
 * Compact factual explanation + accessible disclosure for empanelled venue coordination
 * across both desktop and mobile (replaces the tall 5-column desktop filler band).
 */
export function VenuesPartnershipsSection() {
  return (
    <section
      data-header-theme="dark"
      data-testid="venues-partnerships-strip"
      aria-label="Why venue partnerships matter"
      className="border-y border-ivory/10 bg-ink py-10 text-ivory lg:py-14"
    >
      <div className="editorial-grid">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-gold">{PARTNERSHIPS_SECTION.eyebrow}</p>
            <h2 className="mt-2 font-display text-[1.45rem] not-italic leading-[1.2] text-ivory lg:text-[1.75rem]">
              {PARTNERSHIPS_SECTION.headline}
            </h2>
          </div>

          <p className="text-[14px] leading-[1.6] text-ivory/74 lg:col-span-6">
            {PARTNERSHIPS_SECTION.copy}
          </p>
        </div>

        <EditorialDisclosure
          label="Why empanelled coordination matters (01–05)"
          openLabel="Hide empanelled coordination guide"
          tone="dark"
          className="mt-6"
          buttonClassName="w-full lg:w-auto"
        >
          <div className="grid grid-cols-1 divide-y divide-ivory/12 border-t border-ivory/12 lg:grid-cols-5 lg:gap-6 lg:divide-y-0 lg:pt-4">
            {PARTNERSHIP_REASONS.map((reason) => (
              <div key={reason.id} className="py-3.5 lg:border-l lg:border-ivory/12 lg:py-0 lg:pl-4 lg:first:border-l-0 lg:first:pl-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="t-num text-xs text-gold">{reason.number}</span>
                  <p className="font-display text-[1.05rem] not-italic text-ivory">
                    {reason.title}
                  </p>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ivory/72">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </EditorialDisclosure>
      </div>
    </section>
  );
}
