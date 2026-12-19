"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { WorkItem } from "@/data/media";
import {
  ChevronDirectionIcon,
  CinemaPlayIcon,
  CloseFrameIcon,
  DirectionArrowIcon,
} from "@/components/cinema-icons";

interface WorkGalleryProps {
  items: readonly WorkItem[];
}

type MediumFilter = "all" | "photography" | "film";

interface OriginDelta {
  dx: number;
  dy: number;
  scaleX: number;
  scaleY: number;
}

const FILTER_OPTIONS: ReadonlyArray<{ id: MediumFilter; label: string }> = [
  { id: "all", label: "All work" },
  { id: "photography", label: "Photography" },
  { id: "film", label: "Film" },
];

export function WorkGallery({ items }: WorkGalleryProps) {
  const [filter, setFilter] = useState<MediumFilter>("all");
  const filteredItems =
    filter === "all" ? items : items.filter((item) => item.medium === filter);
  const viewableItems = items.filter((item) => item.action === "View");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [originDelta, setOriginDelta] = useState<OriginDelta | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = activeIndex !== null ? viewableItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) {
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setOriginDelta(null);
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % viewableItems.length,
        );
      } else if (event.key === "ArrowLeft") {
        setOriginDelta(null);
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + viewableItems.length) % viewableItems.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeIndex, viewableItems.length]);

  const openLightbox = (item: WorkItem, trigger: HTMLButtonElement) => {
    const idx = viewableItems.findIndex((entry) => entry.title === item.title);
    if (idx === -1) return;

    lastTriggerRef.current = trigger;
    const rect = trigger.getBoundingClientRect();
    const targetW = Math.min(1080, window.innerWidth * 0.92);
    const targetH = Math.min(780, window.innerHeight * 0.86);
    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const scaleX = Math.max(0.28, Math.min(0.92, rect.width / targetW));
    const scaleY = Math.max(0.28, Math.min(0.92, rect.height / targetH));

    setOriginDelta({ dx, dy, scaleX, scaleY });
    setIsVisible(false);
    setActiveIndex(idx);
  };

  const stepLightbox = (direction: 1 | -1) => {
    setOriginDelta(null);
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

  const lightboxPanelStyle =
    !isVisible && originDelta
      ? {
          transform: `translate3d(${originDelta.dx}px, ${originDelta.dy}px, 0) scale(${originDelta.scaleX}, ${originDelta.scaleY})`,
          opacity: 0.25,
          filter: "blur(10px)",
        }
      : undefined;

  return (
    <>
      <div
        className="segmented-glass glass-panel"
        role="tablist"
        aria-label="Filter selected work"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-cursor-light={isSelected ? "true" : undefined}
              className={`segmented-glass-btn${isSelected ? " is-selected" : ""}`}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className={`work-grid${filter !== "all" ? " work-grid--filtered" : ""}`}>
        {filteredItems.map((item, idx) => {
          const isFilm = item.action === "Play";
          const content = (
            <>
              <div className="work-image-wrap">
                <Image
                  className="work-image"
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 42vw"
                />
                <span className="work-image-shade" aria-hidden="true" />
                {isFilm && (
                  <span className="work-pill">
                    <CinemaPlayIcon size={12} aria-hidden="true" />
                    Film
                  </span>
                )}
              </div>
              <div className="work-meta">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                </div>
                <span className="work-meta-icon" aria-hidden="true">
                  {isFilm ? (
                    <CinemaPlayIcon size={14} />
                  ) : (
                    <DirectionArrowIcon size={16} />
                  )}
                </span>
              </div>
            </>
          );

          const layoutClass = filter === "all" ? item.layout : "work-card--filtered";

          if (isFilm) {
            return (
              <a
                key={item.title}
                className={`work-card glass-panel--light ${layoutClass}`}
                data-cursor="Play"
                data-depth-slot={idx}
                href="#showreel"
                onClick={() => selectShowreelClip(item.showreelClipId)}
              >
                {content}
              </a>
            );
          }

          return (
            <button
              key={item.title}
              type="button"
              className={`work-card glass-panel--light ${layoutClass}`}
              data-cursor="View"
              data-depth-slot={idx}
              aria-label={`View ${item.title} (${item.category})`}
              onClick={(event) => openLightbox(item, event.currentTarget)}
            >
              {content}
            </button>
          );
        })}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className={`lightbox-backdrop${isVisible ? " is-open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          data-cursor-native="true"
          data-lenis-prevent
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <div
            className={`lightbox-panel glass-panel glass-panel--strong${isVisible ? " is-open" : ""}`}
            style={lightboxPanelStyle}
          >
            <div className="lightbox-header">
              <div>
                <h3 id="lightbox-title">{activeItem.title}</h3>
                <p>{activeItem.category}</p>
              </div>
              <div className="lightbox-controls">
                <span className="lightbox-counter" aria-live="polite">
                  {activeIndex + 1} / {viewableItems.length}
                </span>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Previous frame"
                  onClick={() => stepLightbox(-1)}
                >
                  <ChevronDirectionIcon direction="left" size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Next frame"
                  onClick={() => stepLightbox(1)}
                >
                  <ChevronDirectionIcon direction="right" size={18} aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Close lightbox"
                  onClick={() => setActiveIndex(null)}
                >
                  <CloseFrameIcon size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                className="lightbox-image"
                sizes="92vw"
                priority
              />
            </div>

            <div className="lightbox-footer">
              <p>{activeItem.alt}</p>
              <a
                className="lightbox-source-link"
                href={activeItem.image}
                target="_blank"
                rel="noreferrer"
              >
                Open full frame <DirectionArrowIcon size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
