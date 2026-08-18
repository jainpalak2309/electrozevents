import RawSection from "../../components/RawSection";
import home from "../../lib/pages/home";
import { pageMetadata, SITE_URL } from "../../lib/site";
import { getContent } from "../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Electroz Events & Entertainment | Event Management Company",
    description:
      "Electroz is an end-to-end event & entertainment management company — corporate events, weddings, artist management, music events & concerts, and sports events (T20 cricket, women's cricket, box cricket). You bring the vision. We manage the rest.",
    path: "",
    image: content.pages.home.hero.images[0],
  });
}

export default function HomePage() {
  const content = getContent();
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "EventPlanningBusiness",
    name: content.settings.siteFull,
    url: SITE_URL,
    description:
      "End-to-end event and entertainment management company handling corporate events, weddings, artist management, music events & concerts, and sports events including T20 cricket, women's cricket and box cricket.",
    areaServed: "IN",
    sameAs: [],
  };

  return (
    <>
      <RawSection html={home.build(content)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
    </>
  );
}
