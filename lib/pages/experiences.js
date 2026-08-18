const { ctaBanner } = require("../site");
const { innerHero, processRow, ecoNode } = require("../components");

function ecosystemNodesHTML(nodes) {
  const n = nodes.length;
  const radius = 42;
  return nodes
    .map((label, i) => {
      const angle = (i * (360 / n) - 90) * (Math.PI / 180);
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      return ecoNode(label, x.toFixed(1), y.toFixed(1));
    })
    .join("");
}

function build(content) {
  const page = content.pages.experiences;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Experiences",
  });

  const ecosystem = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">The Management Ecosystem</span>
        <h2>Everything Runs Through<br>One Command Centre.</h2>
      </div>
      <div class="ecosystem-diagram-desktop ecosystem reveal-scale">
        <div class="ecosystem-ring" style="width:88%; height:88%; top:6%; left:6%;"></div>
        <div class="ecosystem-core">MANAGEMENT</div>
        <div class="ecosystem-nodes">${ecosystemNodesHTML(page.ecoNodes)}</div>
      </div>
      <div class="ecosystem-list-mobile">
        ${page.ecoNodes.map((l) => `<span class="pill">${l}</span>`).join("")}
      </div>
    </div>
  </section>`;

  const process = `<section class="section bg-charcoal">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">How We Work</span>
        <h2>From Brief To<br>Big Moment.</h2>
      </div>
      <div class="process-list">
        ${page.process.map((p) => processRow(p)).join("")}
      </div>
    </div>
  </section>`;

  const principles = `<section class="section">
    <div class="container">
      <div class="two-col">
        <div class="img-frame wide-ar reveal">
          <img src="${page.principles.image}" alt="Electroz coordinating a live event from the production desk" loading="lazy" />
        </div>
        <div class="reveal">
          <span class="eyebrow">${page.principles.eyebrow}</span>
          <h2>${page.principles.headline}</h2>
          <p class="muted" style="margin-top:20px; max-width:52ch;">${page.principles.copy}</p>
          <div class="list-check">
            ${page.principles.checklist.map((li) => `<li>${li}</li>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: page.cta.image, headline: page.cta.headline, sub: page.cta.sub });

  return [hero, ecosystem, process, principles, cta].join("\n");
}

module.exports = { build };
