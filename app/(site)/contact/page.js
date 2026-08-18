import RawSection from "../../../components/RawSection";
import ContactForm from "../../../components/ContactForm";
import { innerHero } from "../../../lib/components";
import { pageMetadata } from "../../../lib/site";
import { getContent } from "../../../lib/content";

export async function generateMetadata() {
  const content = getContent();
  return pageMetadata({
    title: "Contact Us | Start Your Event | Electroz Events & Entertainment",
    description:
      "Get in touch with Electroz to plan your corporate event, wedding, artist booking or concert. We reply within one business day.",
    path: "contact",
    image: content.pages.contact.hero.image,
  });
}

export default function ContactPage() {
  const content = getContent();
  const { settings } = content;
  const page = content.pages.contact;

  const heroHtml = innerHero({
    eyebrow: page.hero.eyebrow,
    title: page.hero.title,
    sub: page.hero.sub,
    image: page.hero.image,
    crumb: "Contact",
  });

  return (
    <>
      <RawSection html={heroHtml} />
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info-block reveal">
              <span className="eyebrow">Get In Touch</span>
              <h3 dangerouslySetInnerHTML={{ __html: page.infoHeading }} />
              <div className="info-row">
                <span className="k">Phone</span>
                <span className="v">{settings.phone}</span>
              </div>
              <div className="info-row">
                <span className="k">Email</span>
                <span className="v">{settings.email}</span>
              </div>
              <div className="info-row">
                <span className="k">Studio</span>
                <span className="v">{settings.studio}</span>
              </div>
              <div className="info-row">
                <span className="k">Hours</span>
                <span className="v">{settings.hours}</span>
              </div>
              <div className="socials-row">
                <a href={settings.socials.instagram} aria-label="Instagram">
                  IG
                </a>
                <a href={settings.socials.linkedin} aria-label="LinkedIn">
                  IN
                </a>
                <a href={settings.socials.youtube} aria-label="YouTube">
                  YT
                </a>
                <a href={settings.socials.facebook} aria-label="Facebook">
                  FB
                </a>
              </div>
            </div>
            <div className="reveal">
              <ContactForm formNote={page.formNote} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
