"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AnimatedContentProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  scale?: number;
  blur?: number;
  delay?: number;
  duration?: number;
}

/**
 * React Bits–inspired AnimatedContent wrapper.
 * Smoothly reveals content on scroll with exponential ease-out and optional focus blur.
 */
export function AnimatedContent({
  children,
  className = "",
  distance = 32,
  scale = 0.97,
  blur = 6,
  delay = 0,
  duration = 0.95,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const prefersReduced =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.motionOverride !== "on";
      if (prefersReduced) return;

      gsap.fromTo(
        el,
        {
          y: distance,
          scale,
          opacity: 0,
          filter: blur > 0 ? `blur(${blur}px)` : "none",
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration,
          delay,
          ease: "expo.out",
          clearProps: "transform,filter",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
