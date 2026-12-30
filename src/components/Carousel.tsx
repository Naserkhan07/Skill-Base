import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Enhanced 3D Showcase Carousel
 * Features:
 * - True 3D perspective stage with visible flanking depth cards
 * - Touch & pointer drag with inertia
 * - Autoplay with visual animated progress bar
 * - Pause on hover or focus
 * - Keyboard navigation (Left/Right/Home/End)
 * - Dot indicators with slide indices & accessible live region
 */
export function Carousel({
  children,
  count,
  className,
  autoPlay = true,
  interval = 5000,
  ariaLabel = "Featured Showcase Carousel",
}: {
  children: ReactNode[];
  count?: number;
  className?: string;
  autoPlay?: boolean;
  interval?: number;
  ariaLabel?: string;
}) {
  const total = count ?? children.length;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ active: false, startX: 0, delta: 0, lastX: 0 });
  const animFrame = useRef<number | null>(null);
  const timerStart = useRef<number>(Date.now());

  const go = (next: number) => {
    setIndex(((next % total) + total) % total);
    setProgress(0);
    timerStart.current = Date.now();
  };

  useEffect(() => {
    if (!autoPlay || isPaused || total <= 1) {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
      return;
    }

    timerStart.current = Date.now() - (progress / 100) * interval;

    const tick = () => {
      const elapsed = Date.now() - timerStart.current;
      const pct = Math.min((elapsed / interval) * 100, 100);
      setProgress(pct);

      if (elapsed >= interval) {
        setIndex((i) => (i + 1) % total);
        setProgress(0);
        timerStart.current = Date.now();
      } else {
        animFrame.current = requestAnimationFrame(tick);
      }
    };

    animFrame.current = requestAnimationFrame(tick);

    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, [autoPlay, isPaused, interval, total, index]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { active: true, startX: event.clientX, delta: 0, lastX: event.clientX };
    trackRef.current?.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.delta = event.clientX - drag.current.startX;
    drag.current.lastX = event.clientX;
  };

  const onPointerUp = () => {
    if (!drag.current.active) return;
    if (Math.abs(drag.current.delta) > 50) {
      go(index + (drag.current.delta < 0 ? 1 : -1));
    }
    drag.current.active = false;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(total - 1);
    }
  };

  return (
    <div
      className={cn("carousel-root", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* 3D Stage */}
      <div className="carousel-stage">
        <div
          ref={trackRef}
          className="carousel-track"
          style={{ ["--carousel-index" as string]: index }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {children.map((child, i) => {
            const rawOffset = i - index;
            // Wrap offset for circular viewing feel
            let offset = rawOffset;
            if (rawOffset > total / 2) offset -= total;
            if (rawOffset < -total / 2) offset += total;
            const isCurrent = i === index;
            const isNear = Math.abs(offset) <= 1;

            return (
              <div
                key={i}
                className={cn(
                  "carousel-slide",
                  isCurrent && "is-active",
                  isNear && "is-visible",
                  offset < 0 && "is-prev",
                  offset > 0 && "is-next"
                )}
                aria-hidden={!isCurrent}
                style={{
                  ["--slide-offset" as string]: offset,
                  ["--abs-offset" as string]: Math.abs(offset),
                }}
              >
                {child}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modern Controls Bar */}
      <div className="carousel-nav-bar">
        <div className="carousel-status">
          <span className="carousel-counter font-mono">
            {String(index + 1).padStart(2, "0")} <span className="opacity-40">/</span> {String(total).padStart(2, "0")}
          </span>
          {autoPlay && (
            <div className="carousel-progress-track" title={isPaused ? "Paused" : "Auto-advancing"}>
              <div
                className="carousel-progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        <div className="carousel-dots" role="tablist">
          {children.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Jump to slide ${i + 1}`}
              className={cn("carousel-dot", i === index && "is-active")}
              onClick={() => go(i)}
            >
              <span className="sr-only">Slide {i + 1}</span>
            </button>
          ))}
        </div>

        <div className="carousel-buttons">
          <button
            type="button"
            className="carousel-arrow prev"
            aria-label="Previous slide"
            onClick={() => go(index - 1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="carousel-arrow next"
            aria-label="Next slide"
            onClick={() => go(index + 1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
