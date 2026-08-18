const { ctaBanner, arrowIconInline } = require("../site");
const { innerHero } = require("../components");

function build(content) {
  const { insights } = content;
  const page = content.pages.insights;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Insights",
  });

  const grid = `<section class="section">
    <div class="container">
      <div class="work-grid">
        ${insights
          .map(
            (a) => `<div class="work-item">
          <a href="/contact" class="work-card" aria-label="Read: ${a.title}">
            <img src="${a.image}" alt="${a.title}" loading="lazy" />
            <span class="work-view">Read More ${arrowIconInline()}</span>
          </a>
          <div class="work-meta">
            <div>
              <span class="work-cat">${a.cat}</span>
              <h4 style="text-transform:none; font-size:1.15rem; max-width:26ch;">${a.title}</h4>
              <p class="muted" style="margin-top:10px; font-size:.92rem; max-width:42ch;">${a.excerpt}</p>
            </div>
            <span class="loc">${a.date}</span>
          </div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: page.cta.image, headline: page.cta.headline, sub: page.cta.sub });

  return [hero, grid, cta].join("\n");
}

module.exports = { build };
