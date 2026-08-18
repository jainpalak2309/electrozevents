const { ctaBanner, arrowIconInline } = require("../site");
const { innerHero, artistCard } = require("../components");

const CATS = [
  { key: "all", label: "All" },
  { key: "singers", label: "Singers" },
  { key: "djs", label: "DJs" },
  { key: "bands", label: "Bands" },
  { key: "performers", label: "Performers" },
  { key: "celebrities", label: "Celebrities" },
  { key: "influencers", label: "Influencers" },
  { key: "hosts", label: "Hosts / Anchors" },
];

function build(content) {
  const { artists } = content;
  const page = content.pages.artists;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Artists",
  });

  const filters = `<div class="filters artist-filters reveal" data-filter-group="artists">
    ${CATS.map((c, i) => `<button class="filter-btn${i === 0 ? " is-active" : ""}" data-filter="${c.key}">${c.label}</button>`).join("")}
  </div>`;

  const grid = `<section class="section">
    <div class="container">
      ${filters}
      <div class="artist-grid reveal-stagger" data-filter-target="artists">
        ${artists.map((a) => artistCard(a)).join("")}
      </div>
      <div class="match-cta reveal">
        <div>
          <h3>${page.matchCta.headline}</h3>
          <p class="muted" style="margin-top:8px;">${page.matchCta.copy}</p>
        </div>
        <a href="/contact" class="btn magnetic">${page.matchCta.ctaLabel} ${arrowIconInline()}</a>
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: page.cta.image, headline: page.cta.headline, sub: page.cta.sub, primary: page.cta.primary });

  return [hero, grid, cta].join("\n");
}

module.exports = { build };
