import { footer as buildFooter } from "../lib/site";

export default function Footer({ footerData, settings }) {
  const year = new Date().getFullYear();
  return <div dangerouslySetInnerHTML={{ __html: buildFooter(year, footerData, settings) }} />;
}
