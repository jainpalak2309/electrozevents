// Renders a pre-built HTML string (from lib/pages/*.js content builders) as
// page content. These builders are pure server-side string templates ported
// from the original static-site generator — no client interactivity lives
// here directly; see SiteEffects for the interactive behaviors layered on
// top after mount.
export default function RawSection({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
