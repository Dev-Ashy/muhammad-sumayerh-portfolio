"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { LightRays } from "@/components/react-bits/light-rays";
import { ClickSpark } from "@/components/react-bits/click-spark";
import { LightRayIcon } from "@/components/cinema-icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SECTION_NAV_MAP: Record<string, string> = {
  top: "#top",
  work: "#work",
  quote: "#work",
  showreel: "#showreel",
  about: "#about",
  contact: "#contact",
};

const SECTION_AMBIENT_MAP: Record<string, string> = {
  top: "top",
  work: "work",
  quote: "quote",
  showreel: "showreel",
  about: "showreel",
  contact: "showreel",
};

const WORK_DEPTH_PROFILES = [
  { xFrom: -24, xTo: 24, yFrom: 34, yTo: -34, sFrom: 0.95, sTo: 1.025, ryFrom: -2.4, ryTo: 2.4 },
  { xFrom: 18, xTo: -18, yFrom: 56, yTo: -56, sFrom: 0.94, sTo: 1.02, ryFrom: 3.2, ryTo: -3.2 },
  { xFrom: 28, xTo: -22, yFrom: -26, yTo: 26, sFrom: 0.95, sTo: 1.02, ryFrom: -2.6, ryTo: 2.6 },
  { xFrom: -22, xTo: 28, yFrom: 32, yTo: -32, sFrom: 0.95, sTo: 1.02, ryFrom: 2.6, ryTo: -2.6 },
  { xFrom: -26, xTo: 26, yFrom: 42, yTo: -42, sFrom: 0.93, sTo: 1.03, ryFrom: -2, ryTo: 2 },
] as const;

