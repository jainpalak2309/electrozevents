// Registry of everything editable through /admin. Each entry maps a URL
// slug to a dot-path into content/site-content.json, plus display copy for
// the dashboard and editor page. This is the single source of truth both
// the dashboard and the generic section editor read from.
const ADMIN_SECTIONS = [
  {
    slug: "settings",
    label: "Site Settings",
    path: "settings",
    description: "Phone, email, studio address, hours and social links — used across the header, footer and contact page.",
    group: "Site-wide",
  },
  {
    slug: "menu",
    label: "Navigation Menu",
    path: "nav",
    description: "The header menu and its Services dropdown. Edit labels, links, and add or remove items.",
    group: "Site-wide",
  },
  {
    slug: "footer",
    label: "Footer",
    path: "footer",
    description: "The footer tagline and its four link columns.",
    group: "Site-wide",
  },
  {
    slug: "stats",
    label: "Stats Strip",
    path: "stats",
    description: "The animated numbers strip shown on the Home and About pages (e.g. \"100+ Events Managed\").",
    group: "Site-wide",
  },
  {
    slug: "services",
    label: "Services",
    path: "services",
    description: "The 5 core services — powers the Services page and each service's own detail page.",
    group: "Collections",
    note: "\"slug\" and \"key\" are structural (they control the page's URL) and aren't editable here.",
  },
  {
    slug: "work",
    label: "Work / Portfolio",
    path: "work",
    description: "Portfolio projects shown on the Work page and previewed on Home.",
    group: "Collections",
  },
  {
    slug: "artists",
    label: "Artists",
    path: "artists",
    description: "The artist/talent roster shown on the Artists page and previewed on Home.",
    group: "Collections",
  },
  {
    slug: "insights",
    label: "Insights Articles",
    path: "insights",
    description: "Articles shown on the Insights page.",
    group: "Collections",
  },
  {
    slug: "home",
    label: "Home Page",
    path: "pages.home",
    description: "Hero text, philosophy statement, \"why us\" items, scale cards and testimonials.",
    group: "Pages",
  },
  {
    slug: "about",
    label: "About Page",
    path: "pages.about",
    description: "Hero, story, positioning statement, values and the team section.",
    group: "Pages",
  },
  {
    slug: "services-page",
    label: "Services Page (intro)",
    path: "pages.services",
    description: "The Services overview page's hero and closing call-to-action.",
    group: "Pages",
  },
  {
    slug: "work-page",
    label: "Work Page (intro)",
    path: "pages.work",
    description: "The Work page's hero and closing call-to-action.",
    group: "Pages",
  },
  {
    slug: "artists-page",
    label: "Artists Page (intro)",
    path: "pages.artists",
    description: "The Artists page's hero, \"looking for someone specific\" banner and closing call-to-action.",
    group: "Pages",
  },
  {
    slug: "experiences",
    label: "Experiences Page",
    path: "pages.experiences",
    description: "Hero, the management-ecosystem labels, the process steps and the principles section.",
    group: "Pages",
  },
  {
    slug: "insights-page",
    label: "Insights Page (intro)",
    path: "pages.insights",
    description: "The Insights page's hero and closing call-to-action.",
    group: "Pages",
  },
  {
    slug: "contact",
    label: "Contact Page",
    path: "pages.contact",
    description: "The Contact page's hero, reply-time heading and form disclaimer text.",
    group: "Pages",
  },
  {
    slug: "privacy",
    label: "Privacy Policy",
    path: "pages.privacy",
    description: "The Privacy Policy page's hero, intro and numbered sections.",
    group: "Pages",
  },
  {
    slug: "terms",
    label: "Terms of Use",
    path: "pages.terms",
    description: "The Terms of Use page's hero, intro and numbered sections — including the image-use and content restrictions.",
    group: "Pages",
  },
];

function getSection(slug) {
  return ADMIN_SECTIONS.find((s) => s.slug === slug) || null;
}

module.exports = { ADMIN_SECTIONS, getSection };
