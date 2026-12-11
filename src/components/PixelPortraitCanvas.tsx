import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Upload } from 'lucide-react';

const PORTRAIT_STORAGE_KEY = 'ciaran-portrait-v4';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export interface PortraitCrop {
  /** Horizontal center ratio (0..1) */
  cx: number;
  /** Top edge ratio (0..1) */
  top: number;
  /** Square crop size as fraction of naturalWidth (0..1) */
  sizeRatio: number;
  /** Subtle corner vignette to separate subject from bright backgrounds */
  studioVignette?: boolean;
}

interface PixelPortraitCanvasProps {
  defaultSrc: string;
  alt: string;
  defaultCrop?: PortraitCrop;
}

type PortraitStyle = 'motion' | 'soft' | '1bit';

const SOFT_PALETTE = [
  '#0A0A0A',
  '#1E2326',
  '#40484D',
  '#737D82',
  '#B2BCBF',
  '#F2F4F3',
];

function drawCroppedSource(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  ctx.fillStyle = '#0A0A0A';
  ctx.fillRect(0, 0, size, size);

  if (source && source.naturalWidth > 0 && source.naturalHeight > 0) {
    const nw = source.naturalWidth;
    const nh = source.naturalHeight;

    if (crop) {
      const cropPx = Math.min(nw, nh, Math.round(nw * crop.sizeRatio));
      const sx = Math.max(
        0,
        Math.min(nw - cropPx, Math.round(nw * crop.cx - cropPx / 2))
      );
      const sy = Math.max(0, Math.min(nh - cropPx, Math.round(nh * crop.top)));
      ctx.drawImage(source, sx, sy, cropPx, cropPx, 0, 0, size, size);
    } else {
      const minDim = Math.min(nw, nh);
      const sx = (nw - minDim) / 2;
      const sy = (nh - minDim) * 0.22;
      ctx.drawImage(source, sx, sy, minDim, minDim, 0, 0, size, size);
    }
    return;
  }

  // Fallback silhouette
  const grad = ctx.createRadialGradient(
    size * 0.45,
    size * 0.36,
    size * 0.05,
    size * 0.5,
    size * 0.48,
    size * 0.52
  );
  grad.addColorStop(0, '#E8ECEA');
  grad.addColorStop(0.5, '#6B7774');
  grad.addColorStop(1, '#0A0A0A');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.39, size * 0.21, size * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.92, size * 0.42, size * 0.3, 0, Math.PI, Math.PI * 2);
  ctx.fill();
}

