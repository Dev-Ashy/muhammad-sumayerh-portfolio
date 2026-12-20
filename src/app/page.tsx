import Image from "next/image";
import { media, siteProfile } from "@/data/media";
import { SiteExperience } from "@/components/site-experience";
import { AmbientReel } from "@/components/ambient-reel";
import { WorkGallery } from "@/components/work-gallery";
import { ShowreelPlayer } from "@/components/showreel-player";
import { ContactCard } from "@/components/contact-card";
import { SplitBlurText } from "@/components/react-bits/split-blur-text";
import { AnimatedContent } from "@/components/react-bits/animated-content";
import {
  ApertureIcon,
  CinemaPlayIcon,
  DirectionArrowIcon,
  DownRightDirectionIcon,
  DriftDownIcon,
  FilmStripIcon,
  LightRayIcon,
  ViewfinderIcon,
} from "@/components/cinema-icons";

function Navigation() {
  return (
    <header className="site-header glass-panel glass-panel--strong glass-specular">
      <a className="wordmark" href="#top" aria-label={`${siteProfile.name}, home`}>
        {siteProfile.monogram}
        <span>.</span>
      </a>
      <nav className="glass-nav" aria-label="Main navigation">
        <a href="#top">Home</a>
        <a href="#work">Selected work</a>
        <a href="#showreel">Motion</a>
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
      <a href="#work">
        <ViewfinderIcon size={17} aria-hidden="true" />
        <span>Work</span>
      </a>
      <a href="#showreel">
        <FilmStripIcon size={17} aria-hidden="true" />
        <span>Motion</span>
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
  const quoteWords = siteProfile.quote.split(" ");

  return (
    <SiteExperience>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <AmbientReel videos={media.backgroundVideos} />

      <Navigation />

      <main id="main">
        <section className="hero-section" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-copy-text">
              <SplitBlurText
                as="h1"
                id="hero-title"
                text={`${siteProfile.heroHeadlineLine1} ${siteProfile.heroHeadlineLine2} ${siteProfile.heroHeadlineAccent}`}
                accentWord={siteProfile.heroHeadlineAccent}
                breakAfterIndex={0}
                triggerOnScroll={false}
                delay={0.08}
                stagger={0.09}
              />
              <p className="hero-intro hero-reveal">{siteProfile.heroIntro}</p>
            </div>
            <div className="hero-actions hero-reveal">
              <a
                className="button button--primary glass-specular magnetic-target"
                href="#showreel"
              >
                <CinemaPlayIcon size={14} className="play-mark" aria-hidden="true" />
                View reel
              </a>
              <a
                className="button button--quiet glass-specular magnetic-target"
                href="#work"
              >
                Explore selected work{" "}
                <DownRightDirectionIcon size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-footer-bar hero-reveal">
            <a className="hero-scroll-hint" href="#work">
              Scroll to explore <DriftDownIcon size={14} aria-hidden="true" />
            </a>
            <div className="hero-caption">
              <span>{siteProfile.role}</span>
              <span className="hero-caption-sep" aria-hidden="true" />
              <span>{siteProfile.location}</span>
            </div>
          </div>
        </section>

        <section
          className="work-section section-shell"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <SplitBlurText
              as="h2"
              id="work-title"
              text="Selected work."
              stagger={0.08}
            />
            <AnimatedContent distance={22} blur={4} delay={0.08}>
              <p className="section-aside">
                Curated stills and moving frames from a world still taking shape.
              </p>
            </AnimatedContent>
          </div>
          <WorkGallery items={media.selectedWork} />
        </section>

        <section
          className="interlude section-shell"
          id="quote"
          aria-label="A thought about making images"
        >
          <div className="section-glow section-glow--quote" aria-hidden="true" />
          <div className="interlude-glass glass-panel glass-panel--strong glass-specular">
            <blockquote>
              {quoteWords.map((word, index) => (
                <span key={`${word}-${index}`} className="quote-word">
                  {word}{" "}
                </span>
              ))}
            </blockquote>
          </div>
          <span className="interlude-ring" aria-hidden="true" />
        </section>

        <section
          className="showreel-section section-shell"
          id="showreel"
          aria-labelledby="showreel-title"
        >
          <div className="section-heading">
            <SplitBlurText
              as="h2"
              id="showreel-title"
              text="A sense of motion."
              stagger={0.07}
            />
            <AnimatedContent distance={22} blur={4} delay={0.08}>
              <p className="section-aside">
                A curated multi-clip reel in atmosphere, movement, and light.
              </p>
            </AnimatedContent>
          </div>
          <ShowreelPlayer clips={media.showreelClips} />
        </section>

        <section
          className="about-section section-shell"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-glow section-glow--about" aria-hidden="true" />
          <AnimatedContent distance={30} blur={6} className="about-image glass-panel--light">
            <Image
              src={media.portrait}
              alt="Portrait in soft natural light"
              fill
              unoptimized
              sizes="(max-width: 700px) 92vw, 46vw"
            />
            <span className="portrait-caption">Behind the frame</span>
          </AnimatedContent>
          <AnimatedContent
            distance={28}
            blur={5}
            delay={0.08}
            className="about-copy glass-panel--light glass-specular"
          >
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
          </AnimatedContent>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="section-glow section-glow--contact" aria-hidden="true" />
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
          Temporary open-source showcase media via{" "}
          <a href="https://unsplash.com" target="_blank" rel="noreferrer">
            Unsplash
          </a>{" "}
          and{" "}
          <a href="https://www.pexels.com" target="_blank" rel="noreferrer">
            Pexels
          </a>
          .
        </p>
      </footer>

      <BottomNavigation />
    </SiteExperience>
  );
}
