import React, { useEffect, useRef } from "react";

export interface AsciiCursorProps {
  /** ASCII character palette ordered from darkest to brightest */
  characters?: string;
  /** Size of each grid cell in pixels */
  size?: number;
  /** Primary color of the ASCII characters */
  color?: string;
  /** Optional background fill of the canvas (default: transparent) */
  backgroundColor?: string;
  /** Whether characters fade out over time */
  enableFade?: boolean;
  /** Duration in seconds that the trail persists */
  persistence?: number;
  /** Brush spread radius in grid cells */
  spread?: number;
  /** Whether to add a soft glowing bloom effect */
  enableBloom?: boolean;
  /** Bloom blur radius in pixels */
  bloomRadius?: number;
  /** Additional custom class names */
  className?: string;
}

interface CellData {
  char: string;
  life: number;
  col: number;
  row: number;
}

export const AsciiCursor: React.FC<AsciiCursorProps> = ({
  characters = " .:-+*=%@#",
  size = 14,
  color = "#ffffff",
  backgroundColor = "transparent",
  enableFade = true,
  persistence = 0.35,
  spread = 1,
  enableBloom = true,
  bloomRadius = 2,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let cols = Math.ceil(width / size);
    let rows = Math.ceil(height / size);

    const activeCells = new Map<number, CellData>();
    let lastMousePos: { x: number; y: number } | null = null;
    let lastFrameTime = performance.now();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      cols = Math.ceil(width / size);
      rows = Math.ceil(height / size);
    };

    window.addEventListener("resize", handleResize);

    const stampPosition = (x: number, y: number) => {
      const centerCol = Math.floor(x / size);
      const centerRow = Math.floor(y / size);

      for (let dy = -spread; dy <= spread; dy++) {
        for (let dx = -spread; dx <= spread; dx++) {
          const dist = Math.hypot(dx, dy);
          if (dist > spread) continue;

          const targetCol = centerCol + dx;
          const targetRow = centerRow + dy;

          if (targetCol >= 0 && targetCol < cols && targetRow >= 0 && targetRow < rows) {
            const normDist = dist / spread; // 0 at center, 1 at edge
            const charIdx = Math.floor((1 - normDist) * (characters.length - 1));
            const char = characters[Math.max(1, charIdx)] || characters[1];
            const key = targetRow * cols + targetCol;

            activeCells.set(key, {
              char,
              life: 1.0,
              col: targetCol,
              row: targetRow,
            });
          }
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const currentPos = { x: e.clientX, y: e.clientY };

      if (!lastMousePos) {
        stampPosition(currentPos.x, currentPos.y);
      } else {
        // Interpolate points between last and current mouse position for smooth continuous trail
        const dist = Math.hypot(currentPos.x - lastMousePos.x, currentPos.y - lastMousePos.y);
        const step = Math.max(size * 0.5, 4);
        const count = Math.ceil(dist / step);

        for (let i = 1; i <= count; i++) {
          const t = i / count;
          const interpX = lastMousePos.x + (currentPos.x - lastMousePos.x) * t;
          const interpY = lastMousePos.y + (currentPos.y - lastMousePos.y) * t;
          stampPosition(interpX, interpY);
        }
      }

      lastMousePos = currentPos;
    };

    const handleMouseLeave = () => {
      lastMousePos = null;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    const render = (now: number) => {
      const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      if (backgroundColor && backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      if (activeCells.size > 0) {
        ctx.font = `600 ${Math.round(size * 0.82)}px 'JetBrains Mono', ui-monospace, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (enableBloom) {
          ctx.shadowColor = color;
          ctx.shadowBlur = bloomRadius;
        } else {
          ctx.shadowBlur = 0;
        }

        const decay = enableFade ? dt / Math.max(0.1, persistence) : 0;

        activeCells.forEach((cell, key) => {
          cell.life -= decay;
          if (cell.life <= 0) {
            activeCells.delete(key);
            return;
          }

          ctx.globalAlpha = Math.max(0, Math.min(1, cell.life));
          ctx.fillStyle = color;

          const px = cell.col * size + size / 2;
          const py = cell.row * size + size / 2;
          ctx.fillText(cell.char, px, py);
        });

        ctx.globalAlpha = 1.0;
        if (enableBloom) ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [characters, size, color, backgroundColor, enableFade, persistence, spread, enableBloom, bloomRadius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none select-none z-50 ${className}`}
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
};

export default AsciiCursor;
