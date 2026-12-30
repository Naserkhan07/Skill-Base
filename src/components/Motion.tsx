import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type ElementType,
} from "react";
import { cn } from "@/utils/cn";

/**
 * Reveal — scroll-triggered entrance animation.
 * Wraps children and animates them in once they enter the viewport.
 * Uses IntersectionObserver so it is cheap and works on any device.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  once = true,
  threshold = 0.15,
  style,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  variant?: "rise" | "rise-left" | "rise-right" | "zoom" | "fade" | "flip";
  delay?: number;
  once?: boolean;
  threshold?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setShown(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once, threshold]);

  const variantClass =
    variant === "rise"
      ? "reveal-rise"
      : variant === "rise-left"
      ? "reveal-left"
      : variant === "rise-right"
      ? "reveal-right"
      : variant === "zoom"
      ? "reveal-zoom"
      : variant === "flip"
      ? "reveal-flip"
      : "reveal-fade";

  const Component = Tag as ElementType;

  return (
    <Component
      ref={ref as never}
      className={cn("reveal", variantClass, shown && "is-revealed", className)}
      style={{ ["--reveal-delay" as string]: `${delay}ms`, ...style }}
    >
      {children}
    </Component>
  );
}

/**
 * Tilt3D — interactive 3D tilt that follows the pointer.
 * Applies a subtle perspective rotate based on cursor position plus a
 * dynamic glare highlight. Falls back to a static card on touch devices.
 */
export function Tilt3D({
  children,
  className,
  max = 12,
  glare = true,
  scale = 1.02,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType === "touch") return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * max * 2;
    const rotX = (0.5 - py) * max * 2;
    node.style.setProperty("--tilt-x", `${rotX.toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${rotY.toFixed(2)}deg`);
    node.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    node.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    node.style.setProperty("--tilt-scale", `${scale}`);
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--tilt-scale", "1");
  };

  return (
    <div
      ref={ref}
      className={cn("tilt-3d", glare && "tilt-3d-glare", className)}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <div className="tilt-3d-inner">{children}</div>
    </div>
  );
}

/**
 * CountUp — animated number that counts to `value` when scrolled into view.
 */
export function CountUp({
  value,
  suffix = "",
  duration = 1400,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
