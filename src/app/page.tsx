import Image from "next/image";
import { media, siteProfile } from "@/data/media";
import { SiteExperience } from "@/components/site-experience";
import { WorkGallery } from "@/components/work-gallery";
import { ShowreelPlayer } from "@/components/showreel-player";
import { ContactCard } from "@/components/contact-card";

function Navigation() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand-name" href="#top">
          {siteProfile.name}
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="#top">Index</a>
          <a href="#work">Archive</a>
          <a href="#showreel">Motion</a>
          <a href="#about">Practice</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="header-status">{siteProfile.availability}</span>
      </div>
    </header>
  );
}

function MobileNavigation() {
  return (
    <nav className="mobile-bar" aria-label="Quick navigation">
      <a href="#top">Index</a>
      <a href="#work">Archive</a>
      <a href="#showreel">Motion</a>
      <a href="#about">Practice</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export default function Home() {
  const quoteWords = siteProfile.quote.split(" ");

  return (
    <SiteExperience>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navigation />

      <main id="main">
        <section className="hero-spread" id="top" aria-labelledby="hero-title">
          <div className="hero-text-col">
            <p className="hero-discipline hero-enter">{siteProfile.role}</p>
            <h1 className="hero-enter" id="hero-title">
              {siteProfile.heroHeadlineLine1}
              <br />
              <em>{siteProfile.heroHeadlineAccent}</em>
            </h1>
            <p className="hero-summary hero-enter">{siteProfile.heroIntro}</p>
            <div className="hero-links hero-enter">
              <a className="editorial-btn" href="#showreel">
                Watch Showreel →
              </a>
              <a className="editorial-link" href="#work">
                Selected Archive ↓
              </a>
            </div>
          </div>

          <figure className="hero-plate-col">
            <div className="hero-plate-frame shutter-reveal">
              <Image
                src={media.heroImage}
                alt={media.heroImageAlt}
                fill
                unoptimized
                priority
                className="hero-plate-image parallax-media"
                sizes="(max-width: 900px) 100vw, 56vw"
              />
            </div>
            <figcaption className="hero-plate-caption">
              <span>{siteProfile.heroFigureCaption}</span>
              <span>35mm · Natural Light</span>
            </figcaption>
          </figure>
        </section>

        <section
          className="monograph-section"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-header-bar">
            <div>
              <span className="section-index">01 / Archive</span>
              <h2 id="work-title">Selected Work</h2>
            </div>
            <p className="section-note">
              A curated monograph of editorial stills, portraits, and short moving-image studies.
            </p>
          </div>
          <WorkGallery items={media.selectedWork} />
        </section>

        <section
          className="quote-band"
          id="quote"
          aria-label="Editorial statement"
        >
          <div className="quote-band-inner">
            <span className="section-index">On Noticing</span>
            <blockquote>
              {quoteWords.map((word, index) => (
                <span key={`${word}-${index}`} className="quote-word">
                  {word}{" "}
                </span>
              ))}
            </blockquote>
          </div>
        </section>

        <section
          className="monograph-section"
          id="showreel"
          aria-labelledby="showreel-title"
        >
          <div className="section-header-bar">
            <div>
              <span className="section-index">02 / Screening Room</span>
              <h2 id="showreel-title">Moving Images</h2>
            </div>
            <p className="section-note">
              Selected commercial reels, behind-the-scenes studies, and short films.
            </p>
          </div>
          <ShowreelPlayer clips={media.showreelClips} />
        </section>

        <section
          className="monograph-section about-spread"
          id="about"
          aria-labelledby="about-title"
        >
          <figure className="about-portrait-col">
            <div className="about-portrait-frame shutter-reveal">
              <Image
                src={media.portrait}
                alt={media.portraitAlt}
                fill
                unoptimized
                className="about-portrait-img parallax-media"
                sizes="(max-width: 900px) 100vw, 44vw"
              />
            </div>
            <figcaption className="hero-plate-caption">
              <span>Studio Portrait</span>
              <span>Natural Light</span>
            </figcaption>
          </figure>

          <div className="about-text-col">
            <span className="section-index">03 / Practice</span>
            <h2 id="about-title">{siteProfile.aboutHeading}</h2>
            <div className="about-prose">
              {siteProfile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="disciplines-list" aria-label="Disciplines">
              {siteProfile.disciplines.map((item) => (
                <div key={item.label} className="discipline-row">
                  <span className="discipline-num">{item.label}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="monograph-section contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <ContactCard
            heading={siteProfile.contactHeading}
            intro={siteProfile.contactIntro}
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p className="footer-brand">{siteProfile.name}</p>
            <p className="footer-credit">
              Temporary open-source showcase photography &amp; film via{" "}
              <a href="https://unsplash.com" target="_blank" rel="noreferrer">
                Unsplash
              </a>{" "}
              and{" "}
              <a href="https://www.pexels.com" target="_blank" rel="noreferrer">
                Pexels
              </a>
              .
            </p>
          </div>
          <a className="editorial-link" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>

      <MobileNavigation />
    </SiteExperience>
  );
}
