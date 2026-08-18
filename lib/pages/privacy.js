const { innerHero } = require("../components");

function build(content) {
  const page = content.pages.privacy;

  const hero = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: content.pages.contact.hero.image,
    crumb: "Privacy Policy",
  });

  const body = `<section class="section">
    <div class="container">
      <p class="lede" style="max-width:64ch;">${page.intro}</p>
      <ol class="numbered-list" style="margin-top:40px;">
        ${page.sections
          .map(
            (s) => `<li>
          <div>
            <h4 style="text-transform:none;">${s.heading}</h4>
            <p class="muted" style="margin-top:8px; max-width:64ch;">${s.body}</p>
          </div>
        </li>`
          )
          .join("")}
      </ol>
    </div>
  </section>`;

  return [hero, body].join("\n");
}

module.exports = { build };
