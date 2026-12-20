"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { BackgroundVideoItem } from "@/data/media";
import {
  CinemaPauseIcon,
  CinemaPlayIcon,
  NextSceneIcon,
} from "@/components/cinema-icons";

interface AmbientReelProps {
  videos: readonly BackgroundVideoItem[];
}

const AUTO_CYCLE_MS = 18000;

export function AmbientReel({ videos }: AmbientReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [motionOverride, setMotionOverride] = useState(false);
  const [showreelPlaying, setShowreelPlaying] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const manualOverrideUntil = useRef<number>(0);

  const reducedMotion = osReducedMotion && !motionOverride;
  const shouldPausePlayback = reducedMotion || isPaused || showreelPlaying || tabHidden;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPref = () => {
      setOsReducedMotion(mediaQuery.matches);
    };
    syncMotionPref();
    mediaQuery.addEventListener("change", syncMotionPref);

    const handleMotionOverride = (event: Event) => {
      const custom = event as CustomEvent<{ enabled?: boolean }>;
      setMotionOverride(Boolean(custom.detail?.enabled));
    };
    const handleShowreelPlaying = (event: Event) => {
      const custom = event as CustomEvent<{ playing?: boolean }>;
      setShowreelPlaying(Boolean(custom.detail?.playing));
    };
    const handleVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };

    window.addEventListener("portfolio:motion-override", handleMotionOverride);
    window.addEventListener("portfolio:showreel-playing", handleShowreelPlaying);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mediaQuery.removeEventListener("change", syncMotionPref);
      window.removeEventListener("portfolio:motion-override", handleMotionOverride);
      window.removeEventListener("portfolio:showreel-playing", handleShowreelPlaying);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const advanceScene = useCallback(() => {
    setActiveIndex((current) => (current + 1) % videos.length);
  }, [videos.length]);

  // Systematic scroll-driven background video chapter switching.
  useEffect(() => {
    const handleScrollScene = (event: Event) => {
      if (Date.now() < manualOverrideUntil.current) return;
      const customEvent = event as CustomEvent<{ section?: string }>;
      const section = customEvent.detail?.section;
      if (!section) return;
      const idx = videos.findIndex((video) => video.section === section);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    };

    window.addEventListener("portfolio:ambient-scene", handleScrollScene);
    return () => {
      window.removeEventListener("portfolio:ambient-scene", handleScrollScene);
    };
  }, [videos]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex && !shouldPausePlayback) {
        if (video.ended) video.currentTime = 0;
        void video.play().catch(() => {
          // Autoplay fallback handled by poster image.
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex, shouldPausePlayback]);

  // Continuous background looping cycle even when user stays in one section.
  useEffect(() => {
    if (shouldPausePlayback || videos.length <= 1) return;
    const timer = window.setInterval(advanceScene, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [advanceScene, shouldPausePlayback, videos.length, activeIndex]);

  const currentVideo = videos[activeIndex] ?? videos[0];

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-video-stage">
          <img
            className="ambient-poster-fallback"
            src={currentVideo.poster}
            alt=""
            decoding="async"
          />
          {videos.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <video
                key={item.id}
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                className={`ambient-video${isActive ? " is-active" : ""}`}
                src={item.src}
                poster={item.poster}
                autoPlay={!reducedMotion && isActive}
                muted
                loop
                playsInline
                preload={isActive ? "metadata" : "none"}
              />
            );
          })}
        </div>
        <div className="ambient-video-shade" />
        <div className="ambient-orb ambient-orb--one" />
        <div className="ambient-orb ambient-orb--two" />
        <div className="ambient-orb ambient-orb--three" />
        <div className="ambient-grain" />
      </div>

      {!reducedMotion && videos.length > 1 && (
        <aside
          className="ambient-dock glass-panel"
          aria-label="Ambient background reel controls"
        >
          <span
            className={`ambient-live-dot${isPaused ? " is-paused" : ""}`}
            aria-hidden="true"
          />
          <div className="ambient-dock-meta">
            <span className="ambient-dock-count">
              0{activeIndex + 1} / 0{videos.length}
            </span>
            <span className="ambient-dock-title">{currentVideo.title}</span>
          </div>
          <div className="ambient-dock-actions">
            <button
              type="button"
              className="ambient-dock-btn"
              aria-label={isPaused ? "Resume background reel" : "Pause background reel"}
              onClick={() => setIsPaused((paused) => !paused)}
            >
              {isPaused ? (
                <CinemaPlayIcon size={13} aria-hidden="true" />
              ) : (
                <CinemaPauseIcon size={13} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="ambient-dock-btn"
              aria-label="Next ambient background scene"
              onClick={() => {
                manualOverrideUntil.current = Date.now() + 8000;
                setIsPaused(false);
                advanceScene();
              }}
            >
              <NextSceneIcon size={13} aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
