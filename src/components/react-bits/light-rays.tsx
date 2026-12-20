"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * React Bits–inspired LightRays atmospheric backdrop.
 * Soft volumetric cinema light beams drifting gently from above so Liquid Glass panels refract real light.
 */
export function LightRays() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const prefersReduced =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.motionOverride !== "on";
      if (prefersReduced) return;

      const beams = gsap.utils.toArray<HTMLElement>(".rb-light-beam", root);
      beams.forEach((beam, index) => {
        gsap.to(beam, {
          rotation: index % 2 === 0 ? "+=5" : "-=5",
          opacity: index % 2 === 0 ? 0.24 : 0.16,
          duration: 7 + index * 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="rb-light-rays" aria-hidden="true">
      <span className="rb-light-beam rb-light-beam--one" />
      <span className="rb-light-beam rb-light-beam--two" />
      <span className="rb-light-beam rb-light-beam--three" />
    </div>
  );
}
