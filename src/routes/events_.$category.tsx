import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { EventUnifiedTemplate } from "@/components/events/EventUnifiedTemplate";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getCategoryBySlug, resolveLegacyCategoryRedirect } from "@/lib/events-data";
import { buildCategoryTemplateProps } from "@/lib/events-template-model";

export const Route = createFileRoute("/events_/$category")({
  beforeLoad: ({ params }) => {
    const target = resolveLegacyCategoryRedirect(params.category);
    if (target) {
      throw redirect({
        to: "/events/$category",
        params: { category: "destinations" },
        replace: true,
      });
    }
  },
  loader: ({ params }) => {
    const category = getCategoryBySlug(params.category);
    if (!category) throw notFound();
    return { slug: category.slug };
  },
  head: ({ loaderData }) => {
    const category = loaderData ? getCategoryBySlug(loaderData.slug) : null;
    if (!category) {
      return {
        meta: [
          { title: "Unavailable | Diamond Hospitality" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${category.name} | Events | Diamond Hospitality`;
    const description = category.tileDescription;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: category.heroLines.join(" ") },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#161915] px-6 text-center text-[#FAF8F3]">
      <p className="eyebrow text-[#C1984C]">Events</p>
      <p className="font-display text-4xl">Event category not found.</p>
      <Link
        to="/events"
        className="border-b border-[#C1984C] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C1984C]"
      >
        Explore all events
      </Link>
    </main>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useLoaderData();
  const category = getCategoryBySlug(slug)!;

  return (
    <main className="overflow-x-clip bg-[#FAF8F3] text-[#252A23]">
      <SiteHeader light />
      <EventUnifiedTemplate key={category.slug} data={buildCategoryTemplateProps(category)} />
      <SiteFooter />
    </main>
  );
}
