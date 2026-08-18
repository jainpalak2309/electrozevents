import RawSection from "../../../components/RawSection";
import termsMod from "../../../lib/pages/terms";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Terms of Use | Electroz Events & Entertainment",
    description: "The terms governing your access to and use of the Electroz Events & Entertainment website.",
    path: "terms",
    image: content.pages.contact.hero.image,
  });
}

export default function TermsPage() {
  const content = getContent();
  return <RawSection html={termsMod.build(content)} />;
}
