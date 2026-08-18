import RawSection from "../../../components/RawSection";
import workMod from "../../../lib/pages/work";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Our Work | Event Portfolio | Electroz Events & Entertainment",
    description:
      "A portfolio of corporate events, weddings, artist bookings and concerts planned, produced and executed end-to-end by Electroz.",
    path: "work",
    image: content.pages.work.hero.image,
  });
}

export default function WorkPage() {
  const content = getContent();
  return <RawSection html={workMod.build(content)} />;
}