export function SiteExperience({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [motionOverride, setMotionOverride] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setOsReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (motionOverride) {
      document.documentElement.dataset.motionOverride = "on";
    } else {
      delete document.documentElement.dataset.motionOverride;
    }
    window.dispatchEvent(
      new CustomEvent("portfolio:motion-override", {
        detail: { enabled: motionOverride },
      }),
    );
  }, [motionOverride]);

  const effectiveReducedMotion = osReducedMotion && !motionOverride;

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const listenerCleanups: Array<() => void> = [];

      // Scroll-spy active nav & systematic scroll-driven background video chapter sync.
      const navLinks = Array.from(
        root.querySelectorAll<HTMLAnchorElement>(
          ".glass-nav a[href^='#'], .bottom-nav a[href^='#']",
        ),
      );
      let lastAmbientSection = "top";
      const setActiveHref = (activeHref: string) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === activeHref;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "location");
            link.setAttribute("data-cursor-light", "true");
          } else {
            link.removeAttribute("aria-current");
            link.removeAttribute("data-cursor-light");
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
              if (lastAmbientSection !== "top") {
                lastAmbientSection = "top";
                window.dispatchEvent(
                  new CustomEvent("portfolio:ambient-scene", { detail: { section: "top" } }),
                );
              }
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
            if (bestId && SECTION_AMBIENT_MAP[bestId]) {
              const mapped = SECTION_AMBIENT_MAP[bestId];
              if (mapped !== lastAmbientSection) {
                lastAmbientSection = mapped;
                window.dispatchEvent(
                  new CustomEvent("portfolio:ambient-scene", { detail: { section: mapped } }),
                );
              }
            }
          },
          {
            rootMargin: "-15% 0px -38% 0px",
            threshold: [0, 0.12, 0.3, 0.55],
          },
        );

        sections.forEach((section) => observer.observe(section));
        listenerCleanups.push(() => observer.disconnect());
      }

      if (effectiveReducedMotion) {
        root.querySelectorAll<HTMLVideoElement>(".ambient-video").forEach((v) => v.pause());
        return () => {
          listenerCleanups.forEach((cleanup) => cleanup());
        };
      }

      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        lerp: 0.08,
      });

      const progressBar = root.querySelector<HTMLElement>(".scroll-progress-bar");
      const updateScroll = () => {
        ScrollTrigger.update();
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        if (progressBar) {
          progressBar.style.transform = `scaleX(${progress})`;
        }
        root.style.setProperty("--scroll-sheen", `${(12 + progress * 76).toFixed(1)}%`);
      };
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", updateScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Smooth Lenis anchor navigation.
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
          offset: href === "#top" ? 0 : -84,
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      };
      root.addEventListener("click", handleAnchorClick);
      listenerCleanups.push(() => root.removeEventListener("click", handleAnchorClick));

      // Header glass elevation on scroll.
      const header = root.querySelector<HTMLElement>(".site-header");
      if (header) {
        ScrollTrigger.create({
          start: "top -40",
          end: 99999,
          onToggle: (self) => {
            header.classList.toggle("site-header--scrolled", self.isActive);
          },
        });
      }

      // 1. Hero intro & actions focus-pull reveal.
      const heroItems = gsap.utils.toArray<HTMLElement>(".hero-reveal", root);
      gsap.fromTo(
        heroItems,
        { y: 26, opacity: 0, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.05,
          stagger: 0.1,
          ease: "expo.out",
          delay: 0.2,
          clearProps: "transform,filter",
        },
      );

      // 2. Hero slow-dolly camera drift (independent speeds).
      const heroSection = root.querySelector<HTMLElement>(".hero-section");
      const heroCopyText = root.querySelector<HTMLElement>(".hero-copy-text");
      const heroActions = root.querySelector<HTMLElement>(".hero-actions");
      if (heroSection && heroCopyText) {
        gsap.to(heroCopyText, {
          y: -92,
          scale: 0.92,
          opacity: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
      if (heroSection && heroActions) {
        gsap.to(heroActions, {
          y: -44,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // 3. Ambient video slow dolly zoom-in + scroll-reactive glows.
      const ambientStage = root.querySelector<HTMLElement>(".ambient-video-stage");
      if (ambientStage) {
        gsap.to(ambientStage, {
          yPercent: 8,
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        });
      }

      const orbOne = root.querySelector<HTMLElement>(".ambient-orb--one");
      const orbTwo = root.querySelector<HTMLElement>(".ambient-orb--two");
      const orbThree = root.querySelector<HTMLElement>(".ambient-orb--three");
      if (orbOne) {
        gsap.to(orbOne, {
          yPercent: 34,
          scale: 1.16,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
        });
      }
      if (orbTwo) {
        gsap.to(orbTwo, {
          yPercent: -30,
          xPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
        });
      }
      if (orbThree) {
        gsap.to(orbThree, {
          yPercent: -36,
          scale: 1.22,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
        });
      }

      // 4. Selected Work: staggered gallery camera depths.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 701px)", () => {
        gsap.utils.toArray<HTMLElement>(".work-card", root).forEach((card, index) => {
          const profile = WORK_DEPTH_PROFILES[index % WORK_DEPTH_PROFILES.length];
          gsap.fromTo(
            card,
            {
              "--scroll-x": `${profile.xFrom}px`,
              "--scroll-y": `${profile.yFrom}px`,
              "--scroll-scale": profile.sFrom,
              "--scroll-ry": `${profile.ryFrom}deg`,
            },
            {
              "--scroll-x": `${profile.xTo}px`,
              "--scroll-y": `${profile.yTo}px`,
              "--scroll-scale": profile.sTo,
              "--scroll-ry": `${profile.ryTo}deg`,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            },
          );
        });
      });

      gsap.utils.toArray<HTMLElement>(".work-image", root).forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: 8.5 },
          {
            yPercent: -8.5,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".work-card") ?? image,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });

      // 5. Big Quote section: floating Liquid Glass panel + word-by-word illumination.
      const interlude = root.querySelector<HTMLElement>(".interlude");
      const interludeGlass = root.querySelector<HTMLElement>(".interlude-glass");
      const interludeRing = root.querySelector<HTMLElement>(".interlude-ring");
      const quoteWords = gsap.utils.toArray<HTMLElement>(".quote-word", root);
      if (interlude && interludeGlass) {
        gsap.fromTo(
          interludeGlass,
          { y: 64, scale: 0.91 },
          {
            y: -64,
            scale: 1.04,
            ease: "none",
            scrollTrigger: { trigger: interlude, start: "top bottom", end: "bottom top", scrub: 0.7 },
          },
        );
      }
      if (interlude && quoteWords.length > 0) {
        gsap.fromTo(
          quoteWords,
          { opacity: 0.24 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: interlude, start: "top 78%", end: "center 48%", scrub: 0.6 },
          },
        );
      }
      if (interlude && interludeRing) {
        gsap.fromTo(
          interludeRing,
          { y: -42, scale: 0.9 },
          {
            y: 42,
            scale: 1.1,
            ease: "none",
            scrollTrigger: { trigger: interlude, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }

      // 6. Showreel section: strongest cinematic camera push-in.
      const showreelSection = root.querySelector<HTMLElement>(".showreel-section");
      const showreelFrame = root.querySelector<HTMLElement>(".showreel-frame");
      const showreelVideo = root.querySelector<HTMLElement>(".showreel-video");
      if (showreelSection && showreelFrame) {
        gsap.fromTo(
          showreelFrame,
          { scale: 0.84, y: 54 },
          {
            scale: 1.02,
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: showreelSection,
              start: "top 95%",
              end: "center 42%",
              scrub: 0.75,
            },
          },
        );
      }
      if (showreelSection && showreelVideo) {
        gsap.fromTo(
          showreelVideo,
          { "--reel-scale": 1.0, "--reel-pan": "-2.2%" },
          {
            "--reel-scale": 1.16,
            "--reel-pan": "2.2%",
            ease: "none",
            scrollTrigger: {
              trigger: showreelSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
            },
          },
        );
      }

      // 7. About + Contact continuity parallax.
      const aboutSection = root.querySelector<HTMLElement>(".about-section");
      const aboutImage = root.querySelector<HTMLElement>(".about-image");
      const aboutCopy = root.querySelector<HTMLElement>(".about-copy");
      if (aboutSection && aboutImage) {
        gsap.fromTo(
          aboutImage,
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: { trigger: aboutSection, start: "top bottom", end: "bottom top", scrub: 0.7 },
          },
        );
      }
      if (aboutSection && aboutCopy) {
        gsap.fromTo(
          aboutCopy,
          { y: -24 },
          {
            y: 24,
            ease: "none",
            scrollTrigger: { trigger: aboutSection, start: "top bottom", end: "bottom top", scrub: 0.7 },
          },
        );
      }

      const contactSection = root.querySelector<HTMLElement>(".contact-section");
      const contactInner = root.querySelector<HTMLElement>(".contact-inner");
      if (contactSection && contactInner) {
        gsap.fromTo(
          contactInner,
          { scale: 0.92, y: 46 },
          {
            scale: 1,
            y: -6,
            ease: "none",
            scrollTrigger: { trigger: contactSection, start: "top 95%", end: "center 58%", scrub: 0.75 },
          },
        );
      }

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      listenerCleanups.push(() => window.clearTimeout(refreshTimer));

      const supportsFinePointer = window.matchMedia("(any-pointer: fine)").matches;

      // Ambient orb subtle pointer drift.
      const orbs = gsap.utils.toArray<HTMLElement>(".ambient-orb", root);
      if (supportsFinePointer && orbs.length > 0) {
        const moveFirstOrbX = gsap.quickTo(orbs[0], "x", { duration: 1.4, ease: "power2.out" });
        const moveSecondOrbX = orbs[1]
          ? gsap.quickTo(orbs[1], "x", { duration: 1.6, ease: "power2.out" })
          : null;
        const moveThirdOrbX = orbs[2]
          ? gsap.quickTo(orbs[2], "x", { duration: 1.8, ease: "power2.out" })
          : null;
        const moveAmbient = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          const x = (event.clientX / window.innerWidth - 0.5) * 44;
          moveFirstOrbX(x);
          moveSecondOrbX?.(-x * 0.65);
          moveThirdOrbX?.(x * 0.5);
        };
        const resetAmbient = () => {
          moveFirstOrbX(0);
          moveSecondOrbX?.(0);
          moveThirdOrbX?.(0);
        };
        window.addEventListener("pointermove", moveAmbient, { passive: true });
        document.documentElement.addEventListener("pointerleave", resetAmbient);
        listenerCleanups.push(() => {
          window.removeEventListener("pointermove", moveAmbient);
          document.documentElement.removeEventListener("pointerleave", resetAmbient);
        });
      }

      // 8. Precision Crosshair + Soft Glowing Circular Custom Cursor.
      const cursor = root.querySelector<HTMLElement>(".custom-cursor");
      const crosshair = root.querySelector<HTMLElement>(".cursor-crosshair");
      const ring = root.querySelector<HTMLElement>(".cursor-ring");
      const cursorLabel = root.querySelector<HTMLElement>(".cursor-label");
      if (cursor && crosshair && ring && cursorLabel && supportsFinePointer) {
        const moveRingX = gsap.quickTo(ring, "x", { duration: 0.2, ease: "power3.out" });
        const moveRingY = gsap.quickTo(ring, "y", { duration: 0.2, ease: "power3.out" });

        const applyCursorTarget = (target: Element | null) => {
          const nativeRegion = target?.closest("[data-cursor-native='true']");
          if (nativeRegion) {
            cursor.classList.add("cursor--hidden");
            cursor.classList.remove("cursor--active", "cursor--media", "cursor--light");
            cursorLabel.textContent = "";
            return;
          }

          cursor.classList.remove("cursor--hidden");
          const mediaTarget = target?.closest<HTMLElement>("[data-cursor]");
          const interactiveTarget = target?.closest("a, button");
          const lightTarget = target?.closest("[data-cursor-light='true']");
          cursor.classList.toggle("cursor--active", Boolean(mediaTarget || interactiveTarget));
          cursor.classList.toggle("cursor--media", Boolean(mediaTarget));
          cursor.classList.toggle("cursor--light", Boolean(lightTarget) && !mediaTarget);
          cursorLabel.textContent = mediaTarget?.dataset.cursor ?? "";
        };

        const moveCursor = (event: PointerEvent) => {
          if (event.pointerType === "touch" || window.innerWidth <= 700) {
            document.documentElement.classList.remove("has-custom-cursor");
            cursor.classList.remove("cursor--ready");
            return;
          }

          document.documentElement.classList.add("has-custom-cursor");
          gsap.set(crosshair, { x: event.clientX, y: event.clientY });

          const rawTarget = event.target instanceof Element ? event.target : null;
          if (rawTarget?.closest("[data-cursor-native='true']")) {
            cursor.classList.add("cursor--hidden");
            return;
          }

          const interactive = rawTarget?.closest("a, button") ?? null;
          const mediaTarget = rawTarget?.closest("[data-cursor]") ?? null;
          const bounds = interactive ? interactive.getBoundingClientRect() : null;
          const strength = mediaTarget ? 0.045 : 0.16;
          const magnetX = bounds
            ? (bounds.left + bounds.width / 2 - event.clientX) * strength
            : 0;
          const magnetY = bounds
            ? (bounds.top + bounds.height / 2 - event.clientY) * strength
            : 0;

          moveRingX(event.clientX + magnetX);
          moveRingY(event.clientY + magnetY);
          cursor.classList.add("cursor--ready");
          cursor.classList.remove("cursor--hidden");
          applyCursorTarget(rawTarget);
        };

        const resetCursorState = () => {
          cursor.classList.remove("cursor--ready", "cursor--active", "cursor--media", "cursor--light");
          cursorLabel.textContent = "";
        };

        window.addEventListener("pointermove", moveCursor, { passive: true });
        document.documentElement.addEventListener("pointerleave", resetCursorState);
        listenerCleanups.push(() => {
          document.documentElement.classList.remove("has-custom-cursor");
          window.removeEventListener("pointermove", moveCursor);
          document.documentElement.removeEventListener("pointerleave", resetCursorState);
        });
      }

      // 9. Pointer-driven specular sheen + magnetic lean on buttons + 3D tilt on cards.
      if (supportsFinePointer) {
        let activeTiltCard: HTMLElement | null = null;
        let activeMagnet: HTMLElement | null = null;

        const resetCardTilt = (card: HTMLElement | null) => {
          if (!card) return;
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        };

        const resetMagnet = (el: HTMLElement | null) => {
          if (!el) return;
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        };

        const handlePointerOptics = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          const rawTarget = event.target instanceof Element ? event.target : null;

          const specular = rawTarget?.closest<HTMLElement>(".glass-specular, .work-card");
          if (specular) {
            const bounds = specular.getBoundingClientRect();
            specular.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
            specular.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
          }

          const card = rawTarget?.closest<HTMLElement>(".work-card") ?? null;
          if (activeTiltCard && activeTiltCard !== card) {
            resetCardTilt(activeTiltCard);
            activeTiltCard = null;
          }
          if (card) {
            activeTiltCard = card;
            const bounds = card.getBoundingClientRect();
            const normX = (event.clientX - bounds.left) / bounds.width - 0.5;
            const normY = (event.clientY - bounds.top) / bounds.height - 0.5;
            card.style.setProperty("--tilt-y", `${(normX * 5.2).toFixed(2)}deg`);
            card.style.setProperty("--tilt-x", `${(-normY * 5.2).toFixed(2)}deg`);
          }

          const magnet = rawTarget?.closest<HTMLElement>(".magnetic-target") ?? null;
          if (activeMagnet && activeMagnet !== magnet) {
            resetMagnet(activeMagnet);
            activeMagnet = null;
          }
          if (magnet) {
            activeMagnet = magnet;
            const bounds = magnet.getBoundingClientRect();
            const dx = (event.clientX - (bounds.left + bounds.width / 2)) * 0.18;
            const dy = (event.clientY - (bounds.top + bounds.height / 2)) * 0.18;
            magnet.style.setProperty("--mag-x", `${Math.max(-7, Math.min(7, dx)).toFixed(2)}px`);
            magnet.style.setProperty("--mag-y", `${Math.max(-7, Math.min(7, dy)).toFixed(2)}px`);
          }
        };

        const clearAllOptics = () => {
          resetCardTilt(activeTiltCard);
          resetMagnet(activeMagnet);
          activeTiltCard = null;
          activeMagnet = null;
        };

        window.addEventListener("pointermove", handlePointerOptics, { passive: true });
        document.documentElement.addEventListener("pointerleave", clearAllOptics);
        listenerCleanups.push(() => {
          window.removeEventListener("pointermove", handlePointerOptics);
          document.documentElement.removeEventListener("pointerleave", clearAllOptics);
        });
      }

      return () => {
        mm.revert();
        listenerCleanups.forEach((cleanup) => cleanup());
        lenis.off("scroll", updateScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { scope, dependencies: [effectiveReducedMotion], revertOnUpdate: true },
  );

  return (
    <div className="experience-shell" ref={scope}>
      <div className="scroll-progress-track" aria-hidden="true">
        <span className="scroll-progress-bar" />
      </div>
      <LightRays />
      <ClickSpark />
      {children}
      {osReducedMotion && (
        <button
          type="button"
          className="motion-override-pill glass-panel"
          onClick={() => setMotionOverride((prev) => !prev)}
        >
          <LightRayIcon size={14} aria-hidden="true" />
          <span>
            {motionOverride
              ? "Motion preview on · Pause"
              : "OS reduced motion · Enable animations"}
          </span>
        </button>
      )}
      <div className="custom-cursor" aria-hidden="true">
        <span className="cursor-crosshair" />
        <span className="cursor-ring">
          <span className="cursor-label" />
        </span>
      </div>
    </div>
  );
}
