import Image from "next/image";
import { media, siteProfile } from "@/data/media";
import { SiteExperience } from "@/components/site-experience";
import { ContactCard } from "@/components/contact-card";
import { ApertureIcon, DirectionArrowIcon, DownRightDirectionIcon, LightRayIcon, CinemaPlayIcon } from "@/components/cinema-icons";

function Navigation() {
  return (
    <header className="site-header glass-panel glass-panel--strong glass-specular">
      <a className="wordmark" href="#top" aria-label={`${siteProfile.name}, home`}>
        {siteProfile.monogram}
        <span>.</span>
      </a>
      <nav className="glass-nav" aria-label="Main navigation">
        <a href="#top">Home</a>
        <a href="#about">About</a>
        <a className="nav-contact magnetic-target" href="#contact">
          Get in touch <DirectionArrowIcon size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function BottomNavigation() {
  return (
    <nav className="bottom-nav" aria-label="Quick navigation">
      <a href="#top">
        <ApertureIcon size={17} aria-hidden="true" />
        <span>Home</span>
      </a>
      <a href="#about">
        <LightRayIcon size={17} aria-hidden="true" />
        <span>About</span>
      </a>
      <a href="#contact">
        <DirectionArrowIcon size={17} aria-hidden="true" />
        <span>Contact</span>
      </a>
    </nav>
  );
}

export default function Home() {
  return (
    <SiteExperience>
      <a className="skip-link" href="#main">Skip to content</a>

      <Navigation />

      <main id="main">
        {/* Pinned Hero Beat */}
        <section className="pinned pinned--hero reveal" id="top" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-copy reveal hero-delay-1">
            <h1 id="hero-title">
              {siteProfile.heroHeadlineLine1}
              <br />
              {siteProfile.heroHeadlineLine2} <em>{siteProfile.heroHeadlineAccent}</em>
            </h1>
          </div>
          <p className="hero-intro reveal hero-delay-2">{siteProfile.heroIntro}</p>
          <div className="hero-actions reveal hero-delay-3">
            <a className="button button--primary glass-specular magnetic-target" href="#contact">
              <CinemaPlayIcon size={14} className="play-mark" aria-hidden="true" />
              Start a conversation
            </a>
            <a className="button button--quiet glass-specular magnetic-target" href="#about">
              About
              <DownRightDirectionIcon size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-footer-bar reveal hero-delay-4">
            <a className="hero-scroll-hint" href="#about">
              Scroll down <DownRightDirectionIcon size={14} aria-hidden="true" />
            </a>
            <div className="hero-caption">
              <span>{siteProfile.role}</span>
              <span className="hero-caption-sep" aria-hidden="true" />
              <span>{siteProfile.location}</span>
            </div>
          </div>
        </section>

        {/* About Beat */}
        <section className="about-section section-shell reveal" id="about" aria-labelledby="about-title">
          <div className="about-image glass-panel--light">
            <Image
              src={media.portrait}
              alt="Portrait in soft natural light"
              fill
              sizes="(max-width: 700px) 92vw, 46vw"
              priority
            />
            <span className="portrait-caption">Behind the frame</span>
          </div>
          <div className="about-copy glass-panel--light glass-specular reveal about-delay-1">
            <h2 id="about-title">
              {siteProfile.aboutHeadingLine1}
              <br />
              {siteProfile.aboutHeadingLine2}
              <span className="accent-dot">.</span>
            </h2>
            {siteProfile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a className="text-link" href="#contact">
              Start a conversation <DirectionArrowIcon size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Contact Beat */}
        <section className="contact-section reveal" id="contact" aria-labelledby="contact-title">
          <ContactCard
            headingLine1={siteProfile.contactHeadingLine1}
            headingLine2={siteProfile.contactHeadingLine2}
            headingAccent={siteProfile.contactHeadingAccent}
            intro={siteProfile.contactIntro}
          />
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top" aria-label="Back to top">
          {siteProfile.monogram}
          <span>.</span>
        </a>
        <p>Photography and films by {siteProfile.name}</p>
        <a className="footer-top" href="#top">
          Back to top <DirectionArrowIcon size={14} aria-hidden="true" />
        </a>
        <p className="image-credit">
          Temporary showcase media via
          <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>
        </p>
      </footer>

      <BottomNavigation />
    </SiteExperience>
  );
}
