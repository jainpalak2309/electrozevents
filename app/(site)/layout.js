import "../globals.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SiteEffects from "../../components/SiteEffects";
import { SITE_URL } from "../../lib/site";
import { getContent } from "../../lib/content";

// Content is edited live through /admin and stored in a JSON file — render
// every page dynamically (per request) so edits show up immediately without
// a rebuild or restart.
export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Electroz Events & Entertainment | Event Management Company",
  description:
    "Electroz is an end-to-end event & entertainment management company — corporate events, weddings, artist management, music events & concerts, and sports events.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  const content = getContent();

  return (
    <html lang="en">
      <body>
        <Header nav={content.nav} phone={content.settings.phone} />
        <main id="main">{children}</main>
        <Footer footerData={content.footer} settings={content.settings} />
        <SiteEffects />
      </body>
    </html>
  );
}
