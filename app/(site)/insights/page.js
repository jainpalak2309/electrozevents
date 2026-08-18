import RawSection from "../../../components/RawSection";
import insightsMod from "../../../lib/pages/insights";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Insights | Electroz Events & Entertainment",
    description:
      "Notes from the field on event strategy, production and live event management from the Electroz team.",
    path: "insights",
    image: content.pages.insights.hero.image,
  });
}

export default function InsightsPage() {
  const content = getContent();
  return <RawSection html={insightsMod.build(content)} />;
}
