import { Compass, Handshake, LayoutGrid, ShieldCheck, Sparkles } from "lucide-react";
import {
  PARTNERSHIP_REASONS,
  PARTNERSHIPS_SECTION,
  type PartnershipIconKey,
} from "@/lib/venues-data";

function PartnershipIcon({ icon }: { icon: PartnershipIconKey }) {
  const cls = "size-[18px] stroke-[1.5] text-[#9E7832]";
  switch (icon) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "handshake":
      return <Handshake className={cls} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "layout-grid":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function VenuesPartnershipsSection() {
  return (
    <section
      aria-labelledby="venue-partnerships-heading"
      className="border-t border-[#252A23]/10 bg-[#FAF8F3] py-20 text-[#252A23] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-16 xl:px-20">
        <header className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7832]">{PARTNERSHIPS_SECTION.eyebrow}</p>
            <h2 id="venue-partnerships-heading" className="mt-4 leading-[1.08] text-[#161915]">
              {PARTNERSHIPS_SECTION.headline}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[16px] leading-[1.62] text-[#4A5046]">{PARTNERSHIPS_SECTION.copy}</p>
          </div>
        </header>

        {/* Five equal horizontal columns on desktop with thin vertical dividers */}
        <ol className="mt-14 grid grid-cols-1 divide-y divide-[#252A23]/12 border-t border-[#252A23]/14 md:grid-cols-2 md:divide-y-0 lg:grid-cols-5 lg:divide-x lg:divide-[#252A23]/12">
          {PARTNERSHIP_REASONS.map((reason, idx) => (
            <li
              key={reason.id}
              className={`py-7 md:border-b md:border-[#252A23]/12 md:px-6 lg:border-b-0 lg:py-8 ${
                idx === 0
                  ? "md:pl-0 lg:pl-0 lg:pr-6"
                  : idx === PARTNERSHIP_REASONS.length - 1
                    ? "lg:pl-6 lg:pr-0"
                    : "lg:px-6"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-[28px] leading-none text-[#252A23]/28 tabular-nums">
                  {reason.number}
                </span>
                <PartnershipIcon icon={reason.icon} />
              </div>

              <p className="eyebrow mt-6 text-[#9E7832]">{reason.eyebrow}</p>
              <p className="mt-2 font-display text-[22px] leading-[1.2] text-[#161915]">
                {reason.title}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.58] text-[#4A5046]">
                {reason.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
