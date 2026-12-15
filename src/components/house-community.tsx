import { LuxuryReveal, LuxuryStagger, LuxuryStaggerItem } from "@/components/framer-motion-primitives";
import { Heading } from "@/components/internal";
import {
  communityGatheringsGroup,
  communityIntro,
  communityMoments,
  communityOrganisations,
  communityOrganisationsIntro,
  communityReliefGroup,
  type CommunityMoment,
} from "@/lib/house-story";
import { buildResponsiveImageProps } from "@/lib/responsive-image";

/**
 * Community & CSR — Redesigned two-chapter architectural monograph:
 *  1. Obsidian Civic Relief showcase (Kutch 2001 & Mumbai Police 2025)
 *  2. Warm Limestone Sacred Gatherings split + airy Samaj & Community roster
 */
export function HouseCommunity() {
  const reliefMoments = communityMoments.filter((m) => m.group === "relief");
  const gatheringMoments = communityMoments.filter((m) => m.group === "gathering");

  return (
    <div data-house-community="">
      {/* CHAPTER 1: PUBLIC SERVICE & CIVIC RELIEF (Unified Obsidian Canvas) */}
      <section
        data-header-theme="dark"
        data-community-intro=""
        data-community-relief=""
        className="border-t border-ivory/10 bg-ink py-20 text-ivory md:py-28 lg:py-32"
      >
        <div className="editorial-grid">
          <LuxuryReveal className="grid gap-8 border-b border-ivory/12 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
                <p className="eyebrow text-gold">{communityIntro.eyebrow}</p>
              </div>
              <Heading
                className="mt-5 text-ivory"
                animate={false}
                lines={[...communityIntro.headlineLines]}
              />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="t-lead text-ivory/76">{communityIntro.paragraphs[0]}</p>
            </div>
          </LuxuryReveal>

          {/* Relief Sub-header */}
          <div className="mt-12 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mt-16">
            <div>
              <p className="eyebrow text-[#D8A58A]">{communityReliefGroup.eyebrow}</p>
              <h3 className="mt-2.5 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] font-normal leading-[1.1] text-ivory">
                {communityReliefGroup.headline}
              </h3>
            </div>
            <p className="t-body max-w-md text-ivory/60">{communityReliefGroup.summary}</p>
          </div>

          {/* 2 Sculptural Relief Cards */}
          <LuxuryStagger className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {reliefMoments.map((moment) => (
              <LuxuryStaggerItem key={moment.index}>
                <ReliefMonographCard moment={moment} />
              </LuxuryStaggerItem>
            ))}
          </LuxuryStagger>
        </div>
      </section>

      {/* CHAPTER 2: COMMUNITY GATHERINGS + ORGANISATIONS ROSTER (Warm Limestone Canvas) */}
      <section
        data-header-theme="light"
        data-community-gatherings=""
        data-community-orgs=""
        className="border-t border-ink/10 bg-ivory py-20 text-ink md:py-28 lg:py-32"
      >
        <div className="editorial-grid">
          {/* Sacred & Community Gatherings Split */}
          <LuxuryReveal className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3.5">
                <span aria-hidden="true" className="h-px w-8 bg-antique-gold" />
                <p className="eyebrow text-antique-gold">{communityGatheringsGroup.eyebrow}</p>
              </div>
              <h3 className="mt-4 font-display text-[clamp(2rem,3vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink">
                {communityGatheringsGroup.headline}
              </h3>
              <p className="t-body mt-4 text-ink/68">{communityGatheringsGroup.summary}</p>

              <figure className="group m-0 mt-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <img
                    {...buildResponsiveImageProps(communityGatheringsGroup.image.src, "card")}
                    alt={communityGatheringsGroup.image.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="editorial-photo h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </figure>
            </div>

            <ol className="space-y-6 lg:col-span-6">
              {gatheringMoments.map((moment) => (
                <GatheringMonographCard key={moment.index} moment={moment} />
              ))}
            </ol>
          </LuxuryReveal>

          {/* Architectural Divider into Community Organisations Directory */}
          <div className="mt-20 border-t border-ink/12 pt-16 lg:mt-24 lg:pt-20">
            <LuxuryReveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="eyebrow text-antique-gold">{communityOrganisationsIntro.eyebrow}</p>
                <h3 className="mt-3 font-display text-[clamp(1.85rem,2.6vw,2.6rem)] font-normal leading-[1.1] text-ink">
                  {communityOrganisationsIntro.headline}
                </h3>
              </div>
              <p className="t-body text-ink/65 lg:col-span-5 lg:col-start-8">
                {communityOrganisationsIntro.copy}
              </p>
            </LuxuryReveal>

            <ol
              data-community-org-grid=""
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            >
              {communityOrganisations.map((org) => (
                <li
                  key={`${org.index}-${org.name}-${org.location ?? ""}`}
                  data-community-org={org.index}
                  className="group flex items-start justify-between gap-4 border border-ink/10 bg-[#FAF8F3] px-6 py-5 transition-colors duration-300 hover:border-antique-gold/45"
                >
                  <div className="min-w-0">
                    <p className="font-display text-[1.28rem] font-medium leading-[1.25] tracking-[-0.012em] text-ink">
                      {org.name}
                    </p>
                    {org.location ? (
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/55">
                        {org.location}
                      </p>
                    ) : null}
                  </div>
                  <span className="t-num shrink-0 pt-1 text-[11px] tracking-[0.14em] text-antique-gold/85">
                    {org.index}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

function ReliefMonographCard({ moment }: { moment: CommunityMoment }) {
  return (
    <article
      data-community-entry={moment.index}
      data-community-group="relief"
      className="flex h-full flex-col justify-between border border-ivory/12 bg-ivory/[0.03] p-8 transition-colors duration-500 hover:border-gold/35 md:p-10"
    >
      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-ivory/10 pb-5">
          <p
            data-community-date=""
            className="font-display text-[clamp(2rem,2.8vw,2.75rem)] leading-none tracking-[-0.025em] text-gold tabular-nums"
          >
            {moment.date}
            {moment.dateSecondary ? (
              <span className="ml-2 text-base text-ivory/55">{moment.dateSecondary}</span>
            ) : null}
          </p>
          <p className="eyebrow text-ivory/50">{moment.category}</p>
        </div>

        <h4 className="mt-6 font-display text-[clamp(1.6rem,2.1vw,2rem)] font-normal leading-[1.15] text-ivory">
          {moment.title}
        </h4>

        <div className="mt-4 space-y-3">
          {moment.paragraphs.map((paragraph) => (
            <p key={paragraph} className="t-body text-ivory/74">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {moment.figure ? (
        <div className="mt-8 border-t border-ivory/10 pt-5">
          <p className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-gold tabular-nums">
            {moment.figure}
          </p>
          {moment.confirmationNote ? (
            <p className="t-caption mt-1.5 text-ivory/50">{moment.confirmationNote}</p>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function GatheringMonographCard({ moment }: { moment: CommunityMoment }) {
  return (
    <li
      data-community-entry={moment.index}
      data-community-group="gathering"
      className="border border-ink/12 bg-[#FAF8F3] p-7 transition-colors duration-300 hover:border-antique-gold/40 md:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/10 pb-4">
        <p
          data-community-date=""
          className="font-display text-[clamp(1.7rem,2.2vw,2.2rem)] leading-none tracking-[-0.02em] text-antique-gold tabular-nums"
        >
          {moment.date}
        </p>
        <p className="eyebrow text-ink/55">{moment.category}</p>
      </div>

      <h4 className="mt-5 font-display text-[clamp(1.5rem,1.9vw,1.85rem)] font-medium leading-[1.16] text-ink">
        {moment.title}
      </h4>

      <div className="mt-3 space-y-2.5">
        {moment.paragraphs.map((paragraph) => (
          <p key={paragraph} className="t-body text-ink/72">
            {paragraph}
          </p>
        ))}
      </div>

      {moment.figure ? (
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/10 pt-4">
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-antique-gold tabular-nums">
            {moment.figure}
          </p>
          {moment.confirmationNote ? (
            <p className="t-caption text-ink/55">{moment.confirmationNote}</p>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
