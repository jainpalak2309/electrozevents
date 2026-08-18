import RawSection from "../../../components/RawSection";
import servicesMod from "../../../lib/pages/services";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Services | Corporate, Weddings, Artists & Concerts | Electroz",
    description:
      "Explore Electroz's event management services — corporate events, wedding events, artist management, and music events & concerts — all managed end-to-end.",
    path: "services",
    image: content.pages.services.hero.image,
  });
}

export default function ServicesPage() {
  const content = getContent();
  return <RawSection html={servicesMod.overview(content)} />;
}
