"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SiteExperience({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const listenerCleanups: Array<() => void> = [];

      // Scroll-spy active nav.
      const navLinks = Array.from(
        root.querySelectorAll<HTMLAnchorElement>(
          ".glass-nav a[href^='#'], .bottom-nav a[href^='#']",
        ),
      );
      const setActiveHref = (activeHref: string) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === activeHref;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      };
      setActiveHref("#top");

      // Scroll-reveal: elements pop up as they enter the viewport.
      const reveals = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
      if ("IntersectionObserver" in window && reveals.length > 0) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "-10% 0px -10% 0px", threshold: 0.08 },
        );
        reveals.forEach((el) => observer.observe(el));
        listenerCleanups.push(() => observer.disconnect());
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return () => {
          listenerCleanups.forEach((cleanup) => cleanup());
        };
      }

      // Lenis smooth scroll driven by GSAP ticker (single loop).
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
        if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
        root.style.setProperty("--scroll-sheen", `${(12 + progress * 76).toFixed(1)}%`);
      };
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", updateScroll);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Smooth anchor navigation.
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
          duration: 1.1,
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
            header.classList.toggle("scrolled", self.isActive);
          },
        });
      }

      // Hero entrance (transform + opacity only).
      gsap.utils.toArray<HTMLElement>(".hero-reveal", root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", clearProps: "transform,opacity" },
        );
      });

      // Pinned Apple-style beats.
      gsap.utils.toArray<HTMLElement>(".pinned", root).forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
        });
      });

      // Pinned hero fade: hero content fades out as scroll progresses within pin.
      const heroSection = root.querySelector<HTMLElement>(".pinned--hero");
      const heroCopy = root.querySelector<HTMLElement>(".hero-copy");
      const heroIntro = root.querySelector<HTMLElement>(".hero-intro");
      const heroActions = root.querySelector<HTMLElement>(".hero-actions");
      const heroFooter = root.querySelector<HTMLElement>(".hero-footer-bar");
      if (heroSection && heroCopy) {
        gsap.to(heroCopy, {
          opacity: 0,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
      if (heroSection && heroIntro) {
        gsap.to(heroIntro, {
          opacity: 0,
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
      if (heroSection && heroActions) {
        gsap.to(heroActions, {
          opacity: 0,
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
      if (heroSection && heroFooter) {
        gsap.to(heroFooter, {
          opacity: 0,
          y: -10,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // Pointer-driven specular sheen + magnetic lean.
      const supportsFinePointer = window.matchMedia("(any-pointer: fine)").matches;
      if (supportsFinePointer) {
        let activeMagnet: HTMLElement | null = null;
        const resetMagnet = (el: HTMLElement | null) => {
          if (!el) return;
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        };
        const handlePointerOptics = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          const rawTarget = event.target instanceof Element ? event.target : null;
          const specular = rawTarget?.closest<HTMLElement>(".glass-specular");
          if (specular) {
            const bounds = specular.getBoundingClientRect();
            specular.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
            specular.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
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
          resetMagnet(activeMagnet);
          activeMagnet = null;
        };
        window.addEventListener("pointermove", handlePointerOptics, { passive: true });
        document.documentElement.addEventListener("pointerleave", clearAllOptics);
        listenerCleanups.push(() => {
          window.removeEventListener("pointermove", handlePointerOptics);
          document.documentElement.removeEventListener("pointerleave", clearAllOptics);
        });
      }

      // Custom cursor (desktop fine pointer only).
      const cursor = root.querySelector<HTMLElement>(".custom-cursor");
      const crosshair = root.querySelector<HTMLElement>(".cursor-crosshair");
      const ring = root.querySelector<HTMLElement>(".cursor-ring");
      if (cursor && crosshair && ring && supportsFinePointer) {
        const moveRingX = gsap.quickTo(ring, "x", { duration: 0.2, ease: "power3.out" });
        const moveRingY = gsap.quickTo(ring, "y", { duration: 0.2, ease: "power3.out" });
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
          cursor.classList.remove("cursor--hidden");
          const interactive = rawTarget?.closest("a, button") ?? null;
          const bounds = interactive ? interactive.getBoundingClientRect() : null;
          const strength = 0.16;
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
        };
        const resetCursorState = () => {
          cursor.classList.remove("cursor--ready", "cursor--hidden");
        };
        window.addEventListener("pointermove", moveCursor, { passive: true });
        document.documentElement.addEventListener("pointerleave", resetCursorState);
        listenerCleanups.push(() => {
          document.documentElement.classList.remove("has-custom-cursor");
          window.removeEventListener("pointermove", moveCursor);
          document.documentElement.removeEventListener("pointerleave", resetCursorState);
        });
      }

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      listenerCleanups.push(() => window.clearTimeout(refreshTimer));

      return () => {
        listenerCleanups.forEach((cleanup) => cleanup());
        lenis.off("scroll", updateScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { scope },
  );

  return (
    <div className="experience-shell" ref={scope}>
      <div className="scroll-progress-track" aria-hidden="true">
        <span className="scroll-progress-bar" />
      </div>
      {children}
      <div className="custom-cursor" aria-hidden="true">
        <span className="cursor-crosshair" />
        <span className="cursor-ring" />
      </div>
    </div>
  );
}
