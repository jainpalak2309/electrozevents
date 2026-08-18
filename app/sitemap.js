import { SITE_URL } from "../lib/site";

export default function sitemap() {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "about", priority: 0.8 },
    { path: "services", priority: 0.9 },
    { path: "service-corporate", priority: 0.9 },
    { path: "service-weddings", priority: 0.9 },
    { path: "service-artists", priority: 0.9 },
    { path: "service-concerts", priority: 0.9 },
    { path: "service-sports", priority: 0.9 },
    { path: "work", priority: 0.8 },
    { path: "artists", priority: 0.8 },
    { path: "experiences", priority: 0.7 },
    { path: "insights", priority: 0.6 },
    { path: "contact", priority: 0.8 },
    { path: "privacy-policy", priority: 0.2 },
    { path: "terms", priority: 0.2 },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}/${r.path}`,
    priority: r.priority,
  }));
}
