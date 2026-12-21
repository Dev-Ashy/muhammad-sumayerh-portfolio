"use client";

import { useEffect, useRef, useState } from "react";
import type { ShowreelClip } from "@/data/media";

interface ShowreelPlayerProps {
  clips: readonly ShowreelClip[];
}

export function ShowreelPlayer({ clips }: ShowreelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeClipId, setActiveClipId] = useState(clips[0]?.id ?? "");
  const [hasStarted, setHasStarted] = useState(false);

  const activeClip =
    clips.find((clip) => clip.id === activeClipId) ?? clips[0];

  useEffect(() => {
    const handleExternalSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ clipId?: string }>;
      const requestedId = customEvent.detail?.clipId;
      if (!requestedId) return;
      if (clips.some((clip) => clip.id === requestedId)) {
        setActiveClipId(requestedId);
        setHasStarted(false);
      }
    };

    window.addEventListener("portfolio:select-showreel", handleExternalSelect);
    return () => {
      window.removeEventListener("portfolio:select-showreel", handleExternalSelect);
    };
  }, [clips]);

  const handleSelectClip = (clipId: string) => {
    if (clipId === activeClip.id) return;
    setActiveClipId(clipId);
    setHasStarted(false);
  };

  const handleStart = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    void video.play().catch(() => {
      // Native controls remain accessible if browser blocks autoplay.
    });
  };

  return (
    <div className="screening-room">
      <div className="screening-stage cinema-scale">
        <video
          key={activeClip.id}
          ref={videoRef}
          className="screening-video"
          src={activeClip.src}
          poster={activeClip.poster}
          controls={hasStarted}
          playsInline
          preload="metadata"
          aria-label={`Showreel: ${activeClip.title}`}
          onPlay={() => setHasStarted(true)}
        />

        {!hasStarted && (
          <button
            type="button"
            className="screening-poster-trigger"
            onClick={handleStart}
            aria-label={`Play ${activeClip.title}`}
          >
            <span className="screening-play-circle" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
            <span className="screening-play-label">
              Play Reel — {activeClip.title} ({activeClip.duration})
            </span>
          </button>
        )}
      </div>

      {clips.length > 1 && (
        <div
          className="reel-index"
          role="tablist"
          aria-label="Select moving image reel"
        >
          {clips.map((clip) => {
            const isSelected = clip.id === activeClip.id;
            return (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`reel-index-row${isSelected ? " is-selected" : ""}`}
                onClick={() => handleSelectClip(clip.id)}
              >
                <span className="reel-col-index">{clip.index}</span>
                <span className="reel-col-title">{clip.title}</span>
                <span className="reel-col-cat">{clip.category}</span>
                <span className="reel-col-year">{clip.year}</span>
                <span className="reel-col-dur">{clip.duration}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
