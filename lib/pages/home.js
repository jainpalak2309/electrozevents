const { ctaBanner, marquee, arrowIconInline } = require("../site");
const {
  serviceCard,
  workCard,
  artistCard,
  statBlock,
  whyItem,
  scaleCard,
  testimonialSlide,
} = require("../components");

// `content` is the full parsed content/site-content.json tree (see
// lib/content.js). Every string/array rendered here is editable through
// /admin — this module just lays it out.
function build(content) {
  const { pages, services, work, artists, stats } = content;
  const home = pages.home;

  const hero = `<section class="hero">
    <div class="hero-media" data-parallax="0.08">
      <div class="hero-grid-media">
        ${home.hero.images.map((src, i) => `<img src="${src}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />`).join("")}
      </div>
      <div class="hero-scrim"></div>
    </div>
    <div class="hero-inner">
      <div class="hero-tag pill">${home.hero.tagPill}</div>
      <h1>
        <span class="line"><span>${home.hero.titleLine1}</span></span>
        <span class="line">${home.hero.titleLine2}</span>
      </h1>
      <div class="hero-sub">
        <p class="hero-copy">${home.hero.sub}</p>
        <div class="hero-ctas">
          <a href="/contact" class="btn magnetic">${home.hero.ctaPrimary} ${arrowIconInline()}</a>
          <a href="#work-preview" class="btn btn-outline magnetic">${home.hero.ctaSecondary}</a>
        </div>
      </div>
    </div>
  </section>
  ${marquee(home.marquee)}`;

  const intro = `<section class="section">
    <div class="container">
      <div class="two-col">
        <div class="reveal">
          <span class="eyebrow">${home.intro.eyebrow}</span>
          <p class="intro-statement">${home.intro.statementLine1}<br>${home.intro.statementLine2}</p>
        </div>
        <div class="reveal">
          <p class="lede" style="max-width:52ch">${home.intro.lede}</p>
          <div class="flow">
            <span class="flow-step">Idea</span><span class="flow-arrow">→</span>
            <span class="flow-step">Strategy</span><span class="flow-arrow">→</span>
            <span class="flow-step">Planning</span><span class="flow-arrow">→</span>
            <span class="flow-step">Production</span><span class="flow-arrow">→</span>
            <span class="flow-step">Execution</span><span class="flow-arrow">→</span>
            <span class="flow-step is-accent">Experience</span>
          </div>
          <a href="/experiences" class="btn-ghost" style="margin-top:28px; display:inline-flex;">See how we manage everything ${arrowIconInline()}</a>
        </div>
      </div>
    </div>
  </section>`;

  const servicesSection = `<section class="section bg-charcoal" id="services">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">What We Manage</span>
          <h2>Five Worlds.<br>One Team.</h2>
        </div>
        <p class="lede">Big ideas deserve bigger execution. Whatever the brief, we bring the same obsession with detail.</p>
      </div>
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

  const whyUs = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Why Us</span>
          <h2>Why Hand Over<br>The Chaos To Us?</h2>
        </div>
        <p class="lede">Good events happen. Great ones are managed.</p>
      </div>
      <div class="why-grid">
        ${home.whyUs.map((w) => whyItem(w)).join("")}
      </div>
    </div>
    <div class="big-statement reveal">
      <h2>${home.bigStatement}</h2>
    </div>
  </section>`;

  const workPreview = `<section class="section bg-charcoal" id="work-preview">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Selected Work</span>
          <h2>Built. Managed.<br>Remembered.</h2>
        </div>
        <a href="/work" class="btn btn-outline magnetic">View All Work ${arrowIconInline()}</a>
      </div>
      <div class="work-grid reveal-stagger" data-filter-target="home-work">
        ${work.slice(0, 4).map((w) => workCard(w)).join("")}
      </div>
    </div>
  </section>`;

  const artistsPreview = `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Talent Network</span>
          <h2>Talent That Changes<br>The Energy.</h2>
        </div>
        <a href="/artists" class="btn btn-outline magnetic">Meet Our Artists ${arrowIconInline()}</a>
      </div>
      <div class="artist-grid reveal-stagger">
        ${artists.slice(0, 6).map((a) => artistCard(a)).join("")}
      </div>
    </div>
  </section>`;

  const scale = `<section class="section bg-charcoal">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Any Scale</span>
          <h2>Small Gathering Or<br>Full-Scale Spectacle.</h2>
        </div>
        <p class="lede">Different scale. Same level of control.</p>
      </div>
      <div class="scale-grid">
        ${home.scale.map((s) => scaleCard(s)).join("")}
      </div>
    </div>
  </section>`;

  const statsSection = `<section class="section">
    <div class="container">
      <div class="stats-grid">
        ${stats.map((s) => statBlock(s)).join("")}
      </div>
    </div>
  </section>`;

  const testimonials = `<section class="section bg-charcoal">
    <div class="container">
      <div class="section-head reveal">
        <div>
          <span class="eyebrow">Client Words</span>
          <h2>They Experienced It.<br>They Remembered It.</h2>
        </div>
      </div>
      <div class="testimonial-wrap reveal">
        <div class="testimonial-track">
          ${home.testimonials.map((t) => testimonialSlide(t)).join("")}
        </div>
        <div class="testimonial-controls">
          <button class="t-btn prev" aria-label="Previous testimonial">←</button>
          <button class="t-btn next" aria-label="Next testimonial">→</button>
        </div>
      </div>
    </div>
  </section>`;

  const cta = ctaBanner({ img: home.cta.image, headline: home.cta.headline, sub: home.cta.sub });

  return [hero, intro, servicesSection, whyUs, workPreview, artistsPreview, scale, statsSection, testimonials, cta].join("\n");
}

module.exports = { build };
