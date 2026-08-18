const { arrowIconInline } = require("./site");

function innerHero({ eyebrow, title, sub, image, crumb }) {
  return `<section class="hero hero-sm">
    <div class="hero-media">
      <img src="${image}" alt="" fetchpriority="high" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />
      <div class="hero-scrim"></div>
    </div>
    <div class="hero-inner is-inner">
      ${crumb ? `<nav class="breadcrumb"><a href="/">Home</a><span>/</span><span>${crumb}</span></nav>` : ""}
      <span class="eyebrow">${eyebrow}</span>
      <h1>${title}</h1>
      ${sub ? `<p class="hero-copy" style="margin-top:22px;">${sub}</p>` : ""}
    </div>
  </section>`;
}

function serviceCard({ no, image, title, desc, tags, href, cta, wide = false }) {
  return `<a href="${href}" class="service-card reveal-scale${wide ? " wide" : ""}">
    <img src="${image}" alt="" loading="lazy" />
    <span class="tagno">${no}</span>
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>
    <span class="card-link">${cta} <span class="arrow">${arrowIconInline()}</span></span>
  </a>`;
}

function workCard({ image, name, cat, catLabel, location, services, desc, wide = false }) {
  return `<div class="work-item${wide ? " wide" : ""}" data-cat="${cat}">
    <a href="/work#" class="work-card">
      <img src="${image}" alt="${name}" loading="lazy" />
      <span class="work-view">View Experience ${arrowIconInline()}</span>
    </a>
    <div class="work-meta">
      <div>
        <span class="work-cat">${catLabel}</span>
        <h4>${name}</h4>
        <span class="work-services">${services}</span>
        ${desc ? `<p class="muted" style="margin-top:10px; font-size:.92rem; max-width:42ch;">${desc}</p>` : ""}
      </div>
      <span class="loc">${location}</span>
    </div>
  </div>`;
}

function artistCard({ image, name, genre, cat, availability = "Available on request" }) {
  return `<div class="artist-card reveal-scale" data-cat="${cat}">
    <img src="${image}" alt="${name}" loading="lazy" />
    <div class="artist-info">
      <span class="genre">${genre}</span>
      <h4>${name}</h4>
      <span class="avail">${availability}</span>
      <a href="/contact" class="book">Book Artist ${arrowIconInline()}</a>
    </div>
  </div>`;
}

function statBlock({ to, suffix, label }) {
  return `<div class="stat reveal">
    <div class="num"><span data-count-to="${to}" data-suffix="${suffix || ""}">0</span></div>
    <div class="label">${label}</div>
  </div>`;
}

function whyItem({ num, title, desc }) {
  return `<div class="why-item reveal">
    <span class="num">${num}</span>
    <div>
      <h4>${title}</h4>
      <p>${desc}</p>
    </div>
  </div>`;
}

function processRow({ num, title, desc }) {
  return `<div class="process-row reveal">
    <div class="process-num">${num}</div>
    <div class="process-title">${title}</div>
    <div class="process-desc">${desc}</div>
  </div>`;
}

function scaleCard({ label, size, title, desc }) {
  return `<div class="scale-card reveal">
    <span class="scale-label">${label}</span>
    <h3>${title}</h3>
    <p>${desc}</p>
    <span class="scale-size">${size}</span>
  </div>`;
}

function ecoNode(label, x, y) {
  return `<div class="eco-node" style="left:${x}%; top:${y}%;">${label}</div>`;
}

function logoCell(name) {
  return `<div class="logo-cell"><span>${name}</span></div>`;
}

function testimonialSlide({ quote, name, role, avatar }) {
  return `<div class="testimonial-slide">
    <p class="testimonial-quote">"${quote}"</p>
    <div class="testimonial-meta">
      <div class="avatar"><img src="${avatar}" alt="${name}" loading="lazy" /></div>
      <div>
        <div class="name">${name}</div>
        <div class="role">${role}</div>
      </div>
    </div>
  </div>`;
}

function formatCard({ image, title, desc }) {
  return `<div class="format-card reveal">
    <div class="format-img"><img src="${image}" alt="${title}" loading="lazy" /></div>
    <div class="format-body">
      <h4>${title}</h4>
      <p>${desc}</p>
    </div>
  </div>`;
}

module.exports = {
  innerHero,
  formatCard,
  serviceCard,
  workCard,
  artistCard,
  statBlock,
  whyItem,
  processRow,
  scaleCard,
  ecoNode,
  logoCell,
  testimonialSlide,
};
