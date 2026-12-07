import { Heading } from "@/components/internal";
import {
  communityIntro,
  communityMoments,
  communityMomentsIntro,
  communityOrganisations,
  communityOrganisationsIntro,
} from "@/lib/house-story";

export function HouseCommunity() {
  return (
    <div data-house-community="">
      {/* PART A: THE INTRODUCTION (Deep Charcoal, ~340-390px) */}
      <section
        data-header-theme="dark"
        data-community-intro=""
        className="border-t border-[#FAF8F3]/12 bg-[#161915] py-20 text-[#FAF8F3] md:py-24"
      >
        <div className="editorial-grid grid min-h-[210px] items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C1984C]">{communityIntro.eyebrow}</p>
            <Heading className="mt-5 text-[#FAF8F3]" lines={[...communityIntro.headlineLines]} />
          </div>
          <div className="border-t border-[#C1984C]/60 pt-6 lg:col-span-4 lg:col-start-9">
            <div className="space-y-4">
              {communityIntro.paragraphs.map((paragraph) => (
                <p key={paragraph} data-reveal="" className="t-body text-[#FAF8F3]/80">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PART B: MOMENTS OF CONTRIBUTION (Paper, 4 horizontal editorial entries) */}
      <section
        data-header-theme="light"
        data-community-moments=""
        className="bg-[#F4F0E8] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#9E7832]">{communityMomentsIntro.eyebrow}</p>
              <Heading className="mt-5 text-[#252A23]" lines={[communityMomentsIntro.headline]} />
            </div>
            <p data-reveal="" className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              {communityMomentsIntro.copy}
            </p>
          </div>

          <ol className="border-t border-[#252A23]/18">
            {communityMoments.map((moment) => (
              <li
                key={moment.index}
                data-community-entry={moment.index}
                className={`relative border-b border-[#252A23]/15 transition-colors ${
                  moment.featured
                    ? "bg-[#FAF8F3]/75 px-5 py-10 sm:px-8 md:py-14 lg:-mx-6 lg:px-6"
                    : "py-9 md:py-11"
                }`}
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
                  {/* Left 2 Columns: Large Ochre Date / Year */}
                  <div className="overflow-hidden lg:col-span-2">
                    <p
                      data-community-date=""
                      className={`font-display leading-[1.04] tracking-[-0.025em] tabular-nums ${
                        moment.featured
                          ? "text-[clamp(1.75rem,2.2vw,2.35rem)] text-[#7A382B]"
                          : "text-[clamp(1.85rem,2.4vw,2.5rem)] text-[#9E7832]"
                      }`}
                    >
                      <span className="block">{moment.date}</span>
                      {moment.dateSecondary ? (
                        <span className="block">{moment.dateSecondary}</span>
                      ) : null}
                    </p>
                    <p className="t-num mt-2 text-[#4A5046]/65">{moment.index} / 04</p>
                  </div>

                  {/* Middle 4 Columns: Event Category, Display Serif Title & Confirmed Figure */}
                  <div className="lg:col-span-4">
                    <p
                      className={`eyebrow ${moment.featured ? "text-[#7A382B]" : "text-[#9E7832]"}`}
                    >
                      {moment.category}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.55rem,1.95vw,2.05rem)] font-normal leading-[1.14] tracking-[-0.022em] text-[#252A23]">
                      {moment.headline}
                    </h3>
                    {moment.callout ? (
                      <p className="mt-4 inline-flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9E7832] tabular-nums">
                        <span aria-hidden="true" className="h-px w-5 bg-[#C1984C]" />
                        <span>{moment.callout}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Right 6 Columns: Supporting Narrative */}
                  <div className="space-y-3.5 lg:col-span-6 lg:pt-5">
                    {moment.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="t-body text-[#4A5046]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PART C: COMMUNITY ORGANISATIONS (3x3 Editorial Index — all 9 exact names) */}
      <section
        data-header-theme="light"
        data-community-orgs=""
        className="border-t border-[#252A23]/12 bg-[#EDE6D8] py-20 text-[#252A23] md:py-28"
      >
        <div className="editorial-grid">
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#9E7832]">{communityOrganisationsIntro.eyebrow}</p>
              <Heading
                className="mt-5 text-[#252A23]"
                lines={[communityOrganisationsIntro.headline]}
              />
            </div>
            <p data-reveal="" className="t-body text-[#4A5046] lg:col-span-4 lg:col-start-9">
              {communityOrganisationsIntro.copy}
            </p>
          </div>

          {/* 3-column x 3-row hairline-ruled editorial directory */}
          <ol
            data-community-org-grid=""
            className="grid grid-cols-1 border-t border-[#252A23]/18 sm:grid-cols-2 lg:grid-cols-3"
          >
            {communityOrganisations.map((org, idx) => {
              const colRightDesktop = (idx + 1) % 3 !== 0;
              const colRightTablet = (idx + 1) % 2 !== 0;
              return (
                <li
                  key={`${org.index}-${org.name}-${org.location ?? ""}`}
                  data-community-org={org.index}
                  className={`flex flex-col justify-between border-b border-[#252A23]/15 py-8 pr-6 transition-colors sm:py-9 ${
                    colRightTablet ? "sm:border-r sm:border-[#252A23]/12" : "sm:pl-7"
                  } ${
                    colRightDesktop ? "lg:border-r lg:border-[#252A23]/12" : "lg:border-r-0"
                  } ${idx % 3 === 0 ? "lg:pl-0" : "lg:pl-8"}`}
                >
                  <span className="t-num tracking-[0.14em] text-[#9E7832]">{org.index}</span>
                  <div className="mt-4">
                    <h3 className="font-display text-[clamp(1.35rem,1.65vw,1.7rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#252A23]">
                      {org.name}
                    </h3>
                    {org.location ? (
                      <p className="t-caption mt-2 uppercase tracking-[0.1em] text-[#4A5046]">
                        {org.location}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
