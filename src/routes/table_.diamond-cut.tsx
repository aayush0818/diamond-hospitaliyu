import { createFileRoute } from "@tanstack/react-router";
import { DiamondCutStory } from "@/components/diamond-cut-story";

export const Route = createFileRoute("/table_/diamond-cut")({
  ssr: false,
  head: () => ({ meta: [
    { title: "The Diamond Cut | Diamond Hospitality" },
    { name: "description", content: "Food, people, place, scale, service and moment — the six dimensions behind every Diamond occasion." },
    { property: "og:title", content: "The Diamond Cut | Diamond Hospitality" },
    { property: "og:description", content: "Explore the six dimensions that shape every Diamond occasion." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DiamondCutStory,
});
