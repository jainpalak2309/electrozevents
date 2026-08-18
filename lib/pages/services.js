const { ctaBanner, arrowIconInline } = require("../site");
const { innerHero, serviceCard, whyItem, formatCard } = require("../components");

function overview(content) {
  const { services } = content;
  const page = content.pages.services;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Services",
  });

  const grid = `<section class="section">
    <div class="container">
      <div class="services-grid">
        ${services
          .map((s) =>
            serviceCard({
              no: s.no,
              image: s.cardImage,
              title: s.heroTitle.replace(/<br>/g, " ").replace(/<[^>]+>/g, ""),
              desc: s.heroSub,
              tags: s.include.slice(0, 4),
              href: s.slug,
              cta: s.cta,
              wide: s.key === "sports",
            })
          )
          .join("")}
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: page.cta.image, headline: page.cta.headline, sub: page.cta.sub });

  return [hero, grid, cta].join("\n");
}

function detail(service, content) {
  const otherServices = content.services.filter((s) => s.slug !== service.slug);

  const hero = innerHero({
    eyebrow: service.eyebrow,
    title: service.heroTitle,
    sub: service.heroSub,
    image: service.image,
    crumb: service.label,
  });

  const intro = `<section class="section">
    <div class="container">
      <div class="two-col">
        <div class="reveal">
          <span class="eyebrow">${service.intro.eyebrow}</span>
          <h2>${service.intro.headline}</h2>
        </div>
        <div class="reveal">
          <p class="lede">${service.intro.copy}</p>
          <a href="/contact" class="btn magnetic" style="margin-top:28px;">${service.cta} ${arrowIconInline()}</a>
        </div>
      </div>
    </div>
  </section>`;

  const cricketSection = service.cricketFormats
    ? `<section class="section bg-charcoal">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Cricket</span>
        <h3>One Category. Three Formats.<br>Fully Managed.</h3>
        <p class="lede">Team cricket, women's cricket and box cricket — each with its own format, teams and match-day needs. We manage all three end-to-end.</p>
      </div>
      <div class="format-grid">
        ${service.cricketFormats.map((f) => formatCard(f)).join("")}
      </div>
    </div>
  </section>`
    : "";

  const includeSection = `<section class="section${service.cricketFormats ? "" : " bg-charcoal"}">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">What's Included</span>
        <h3>Where Our Management Shows Up.</h3>
      </div>
      <div class="tag-cloud reveal">
        ${service.include.map((i) => `<span>${i}</span>`).join("")}
      </div>
    </div>
  </section>`;

  const chainSection = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Management Capabilities</span>
        <h3>From Brief To Final Cue.</h3>
      </div>
      <div class="capability-chain reveal">
        ${service.chain.map((c, i) => `<span class="cap">${c}</span>${i < service.chain.length - 1 ? '<span class="sep">→</span>' : ""}`).join("")}
      </div>
    </div>
  </section>`;

  const why = `<section class="section bg-charcoal">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Why Electroz</span>
        <h3>${service.tone === "energetic" ? "Big Energy. Zero Chaos." : "Reliable, End-To-End Management."}</h3>
      </div>
      <div class="why-grid">
        ${whyItem({ num: "01", title: "One Point Of Contact", desc: "A single project owner coordinating every vendor, artist and supplier." })}
        ${whyItem({ num: "02", title: "Full-Stack Production", desc: "Staging, sound, light, decor and technical infrastructure — in-house coordinated." })}
        ${whyItem({ num: "03", title: "Vetted Network", desc: "A decade of relationships with venues, vendors and talent across India." })}
        ${whyItem({ num: "04", title: "On-Ground Command", desc: "Minute-by-minute execution on the day — not just a plan on paper." })}
      </div>
    </div>
  </section>`;

  const cross = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Explore More</span>
        <h3>Other Ways We Manage The Moment.</h3>
      </div>
      <div class="services-grid">
        ${otherServices
          .slice(0, 2)
          .map((s) =>
            serviceCard({
              no: s.no,
              image: s.cardImage,
              title: s.heroTitle.replace(/<br>/g, " ").replace(/<[^>]+>/g, ""),
              desc: s.heroSub,
              tags: s.include.slice(0, 4),
              href: s.slug,
              cta: s.cta,
            })
          )
          .join("")}
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({
    img: service.image,
    headline: `${service.cta.toUpperCase()}<br>LET'S GET STARTED.`,
    sub: "Tell us what you're planning. We'll figure out everything else.",
  });

  return [hero, intro, cricketSection, includeSection, chainSection, why, cross, cta].join("\n");
}

module.exports = { overview, detail };
