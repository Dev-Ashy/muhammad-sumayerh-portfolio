"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitBlurTextProps {
  text: string;
  accentWord?: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
  stagger?: number;
  breakAfterIndex?: number;
}

/**
 * React Bits–inspired BlurText / SplitText component.
 * Animates each word from soft blur + vertical offset into crisp editorial focus.
 */
export function SplitBlurText({
  text,
  accentWord,
  as: Tag = "h2",
  id,
  className = "",
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.065,
  breakAfterIndex,
}: SplitBlurTextProps) {
  const containerRef = useRef<HTMLHeadingElement | HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const prefersReduced =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.motionOverride !== "on";
      if (prefersReduced) return;

      const tokens = gsap.utils.toArray<HTMLElement>(".rb-word", el);
      if (tokens.length === 0) return;

      const animVars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.95,
        stagger,
        delay,
        ease: "expo.out",
        clearProps: "transform,filter",
      };

      if (triggerOnScroll) {
        animVars.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(
        tokens,
        { y: 26, opacity: 0, filter: "blur(10px)" },
        animVars,
      );
    },
    { scope: containerRef },
  );

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>}
      id={id}
      className={`rb-split-text ${className}`.trim()}
    >
      {words.map((word, index) => {
        const isAccent = accentWord && word === accentWord;
        return (
          <span key={`${word}-${index}`}>
            <span className="rb-word-wrap">
              <span className="rb-word">
                {isAccent ? <em>{word}</em> : word}
              </span>
            </span>
            {breakAfterIndex === index ? <br /> : index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}
