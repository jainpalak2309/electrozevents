import RawSection from "../../../components/RawSection";
import artistsMod from "../../../lib/pages/artists";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Artists & Talent | Artist Booking | Electroz Events & Entertainment",
    description:
      "Book singers, DJs, bands, performers, celebrities, influencers and hosts through Electroz's artist management and booking network.",
    path: "artists",
    image: content.pages.artists.hero.image,
  });
}

export default function ArtistsPage() {
  const content = getContent();
  return <RawSection html={artistsMod.build(content)} />;
}
