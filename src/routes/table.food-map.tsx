import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/chapter-page";
import { DRIVE_PHOTOS } from "@/lib/drive-highlights";

export const Route = createFileRoute("/table/food-map")({
  head: () => ({
    meta: [
      { title: "Food Map | Diamond Hospitality" },
      {
        name: "description",
        content: "Regional kitchens and global flavours across the Diamond table.",
      },
      { property: "og:title", content: "Food Map | Diamond Hospitality" },
      { property: "og:description", content: "A table with many points of origin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ChapterPage
      eyebrow="Food Map"
      title="A table with many points of origin."
      intro="The food map follows the regional traditions and global influences behind Diamond's vegetarian range."
      image={DRIVE_PHOTOS.foodIndianDalTadka}
      chapters={[
        "Gujarat",
        "Maharashtra",
        "Sindh",
        "North India",
        "Asia",
        "Italy",
        "The Mediterranean",
      ].map((title) => ({
        title,
        body: "A chapter of the Diamond table, adapted thoughtfully for the occasion.",
      }))}
    />
  );
}
