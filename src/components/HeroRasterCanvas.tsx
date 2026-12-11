import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type PatternMode = 'signal' | 'matrix' | 'wave';

const GLYPHS: Record<string, string[]> = {
  N: ['10001', '11001', '10101', '10011', '10001'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  S: ['01111', '10000', '01110', '00001', '11110'],
  '3': ['11110', '00001', '01110', '00001', '11110'],
  '0': ['01110', '10011', '10101', '11001', '01110'],
};

const WORD = ['N', 'A', 'N', 'S', '3', '0'];

export function HeroRasterCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const [mode, setMode] = useState<PatternMode>('signal');
  const [paused, setPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let resizeRafId = 0;
    let time = 0;
    let logicalWidth = 0;
    let logicalHeight = 0;

    const applySize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      if (nextWidth === logicalWidth && nextHeight === logicalHeight) return;

      logicalWidth = nextWidth;
      logicalHeight = nextHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(logicalWidth * dpr));
      canvas.height = Math.max(1, Math.floor(logicalHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const width = logicalWidth;
      const height = logicalHeight;
      if (width <= 0 || height <= 0) return;

      // Stark ink backdrop framed inside the cerulean hero
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, width, height);

      const cols = 38;
      const rows = 22;
      const cellW = width / cols;
      const cellH = height / rows;
      const gap = Math.max(1.5, Math.min(cellW, cellH) * 0.14);

      const px = pointerRef.current.x * cols;
      const py = pointerRef.current.y * rows;

      // Draw subtle architectural grid cells flowing through the 5-color spectrum
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = c - px;
          const dy = r - py;
          const dist = Math.hypot(dx, dy);
          const pointerLift = pointerRef.current.active
            ? Math.max(0, 1 - dist / 6.5)
            : 0;

          let intensity = 0;
          if (mode === 'signal') {
            const wave =
              Math.sin(c * 0.34 + time * 1.4) * Math.cos(r * 0.42 - time * 1.1);
            intensity = wave > 0.38 ? 0.58 : wave > 0.05 ? 0.28 : 0.06;
          } else if (mode === 'matrix') {
            const band = ((c * 3 + r * 5 + Math.floor(time * 4)) % 17) / 17;
            intensity = band > 0.72 ? 0.62 : band > 0.42 ? 0.28 : 0.07;
          } else {
            const radial = Math.sin(
              Math.hypot(c - cols / 2, r - rows / 2) * 0.65 - time * 2.1
            );
            intensity = radial > 0.45 ? 0.64 : radial > 0.0 ? 0.28 : 0.06;
          }

          const combined = Math.min(1, intensity + pointerLift * 0.85);
          if (combined > 0.8) {
            ctx.fillStyle = '#39a0c7';
          } else if (combined > 0.56) {
            ctx.fillStyle = pointerLift > 0.35 ? '#4f929a' : '#65846e';
          } else if (combined > 0.36) {
            ctx.fillStyle = pointerLift > 0.2 ? '#926814' : '#7c7641';
          } else if (combined > 0.18) {
            ctx.fillStyle = '#1d2420';
          } else {
            ctx.fillStyle = '#111314';
          }

          ctx.fillRect(
            c * cellW + gap * 0.5,
            r * cellH + gap * 0.5,
            cellW - gap,
            cellH - gap
          );
        }
      }

      // Stamp bold pixel-grid monogram "NANS30" across center
      const wordCols = WORD.length * 6 - 1; // 35 cols
      const startCol = Math.floor((cols - wordCols) / 2);
      const startRow = Math.floor((rows - 5) / 2);

      WORD.forEach((char, wordIdx) => {
        const bitmap = GLYPHS[char];
        if (!bitmap) return;
        const baseC = startCol + wordIdx * 6;
        bitmap.forEach((rowStr, rIdx) => {
          for (let cIdx = 0; cIdx < rowStr.length; cIdx++) {
            if (rowStr[cIdx] !== '1') continue;
            const c = baseC + cIdx;
            const r = startRow + rIdx;
            const dx = c - px;
            const dy = r - py;
            const dist = Math.hypot(dx, dy);
            const hoverHit = pointerRef.current.active && dist < 4.5;

            ctx.fillStyle = hoverHit
              ? '#FFFFFF'
              : wordIdx >= 4
                ? '#926814'
                : '#39a0c7';

            ctx.fillRect(
              c * cellW + gap * 0.4,
              r * cellH + gap * 0.4,
              cellW - gap * 0.8,
              cellH - gap * 0.8
            );
          }
        });
      });

      // Crisp corner framing rule
      ctx.strokeStyle = 'rgba(79, 146, 154, 0.55)';
      ctx.lineWidth = 1;
      const pad = 12;
      ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);
    };

    const scheduleResize = () => {
      window.cancelAnimationFrame(resizeRafId);
      resizeRafId = window.requestAnimationFrame(() => {
        applySize();
        draw();
      });
    };

    applySize();
    draw();

    const ro = new ResizeObserver(scheduleResize);
    ro.observe(container);

    const tick = () => {
      if (!paused) {
        time += 0.016;
      }
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    if (!paused) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRafId);
      ro.disconnect();
    };
  }, [mode, paused]);

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <figure className="flex flex-col h-full border-2 border-ink dark:border-paper/25 bg-ink">
      <div
        ref={containerRef}
        className="relative flex-1 min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] w-full overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="Interactive raster monogram grid spelling NANS30"
          className="absolute inset-0 w-full h-full block cursor-crosshair"
        />
      </div>

      <figcaption className="border-t-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#141A1F] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink dark:text-paper/85">
        <div className="flex items-center gap-2 font-mono">
          <span>Raster Monogram</span>
          <span aria-hidden="true">·</span>
          <span className="dark:text-paper/65">Move pointer to disturb field</span>
        </div>

        <div className="flex items-center gap-1.5">
          {(['signal', 'matrix', 'wave'] as PatternMode[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              aria-pressed={mode === option}
              className={`min-h-[44px] sm:min-h-[30px] px-2.5 py-1 font-mono text-[11px] border transition-colors whitespace-nowrap shrink-0 ${
                mode === option
                  ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper font-semibold'
                  : 'bg-paper text-ink border-ink hover:bg-muted dark:bg-[#0D1114] dark:text-paper/85 dark:border-paper/25 dark:hover:bg-[#1C2329]'
              }`}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play raster motion' : 'Pause raster motion'}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[30px] px-2.5 py-1 font-mono text-[11px] border border-ink dark:border-paper/25 bg-paper dark:bg-[#0D1114] text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors whitespace-nowrap shrink-0"
          >
            {paused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
