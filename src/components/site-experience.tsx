"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_NAV_MAP: Record<string, string> = {
  top: "#top",
  work: "#work",
  quote: "#work",
  showreel: "#showreel",
  about: "#about",
  contact: "#contact",
};

export function SiteExperience({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const listenerCleanups: Array<() => void> = [];

      // Active navigation tracking (works with or without motion).
      const navLinks = Array.from(
        root.querySelectorAll<HTMLAnchorElement>(
          ".primary-nav a[href^='#'], .mobile-bar a[href^='#']",
        ),
      );
      const setActiveHref = (activeHref: string) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === activeHref;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };
      setActiveHref("#top");

      const sections = Array.from(root.querySelectorAll<HTMLElement>("section[id]"));
      if ("IntersectionObserver" in window && sections.length > 0) {
        const visibleRatios = new Map<string, number>();
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const id = entry.target.id;
              if (entry.isIntersecting) {
                visibleRatios.set(id, entry.intersectionRatio);
              } else {
                visibleRatios.delete(id);
              }
            });

            if (window.scrollY < 100) {
              setActiveHref("#top");
              return;
            }

            let bestId: string | null = null;
            let bestRatio = 0;
            visibleRatios.forEach((ratio, id) => {
              if (ratio > bestRatio) {
                bestRatio = ratio;
                bestId = id;
              }
            });

            if (bestId && SECTION_NAV_MAP[bestId]) {
              setActiveHref(SECTION_NAV_MAP[bestId]);
            }
          },
          {
            rootMargin: "-15% 0px -40% 0px",
            threshold: [0, 0.15, 0.35, 0.6],
          },
        );

        sections.forEach((section) => observer.observe(section));
        listenerCleanups.push(() => observer.disconnect());
      }

      // Strictly respect prefers-reduced-motion: no Lenis, no GSAP scrub/reveals.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return () => {
          listenerCleanups.forEach((cleanup) => cleanup());
        };
      }

      // Single-ticker Lenis smooth scroll synced to GSAP ScrollTrigger.
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        lerp: 0.082,
      });
      const updateScroll = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", updateScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Smooth anchor navigation via Lenis.
      const handleAnchorClick = (event: MouseEvent) => {
        const target =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>("a[href^='#']")
            : null;
        if (!target) return;
        const href = target.getAttribute("href");
        if (!href || href === "#") return;
        const destination = document.querySelector<HTMLElement>(href);
        if (!destination) return;
        event.preventDefault();
        lenis.scrollTo(destination, {
          offset: href === "#top" ? 0 : -72,
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      };
      root.addEventListener("click", handleAnchorClick);
      listenerCleanups.push(() => root.removeEventListener("click", handleAnchorClick));

      // 1. Hero editorial entrance (crisp weighted rise).
      const heroItems = gsap.utils.toArray<HTMLElement>(".hero-enter", root);
      gsap.fromTo(
        heroItems,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: "expo.out",
          delay: 0.06,
          clearProps: "transform",
        },
      );

      // 2. Photographic shutter-curtain reveals for exhibition plates.
      gsap.utils.toArray<HTMLElement>(".shutter-reveal", root).forEach((plate) => {
        gsap.fromTo(
          plate,
          { clipPath: "inset(8% 0% 0% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "expo.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: plate,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // 3. Editorial pull-quote word-by-word illumination on scroll.
      const quoteSection = root.querySelector<HTMLElement>(".quote-band");
      const quoteWords = gsap.utils.toArray<HTMLElement>(".quote-word", root);
      if (quoteSection && quoteWords.length > 0) {
        gsap.fromTo(
          quoteWords,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: quoteSection,
              start: "top 78%",
              end: "center 48%",
              scrub: 0.65,
            },
          },
        );
      }

      // 4. Desktop-only subtle scrubbed parallax & cinema matte scale (mobile stays 60fps light).
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>(".parallax-media", root).forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: 5.5 },
            {
              yPercent: -5.5,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest("figure, .plate-card") ?? img,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });

        const screeningStage = root.querySelector<HTMLElement>(".cinema-scale");
        if (screeningStage) {
          gsap.fromTo(
            screeningStage,
            { scale: 0.94 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: screeningStage,
                start: "top 88%",
                end: "top 28%",
                scrub: 0.75,
              },
            },
          );
        }
      });

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      listenerCleanups.push(() => window.clearTimeout(refreshTimer));

      return () => {
        mm.revert();
        listenerCleanups.forEach((cleanup) => cleanup());
        lenis.off("scroll", updateScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { scope },
  );

  return (
    <div className="monograph-shell" ref={scope}>
      {children}
    </div>
  );
}