function renderMotionBlurPortrait(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const size = 560;
  canvas.width = size;
  canvas.height = size;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Step 1: Prepare clean cropped source at full resolution
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = size;
  baseCanvas.height = size;
  const baseCtx = baseCanvas.getContext('2d');
  if (!baseCtx) return;
  drawCroppedSource(baseCtx, source, size, crop);

  // Step 2: Analog slow-shutter directional motion blur (1/8s handheld shutter drag)
  ctx.fillStyle = '#0D1314';
  ctx.fillRect(0, 0, size, size);

  const taps = 22;
  const dragX = 34; // horizontal shutter smear
  const dragY = -10; // subtle diagonal upward streak
  const angleSpread = 0.032; // slight handheld rotational camera sweep

  // First pass: smooth multi-tap directional shutter smear
  ctx.save();
  if ('filter' in ctx) {
    ctx.filter = 'blur(1.4px) contrast(1.06) saturate(0.84)';
  }

  for (let i = 0; i < taps; i++) {
    const u = i / (taps - 1) - 0.5; // -0.5 .. +0.5
    // Stronger exposure near center, feathered ghost trails toward edges
    const weight = Math.exp(-u * u * 5.2);
    const alpha = Math.min(0.26, 0.055 + weight * 0.14);

    // Slight parabolic arc feels like genuine camera/subject motion rather than rigid linear smear
    const ox = u * dragX + Math.sin(u * Math.PI) * 5;
    const oy = u * dragY + u * u * 10;
    const rot = u * angleSpread;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(size / 2 + ox, size / 2 + oy);
    ctx.rotate(rot);
    // Scale slightly up by 1.09 so dragged edges never expose black borders
    const drawS = size * 1.09;
    ctx.drawImage(baseCanvas, -drawS / 2, -drawS / 2, drawS, drawS);
    ctx.restore();
  }
  ctx.restore();

  // Second pass: soft highlight-smear bloom (like bright white fabric catching slow shutter light)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  if ('filter' in ctx) {
    ctx.filter = 'blur(5px) brightness(0.75) contrast(1.35)';
  }
  const bloomTaps = 7;
  for (let i = 0; i < bloomTaps; i++) {
    const u = i / (bloomTaps - 1) - 0.5;
    ctx.save();
    ctx.globalAlpha = 0.065;
    ctx.translate(size / 2 + u * dragX * 1.18, size / 2 + u * dragY * 1.18);
    ctx.rotate(u * angleSpread * 1.1);
    const drawS = size * 1.09;
    ctx.drawImage(baseCanvas, -drawS / 2, -drawS / 2, drawS, drawS);
    ctx.restore();
  }
  ctx.restore();

  // Step 3: Editorial 35mm film color grade (muted sage-teal shadows + warm skin tones + crisp organic grain)
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;

  // Fast deterministic PRNG for authentic 35mm monochrome grain
  let seed = 133791;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) | 0;
    return ((seed >>> 0) / 4294967295) - 0.5;
  };

  for (let y = 0; y < size; y++) {
    const ny = (y / size - 0.48) * 2;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let r = d[idx];
      let g = d[idx + 1];
      let b = d[idx + 2];

      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Muted teal-sage shadow lift & subtle cool-film highlight tint (echoing the reference palette)
      const shadowMix = Math.max(0, 1 - lum * 1.6);
      r = r * 0.96 + shadowMix * 10;
      g = g * 1.0 + shadowMix * 17;
      b = b * 0.99 + shadowMix * 16;

      // Subtle atmospheric film vignette at frame corners
      const nx = (x / size - 0.5) * 2;
      const dist = Math.hypot(nx, ny);
      const vig = Math.max(0.68, 1 - Math.max(0, dist - 0.62) * 0.34);
      r *= vig;
      g *= vig;
      b *= vig;

      // Organic 35mm film grain (slightly stronger in midtones like real emulsion)
      const grainStrength = 22 * (0.65 + (1 - Math.abs(lum - 0.5) * 1.5) * 0.55);
      const grain = nextRand() * grainStrength;

      d[idx] = Math.min(255, Math.max(0, r + grain));
      d[idx + 1] = Math.min(255, Math.max(0, g + grain));
      d[idx + 2] = Math.min(255, Math.max(0, b + grain));
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function renderPixelVariant(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  style: 'soft' | '1bit',
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const gridSize = style === '1bit' ? 84 : 68;
  const scale = 5;
  canvas.width = gridSize * scale;
  canvas.height = gridSize * scale;
  ctx.imageSmoothingEnabled = false;

  const offscreen = document.createElement('canvas');
  offscreen.width = gridSize;
  offscreen.height = gridSize;
  const offCtx = offscreen.getContext('2d');
  if (!offCtx) return;

  if (style === 'soft' && 'filter' in offCtx) {
    offCtx.filter = 'blur(1px)';
  }
  drawCroppedSource(offCtx, source, gridSize, crop);
  offCtx.filter = 'none';

  const { data } = offCtx.getImageData(0, 0, gridSize, gridSize);
  const lumBuf = new Float32Array(gridSize * gridSize);
  let minL = 1;
  let maxL = 0;

  for (let i = 0; i < gridSize * gridSize; i++) {
    const idx = i * 4;
    const lum =
      (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
    lumBuf[i] = lum;
    if (lum < minL) minL = lum;
    if (lum > maxL) maxL = lum;
  }

  const range = Math.max(0.22, maxL - minL);

  if (style === '1bit') {
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFFFFF';

    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        let lum = (lumBuf[y * gridSize + x] - minL) / range;
        lum = Math.min(1, Math.max(0, (Math.pow(lum, 0.9) - 0.5) * 1.3 + 0.5));
        const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
        if (lum > threshold) {
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    return;
  }

  const maxStep = SOFT_PALETTE.length - 1;
  ctx.fillStyle = SOFT_PALETTE[0];
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      let lum = (lumBuf[y * gridSize + x] - minL) / range;
      lum = Math.min(1, Math.max(0, (Math.pow(lum, 0.92) - 0.5) * 1.18 + 0.5));
      const bayerOffset = (BAYER_4X4[y & 3][x & 3] / 16 - 0.5) * 0.5;
      const level = Math.max(
        0,
        Math.min(maxStep, Math.round(lum * maxStep + bayerOffset))
      );
      if (level > 0) {
        ctx.fillStyle = SOFT_PALETTE[level];
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }
}

const STYLE_CYCLE: PortraitStyle[] = ['motion', 'soft', '1bit'];
const STYLE_LABEL: Record<PortraitStyle, string> = {
  motion: 'MOTION',
  soft: 'SOFT PX',
  '1bit': '1-BIT',
};

export function PixelPortraitCanvas({
  defaultSrc,
  alt,
  defaultCrop,
}: PixelPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [style, setStyle] = useState<PortraitStyle>('motion');
  const [isDragging, setIsDragging] = useState(false);
  const [customSrc, setCustomSrc] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(PORTRAIT_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const activeSrc = customSrc || defaultSrc;
  const activeCrop = customSrc ? undefined : defaultCrop;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    const img = new Image();
    if (/^https?:\/\//i.test(activeSrc)) {
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
    }

    const render = (loaded: HTMLImageElement | null) => {
      if (style === 'motion') {
        renderMotionBlurPortrait(canvas, loaded, activeCrop);
      } else {
        renderPixelVariant(canvas, loaded, style, activeCrop);
      }
    };

    img.onload = () => {
      if (cancelled) return;
      try {
        render(img);
      } catch {
        render(null);
      }
    };

    img.onerror = () => {
      if (cancelled) return;
      render(null);
    };

    img.src = activeSrc;

    return () => {
      cancelled = true;
    };
  }, [activeSrc, style, activeCrop]);

  const handlePhotoFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const tempImg = new Image();
      tempImg.onload = () => {
        const size = 560;
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const offCtx = off.getContext('2d');
        if (!offCtx) return;
        const minDim = Math.min(tempImg.naturalWidth, tempImg.naturalHeight);
        const sx = (tempImg.naturalWidth - minDim) / 2;
        const sy = (tempImg.naturalHeight - minDim) * 0.22;
        offCtx.drawImage(tempImg, sx, sy, minDim, minDim, 0, 0, size, size);
        const compressed = off.toDataURL('image/jpeg', 0.88);
        setCustomSrc(compressed);
        try {
          window.localStorage.setItem(PORTRAIT_STORAGE_KEY, compressed);
        } catch {
          // Ignore storage quota errors
        }
      };
      tempImg.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handlePhotoFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handlePhotoFile(event.dataTransfer.files?.[0]);
  };

  const handleReset = () => {
    setCustomSrc(null);
    try {
      window.localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCycleStyle = () => {
    setStyle((prev) => {
      const idx = STYLE_CYCLE.indexOf(prev);
      return STYLE_CYCLE[(idx + 1) % STYLE_CYCLE.length];
    });
  };

  return (
    <figure className="border-2 border-ink dark:border-paper/25 bg-ink overflow-hidden">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative aspect-square w-full bg-ink overflow-hidden group ${
          isDragging ? 'ring-4 ring-inset ring-cerulean' : ''
        }`}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          className={`w-full h-full block ${
            style === 'motion' ? '' : '[image-rendering:pixelated]'
          }`}
        />

        {/* Subtle interactive upload overlay on hover / drag */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/75 text-paper transition-opacity duration-150 ${
            isDragging
              ? 'opacity-100'
              : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
          }`}
        >
          <Upload className="w-5 h-5 text-cerulean" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-tight">
            {isDragging ? 'Drop photo to apply effect' : 'Swap Portrait Photo'}
          </span>
          <span className="font-mono text-[11px] text-paper/70">
            Slow-shutter motion blur &amp; 35mm film grain
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload portrait photo for stylized rendering"
        />
      </div>

      <figcaption className="border-t-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#141A1F] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink dark:text-paper/90">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-1.5 font-semibold hover:text-amber dark:hover:text-paper transition-colors"
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{customSrc ? 'Change Photo' : 'Swap Photo'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCycleStyle}
            className="min-h-[44px] sm:min-h-[32px] px-3 sm:px-2.5 border border-ink dark:border-paper/30 text-[10px] font-semibold hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
            title="Switch portrait visual treatment"
          >
            {STYLE_LABEL[style]}
          </button>

          {customSrc && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset portrait to default"
              title="Reset portrait"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] border border-ink dark:border-paper/30 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
