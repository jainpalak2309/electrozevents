import RawSection from "../../../components/RawSection";
import experiencesMod from "../../../lib/pages/experiences";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Our Approach | Experiences | Electroz Events & Entertainment",
    description:
      "How Electroz manages every moving part of an event — from strategy and creative direction to production, hospitality, logistics and on-ground execution.",
    path: "experiences",
    image: content.pages.experiences.hero.image,
  });
}

export default function ExperiencesPage() {
  const content = getContent();
  return <RawSection html={experiencesMod.build(content)} />;
}
