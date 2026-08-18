const { ctaBanner, arrowIconInline } = require("../site");
const { innerHero, whyItem, statBlock } = require("../components");

function build(content) {
  const { stats } = content;
  const about = content.pages.about;

  const hero = innerHero({
    eyebrow: about.hero.eyebrow,
    title: about.hero.title,
    sub: about.hero.sub,
    image: about.hero.image,
    crumb: "About Us",
  });

  const story = `<section class="section">
    <div class="container">
      <div class="two-col">
        <div class="reveal">
          <span class="eyebrow">${about.story.eyebrow}</span>
          <h2>${about.story.headline}</h2>
        </div>
        <div class="reveal">
          <p class="lede">${about.story.lede}</p>
          ${about.story.paragraphs
            .map((p, i) => `<p class="muted" style="margin-top:${i === 0 ? 20 : 16}px; max-width:56ch;">${p}</p>`)
            .join("")}
        </div>
      </div>
    </div>
  </section>`;

  const positioning = `<section class="section bg-charcoal">
    <div class="container">
      <div class="big-statement reveal" style="padding-inline:0;">
        <span class="eyebrow">${about.positioning.eyebrow}</span>
        <h2>${about.positioning.headline}</h2>
        <p class="lede" style="margin-inline:auto; margin-top:24px; text-align:center;">${about.positioning.lede}</p>
      </div>
    </div>
  </section>`;

  const values = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">How We Think</span>
          <h2>Main Character Energy,<br>Professionally Managed.</h2>
        </div>
        <p class="lede">We keep the confidence of a creative studio and the discipline of a production house.</p>
      </div>
      <div class="why-grid">
        ${about.values.map((v) => whyItem(v)).join("")}
      </div>
    </div>
  </section>`;

  const statsSection = `<section class="section bg-charcoal">
    <div class="container">
      <div class="stats-grid">
        ${stats.map((s) => statBlock(s)).join("")}
      </div>
    </div>
  </section>`;

  const team = `<section class="section">
    <div class="container">
      <div class="two-col">
        <div class="img-frame tall reveal">
          <img src="${about.team.image}" alt="Electroz production and planning team at work" loading="lazy" />
        </div>
        <div class="reveal">
          <span class="eyebrow">${about.team.eyebrow}</span>
          <h2>${about.team.headline}</h2>
          <p class="muted" style="margin-top:20px; max-width:52ch;">${about.team.copy}</p>
          <a href="/contact" class="btn magnetic" style="margin-top:28px;">${about.team.ctaLabel} ${arrowIconInline()}</a>
        </div>
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: about.cta.image, headline: about.cta.headline, sub: about.cta.sub });

  return [hero, story, positioning, values, team, statsSection, cta].join("\n");
}

module.exports = { build };
