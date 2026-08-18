import RawSection from "../../../components/RawSection";
import privacyMod from "../../../lib/pages/privacy";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Privacy Policy | Electroz Events & Entertainment",
    description: "How Electroz Events & Entertainment collects, uses and protects the information you share with us.",
    path: "privacy-policy",
    image: content.pages.contact.hero.image,
  });
}

export default function PrivacyPolicyPage() {
  const content = getContent();
  return <RawSection html={privacyMod.build(content)} />;
}
