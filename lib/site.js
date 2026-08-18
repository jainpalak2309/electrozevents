/* Shared partials: logo, header/nav, footer, layout wrapper, small components.
   Pure presentational functions only — no fs/content-store access here, so
   this module stays safe to import from "use client" files (Header.js).
   Data comes from content/site-content.json via lib/content.js and is
   passed in by the server components that render these. */

const SITE_URL = "https://www.electrozevents.com";

// The brand mark's dark half is low-contrast against the site's near-black
// header, so it sits on a solid light chip — a fixed-color anchor that reads
// correctly regardless of whatever background it ends up on.
const LOGO_MARK = `<span class="logo-mark-badge">
  <img src="/logo-mark.png" alt="" width="160" height="69" />
</span>`;

function logo() {
  return `<a href="/" class="logo" aria-label="Electroz Events & Entertainment — Home">
    ${LOGO_MARK}
    <span>ELECTROZ<span class="sub">Events &amp; Entertainment</span></span>
  </a>`;
}

function arrowIconInline() {
  return `<svg width="14" height="14" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 7.5h11M8 2l5.5 5.5L8 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function phoneIcon() {
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function header(active, nav, phone) {
  const navItems = nav.map((item) => {
    const isActive = item.href === active;
    if (item.dropdown) {
      const subActive = item.dropdown.some((d) => d.href === active);
      return `<li class="has-dropdown">
        <a class="nav-link" href="${item.href}" ${isActive || subActive ? 'aria-current="page"' : ""}>${item.label}</a>
        <div class="dropdown">
          ${item.dropdown.map((d) => `<a href="${d.href}"><span>${d.label}</span><span class="num">${d.n}</span></a>`).join("")}
        </div>
      </li>`;
    }
    return `<li><a class="nav-link" href="${item.href}" ${isActive ? 'aria-current="page"' : ""}>${item.label}</a></li>`;
  }).join("");

  const mobileItems = nav.map((item) => {
    if (item.dropdown) {
      return `<li>
        <a class="m-link" href="${item.href}">${item.label}</a>
        <div class="m-sub">
          ${item.dropdown.map((d) => `<a href="${d.href}">${d.label}</a>`).join("")}
        </div>
      </li>`;
    }
    return `<li><a class="m-link" href="${item.href}">${item.label}</a></li>`;
  }).join("");

  return `<a class="skip-link" href="#main">Skip to content</a>
  <div id="scroll-progress" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      ${logo()}
      <nav class="main-nav" aria-label="Primary">
        <ul>${navItems}</ul>
      </nav>
      <div class="header-cta">
        ${phone ? `<a href="tel:${phone.replace(/\s+/g, "")}" class="header-call-link" aria-label="Call us at ${phone}" title="Call us: ${phone}">${phoneIcon()}<span class="header-call-number">${phone}</span></a>` : ""}
        <a href="/contact" class="btn btn-sm magnetic">Contact Us ${arrowIconInline()}</a>
        <button class="nav-toggle" aria-label="Open menu" aria-expanded="false"></button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" id="mobile-nav">
    <ul>${mobileItems}</ul>
    <div class="mobile-nav-foot">
      <a href="/contact" class="btn btn-block">Start a Project ${arrowIconInline()}</a>
      ${phone ? `<a href="tel:${phone.replace(/\s+/g, "")}" class="btn btn-outline btn-block">${phoneIcon()} Call ${phone}</a>` : ""}
      <div class="socials">
        <a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">YouTube</a>
      </div>
    </div>
  </div>`;
}

function footer(year, footerData, settings) {
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <h2 class="footer-tagline">${footerData.tagline}</h2>
        <div>
          <a href="/contact" class="btn magnetic">Start a Conversation ${arrowIconInline()}</a>
        </div>
      </div>
      <div class="footer-cols">
        ${footerData.columns
          .map(
            (col) => `<div class="footer-col">
          <h5>${col.heading}</h5>
          <ul>
            ${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
          </ul>
        </div>`
          )
          .join("")}
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${settings.siteFull}. All rights reserved.</span>
        <span><a href="/privacy-policy">Privacy Policy</a> &nbsp;·&nbsp; <a href="/terms">Terms</a></span>
      </div>
    </div>
  </footer>`;
}

function ctaBanner({ img, headline, sub, primary = "Start a Conversation" }) {
  return `<section class="cta-banner">
    <img src="${img}" alt="" loading="lazy" />
    <div class="cta-banner-inner">
      <span class="eyebrow">Got An Event?</span>
      <h2>${headline}</h2>
      <p>${sub}</p>
      <div class="cta-banner-btns">
        <a href="/contact" class="btn magnetic">${primary} ${arrowIconInline()}</a>
      </div>
    </div>
  </section>`;
}

function marquee(words) {
  const items = words
    .map((w) => `<span class="marquee-item"><span class="dot"></span>${w}</span>`)
    .join("");
  return `<div class="marquee">
    <div class="marquee-track">${items}${items}</div>
  </div>`;
}

// Builds a Next.js Metadata API object (app/*/page.js `export const metadata`)
// for a given route, mirroring what the old static-site seo() helper produced.
function pageMetadata({ title, description, path, image }) {
  const url = `${SITE_URL}/${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

module.exports = {
  SITE_URL,
  logo,
  header,
  footer,
  ctaBanner,
  marquee,
  pageMetadata,
  arrowIconInline,
};
