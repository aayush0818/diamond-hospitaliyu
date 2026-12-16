import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { EventUnifiedTemplate } from "@/components/events/EventUnifiedTemplate";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getOccasionBySlug, resolveLegacySubRedirect } from "@/lib/events-data";
import { buildOccasionTemplateProps } from "@/lib/events-template-model";

export const Route = createFileRoute("/events_/$category_/$sub")({
  beforeLoad: ({ params }) => {
    const legacyTarget = resolveLegacySubRedirect(params.category, params.sub);
    if (legacyTarget) {
      const parts = legacyTarget.split("/").filter(Boolean);
      if (parts.length === 2) {
        throw redirect({
          to: "/events/$category",
          params: { category: parts[1]! },
          replace: true,
        });
      }
      if (parts.length === 3) {
        throw redirect({
          to: "/events/$category/$sub",
          params: { category: parts[1]!, sub: parts[2]! },
          replace: true,
        });
      }
    }
  },
  loader: ({ params }) => {
    const found = getOccasionBySlug(params.category, params.sub);
    if (!found) throw notFound();
    return {
      categorySlug: found.category.slug,
      occasionSlug: found.occasion.slug,
    };
  },
  head: ({ loaderData }) => {
    const found = loaderData
      ? getOccasionBySlug(loaderData.categorySlug, loaderData.occasionSlug)
      : null;
    if (!found) {
      return {
        meta: [
          { title: "Unavailable | Diamond Hospitality" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${found.occasion.title} | ${found.category.name} | Diamond Hospitality`;
    const description = found.occasion.heroParagraphs[0];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: found.occasion.heroHeadline },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="internal-page flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center text-ivory">
      <p className="eyebrow text-gold">Events</p>
      <p className="font-display text-4xl">Occasion not found.</p>
      <Link
        to="/events"
        className="border-b border-gold pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
      >
        Explore all events
      </Link>
    </main>
  ),
  errorComponent: () => (
    <main className="internal-page flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center text-ivory">
      <p className="font-display text-3xl">Something went wrong.</p>
      <Link
        to="/events"
        className="border-b border-gold pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
      >
        Back to events
      </Link>
    </main>
  ),
  component: SubEventPage,
});

function SubEventPage() {
  const { categorySlug, occasionSlug } = Route.useLoaderData();
  const found = getOccasionBySlug(categorySlug, occasionSlug)!;

  return (
    <main className="internal-page overflow-x-clip bg-ivory text-ink">
      <SiteHeader internal light />
      <EventUnifiedTemplate
        key={`${found.category.slug}/${found.occasion.slug}`}
        categorySlug={found.category.slug}
        occasionSlug={found.occasion.slug}
        occasionTitle={found.occasion.title}
        data={buildOccasionTemplateProps(found.category, found.occasion)}
      />
      <SiteFooter internal />
    </main>
  );
}
