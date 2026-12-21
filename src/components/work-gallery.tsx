"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { WorkItem } from "@/data/media";

interface WorkGalleryProps {
  items: readonly WorkItem[];
}

type MediumFilter = "all" | "photography" | "film";

export function WorkGallery({ items }: WorkGalleryProps) {
  const [filter, setFilter] = useState<MediumFilter>("all");
  const filteredItems =
    filter === "all" ? items : items.filter((item) => item.medium === filter);
  const viewableItems = items.filter((item) => item.action === "View");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = activeIndex !== null ? viewableItems[activeIndex] : null;

  const counts = {
    all: items.length,
    photography: items.filter((i) => i.medium === "photography").length,
    film: items.filter((i) => i.medium === "film").length,
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % viewableItems.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + viewableItems.length) % viewableItems.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeIndex, viewableItems.length]);

  const openLightbox = (item: WorkItem, trigger: HTMLButtonElement) => {
    const idx = viewableItems.findIndex((entry) => entry.title === item.title);
    if (idx === -1) return;
    lastTriggerRef.current = trigger;
    setActiveIndex(idx);
  };

  const stepLightbox = (direction: 1 | -1) => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + direction + viewableItems.length) % viewableItems.length,
    );
  };

  const selectShowreelClip = (clipId?: string) => {
    if (!clipId) return;
    window.dispatchEvent(
      new CustomEvent("portfolio:select-showreel", { detail: { clipId } }),
    );
  };

  return (
    <>
      <div className="archive-tabs" role="tablist" aria-label="Filter archive by medium">
        {(
          [
            { id: "all", label: "All Works", count: counts.all },
            { id: "photography", label: "Photography", count: counts.photography },
            { id: "film", label: "Moving Image", count: counts.film },
          ] as const
        ).map((tab) => {
          const isSelected = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`archive-tab${isSelected ? " is-selected" : ""}`}
              onClick={() => setFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="archive-tab-count">0{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div className={`monograph-grid${filter !== "all" ? " monograph-grid--filtered" : ""}`}>
        {filteredItems.map((item) => {
          const isFilm = item.action === "Play";
          const spanClass = filter === "all" ? `plate--${item.span}` : "plate--filtered";

          const figure = (
            <>
              <div className="plate-media shutter-reveal">
                <Image
                  className="plate-image parallax-media"
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 48vw"
                />
              </div>
              <div className="plate-caption">
                <div className="plate-caption-left">
                  <span className="plate-number">{item.plate}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="plate-caption-right">
                  <span className="plate-meta">
                    {item.category} · {item.year}
                  </span>
                  <span className="plate-action" aria-hidden="true">
                    {isFilm ? "Watch" : "View"} ↗
                  </span>
                </div>
              </div>
            </>
          );

          if (isFilm) {
            return (
              <a
                key={item.title}
                className={`plate-card ${spanClass}`}
                href="#showreel"
                onClick={() => selectShowreelClip(item.showreelClipId)}
              >
                {figure}
              </a>
            );
          }

          return (
            <button
              key={item.title}
              type="button"
              className={`plate-card ${spanClass}`}
              aria-label={`Inspect plate ${item.plate}: ${item.title}`}
              onClick={(event) => openLightbox(item, event.currentTarget)}
            >
              {figure}
            </button>
          );
        })}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="archival-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="archival-lightbox-inner">
            <div className="archival-lightbox-bar">
              <div className="archival-lightbox-id">
                <span className="mono-label">
                  Plate {activeItem.plate} · 0{activeIndex + 1} / 0{viewableItems.length}
                </span>
                <h3 id="lightbox-title">{activeItem.title}</h3>
              </div>
              <div className="archival-lightbox-controls">
                <button
                  type="button"
                  className="lightbox-text-btn"
                  onClick={() => stepLightbox(-1)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="lightbox-text-btn"
                  onClick={() => stepLightbox(1)}
                >
                  Next
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="lightbox-text-btn lightbox-text-btn--close"
                  onClick={() => setActiveIndex(null)}
                >
                  Close ✕
                </button>
              </div>
            </div>

            <div className="archival-lightbox-stage">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                className="archival-lightbox-img"
                sizes="94vw"
                priority
              />
            </div>

            <div className="archival-lightbox-foot">
              <p>{activeItem.alt}</p>
              <a
                href={activeItem.image}
                target="_blank"
                rel="noreferrer"
                className="editorial-link editorial-link--light"
              >
                Open original file ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
