"use client";

import { useEffect, useRef, useState } from "react";
import type { ShowreelClip } from "@/data/media";
import { CinemaPlayIcon } from "@/components/cinema-icons";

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
      // Native controls remain visible if playback is blocked.
    });
  };

  return (
    <div className="showreel-shell">
      <div
        className={`showreel-frame glass-panel${hasStarted ? " is-playing" : ""}`}
        data-cursor={hasStarted ? undefined : "Play"}
        data-cursor-native={hasStarted ? "true" : undefined}
      >
        <video
          key={activeClip.id}
          ref={videoRef}
          className="showreel-video"
          src={activeClip.src}
          poster={activeClip.poster}
          controls={hasStarted}
          playsInline
          preload="metadata"
          aria-label={`Showreel: ${activeClip.title}`}
          onPlay={() => {
            setHasStarted(true);
            window.dispatchEvent(
              new CustomEvent("portfolio:showreel-playing", { detail: { playing: true } }),
            );
          }}
          onPause={() => {
            window.dispatchEvent(
              new CustomEvent("portfolio:showreel-playing", { detail: { playing: false } }),
            );
          }}
          onEnded={() => {
            window.dispatchEvent(
              new CustomEvent("portfolio:showreel-playing", { detail: { playing: false } }),
            );
          }}
        />

        {!hasStarted && (
          <button
            type="button"
            className="showreel-overlay"
            onClick={handleStart}
            aria-label={`Play ${activeClip.title}`}
          >
            <span className="showreel-play-btn magnetic-target" aria-hidden="true">
              <CinemaPlayIcon size={26} />
            </span>
            <span className="showreel-play-caption">
              Play · {activeClip.title}
            </span>
          </button>
        )}

        <span className="showreel-label" aria-hidden={hasStarted ? "true" : undefined}>
          {activeClip.title} · {activeClip.year} · {activeClip.duration}
        </span>
      </div>

      {clips.length > 1 && (
        <div
          className="reel-switcher"
          role="tablist"
          aria-label="Choose showreel chapter"
        >
          {clips.map((clip, index) => {
            const isSelected = clip.id === activeClip.id;
            return (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`reel-switcher-item glass-panel--light${isSelected ? " is-selected" : ""}`}
                onClick={() => handleSelectClip(clip.id)}
              >
                <span className="reel-switcher-index">0{index + 1}</span>
                <span className="reel-switcher-title">{clip.title}</span>
                <span className="reel-switcher-meta">{clip.duration}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
