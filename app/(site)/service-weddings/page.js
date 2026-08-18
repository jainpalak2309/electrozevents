import RawSection from "../../../components/RawSection";
import servicesMod from "../../../lib/pages/services";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

const SLUG = "/service-weddings";

export async function generateMetadata() {
  const content = getContent();
  const service = content.services.find((s) => s.slug === SLUG);
  return pageMetadata({ title: service.seoTitle, description: service.seoDesc, path: "service-weddings", image: service.image });
}

export default function ServiceWeddingsPage() {
  const content = getContent();
  const service = content.services.find((s) => s.slug === SLUG);
  return <RawSection html={servicesMod.detail(service, content)} />;
}
