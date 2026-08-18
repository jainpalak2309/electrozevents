const { ctaBanner } = require("../site");
const { innerHero, workCard } = require("../components");

const CATS = [
  { key: "all", label: "All" },
  { key: "corporate", label: "Corporate" },
  { key: "weddings", label: "Weddings" },
  { key: "artists", label: "Artists" },
  { key: "concerts", label: "Concerts" },
  { key: "sports", label: "Sports" },
];

function build(content) {
  const { work } = content;
  const page = content.pages.work;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Work",
  });

  const filters = `<div class="filters reveal" data-filter-group="work">
    ${CATS.map((c, i) => `<button class="filter-btn${i === 0 ? " is-active" : ""}" data-filter="${c.key}">${c.label}</button>`).join("")}
  </div>`;

  const grid = `<section class="section">
    <div class="container">
      ${filters}
      <div class="work-grid reveal-stagger" data-filter-target="work">
        ${work.map((p) => workCard(p)).join("")}
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: page.cta.image, headline: page.cta.headline, sub: page.cta.sub });

  return [hero, grid, cta].join("\n");
}

module.exports = { build };
