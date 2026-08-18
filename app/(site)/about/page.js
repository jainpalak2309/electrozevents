import RawSection from "../../../components/RawSection";
import about from "../../../lib/pages/about";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "About Us | Electroz Events & Entertainment",
    description:
      "Electroz is an experience management partner — handling strategy, planning, production, artists, vendors, logistics and on-ground execution for events across India.",
    path: "about",
    image: content.pages.about.hero.image,
  });
}

export default function AboutPage() {
  const content = getContent();
  return <RawSection html={about.build(content)} />;
}
