import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Upload } from 'lucide-react';

const PORTRAIT_STORAGE_KEY = 'ciaran-portrait-v4';

export interface PortraitCrop {
  /** Horizontal center ratio (0..1) */
  cx: number;
  /** Top edge ratio (0..1) */
  top: number;
  /** Square crop size as fraction of naturalWidth (0..1) */
  sizeRatio: number;
}

interface PixelPortraitCanvasProps {
  defaultSrc: string;
  alt: string;
  defaultCrop?: PortraitCrop;
}

type PortraitFilter = 'motion' | 'riso' | 'thermal' | 'xray';

const FILTER_OPTIONS: { id: PortraitFilter; label: string }[] = [
  { id: 'motion', label: 'MOTION' },
  { id: 'riso', label: 'RISO' },
  { id: 'thermal', label: 'THERMAL' },
  { id: 'xray', label: 'X-RAY' },
];

function createSeededNoise(seedInit: number) {
  let seed = seedInit | 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) | 0;
    return (seed >>> 0) / 4294967295 - 0.5;
  };
}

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

function buildBaseCanvas(
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = size;
  baseCanvas.height = size;
  const baseCtx = baseCanvas.getContext('2d');
  if (baseCtx) {
    baseCtx.imageSmoothingEnabled = true;
    baseCtx.imageSmoothingQuality = 'high';
    drawCroppedSource(baseCtx, source, size, crop);
  }
  return baseCanvas;
}

function sampleRamp(
  stops: Array<[number, number, number, number]>,
  tRaw: number
): [number, number, number] {
  const t = Math.min(1, Math.max(0, tRaw));
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const f = (t - a[0]) / Math.max(0.0001, b[0] - a[0]);
      return [
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        a[3] + (b[3] - a[3]) * f,
      ];
    }
  }
  const last = stops[stops.length - 1];
  return [last[1], last[2], last[3]];
}

// 1. Slow-shutter analog motion blur + 35mm film grain
function renderMotionFilter(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = size;
  canvas.height = size;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const baseCanvas = buildBaseCanvas(source, size, crop);

  ctx.fillStyle = '#0D1314';
  ctx.fillRect(0, 0, size, size);

  const taps = 22;
  const dragX = 34;
  const dragY = -10;
  const angleSpread = 0.032;

  ctx.save();
  if ('filter' in ctx) {
    ctx.filter = 'blur(1.4px) contrast(1.06) saturate(0.84)';
  }
  for (let i = 0; i < taps; i++) {
    const u = i / (taps - 1) - 0.5;
    const weight = Math.exp(-u * u * 5.2);
    const alpha = Math.min(0.26, 0.055 + weight * 0.14);
    const ox = u * dragX + Math.sin(u * Math.PI) * 5;
    const oy = u * dragY + u * u * 10;
    const rot = u * angleSpread;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(size / 2 + ox, size / 2 + oy);
    ctx.rotate(rot);
    const drawS = size * 1.09;
    ctx.drawImage(baseCanvas, -drawS / 2, -drawS / 2, drawS, drawS);
    ctx.restore();
  }
  ctx.restore();

  // Soft highlight-smear bloom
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

  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  const nextRand = createSeededNoise(133791);

  for (let y = 0; y < size; y++) {
    const ny = (y / size - 0.48) * 2;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let r = d[idx];
      let g = d[idx + 1];
      let b = d[idx + 2];

      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const shadowMix = Math.max(0, 1 - lum * 1.6);
      r = r * 0.96 + shadowMix * 10;
      g = g * 1.0 + shadowMix * 17;
      b = b * 0.99 + shadowMix * 16;

      const nx = (x / size - 0.5) * 2;
      const dist = Math.hypot(nx, ny);
      const vig = Math.max(0.68, 1 - Math.max(0, dist - 0.62) * 0.34);
      r *= vig;
      g *= vig;
      b *= vig;

      const grainStrength = 22 * (0.65 + (1 - Math.abs(lum - 0.5) * 1.5) * 0.55);
      const grain = nextRand() * grainStrength;

      d[idx] = Math.min(255, Math.max(0, r + grain));
      d[idx + 1] = Math.min(255, Math.max(0, g + grain));
      d[idx + 2] = Math.min(255, Math.max(0, b + grain));
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

// 2. Risograph Cyan + Sunflower Amber dual-plate overprint (creates rich olive-green overlaps)
function renderRisoFilter(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = size;
  canvas.height = size;
  ctx.imageSmoothingEnabled = true;

  const baseCanvas = buildBaseCanvas(source, size, crop);
  const baseCtx = baseCanvas.getContext('2d');
  if (!baseCtx) return;

  const srcData = baseCtx.getImageData(0, 0, size, size).data;

  // Compute normalized luminance array for crisp high-key riso plate separation
  const lum = new Float32Array(size * size);
  let minL = 1;
  let maxL = 0;
  for (let i = 0; i < size * size; i++) {
    const idx = i * 4;
    const l = (0.299 * srcData[idx] + 0.587 * srcData[idx + 1] + 0.114 * srcData[idx + 2]) / 255;
    lum[i] = l;
    if (l < minL) minL = l;
    if (l > maxL) maxL = l;
  }
  const range = Math.max(0.25, maxL - minL);

  const sampleNormLum = (sx: number, sy: number) => {
    const cx = Math.max(0, Math.min(size - 1, sx));
    const cy = Math.max(0, Math.min(size - 1, sy));
    const raw = (lum[cy * size + cx] - minL) / range;
    return Math.min(1, Math.max(0, Math.pow(raw, 0.92)));
  };

  const out = ctx.createImageData(size, size);
  const d = out.data;
  const nextRand = createSeededNoise(448219);

  // Warm cream riso paper base (#F6F3E8)
  const paperR = 246;
  const paperG = 243;
  const paperB = 232;

  // Riso Cyan ink (#2A9AD4) and Riso Sunflower Yellow/Amber ink (#F0AA14)
  const cyanInk = [42, 154, 212];
  const yellowInk = [240, 170, 20];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Misregistered dual-plate double-exposure offsets (cyan shifted left, amber shifted right)
      const lCyan = sampleNormLum(x + 14, y + 3);
      const lYellow = sampleNormLum(x - 14, y - 4);

      // Diagonal tonal split bias like editorial risograph poster art
      const diag = (x * 0.72 + y * 0.28) / size;
      const cyanCoverage = Math.min(
        1,
        Math.max(0, (1 - lCyan) * 0.96 + (0.65 - diag) * 0.22)
      );
      const yellowCoverage = Math.min(
        1,
        Math.max(0, (1 - lYellow) * 0.92 + (diag - 0.35) * 0.36)
      );

      // Subtle tactile riso soy-ink grain per plate
      const g1 = nextRand() * 0.14;
      const g2 = nextRand() * 0.14;
      const cAmt = Math.min(1, Math.max(0, cyanCoverage + g1));
      const yAmt = Math.min(1, Math.max(0, yellowCoverage + g2));

      // Plate 1: Cyan tint on warm paper
      const cR = paperR * (1 - cAmt) + cyanInk[0] * cAmt;
      const cG = paperG * (1 - cAmt) + cyanInk[1] * cAmt;
      const cB = paperB * (1 - cAmt) + cyanInk[2] * cAmt;

      // Plate 2: Yellow-amber tint on warm paper
      const yR = paperR * (1 - yAmt) + yellowInk[0] * yAmt;
      const yG = paperG * (1 - yAmt) + yellowInk[1] * yAmt;
      const yB = paperB * (1 - yAmt) + yellowInk[2] * yAmt;

      // True subtractive multiply overprint -> produces lush riso olive-green where both plates overlap!
      const outR = (cR * yR) / 255;
      const outG = (cG * yG) / 255;
      const outB = (cB * yB) / 255;

      const paperGrain = nextRand() * 14;
      const idx = (y * size + x) * 4;
      d[idx] = Math.min(255, Math.max(0, outR + paperGrain));
      d[idx + 1] = Math.min(255, Math.max(0, outG + paperGrain));
      d[idx + 2] = Math.min(255, Math.max(0, outB + paperGrain));
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(out, 0, 0);
}

// 3. Infrared Thermal Vision (deep cobalt-indigo background -> fiery orange -> incandescent yellow-white)
const THERMAL_RAMP: Array<[number, number, number, number]> = [
  [0.0, 6, 10, 42],
  [0.24, 18, 38, 138],
  [0.44, 58, 42, 168],
  [0.6, 198, 46, 26],
  [0.76, 245, 134, 10],
  [0.9, 255, 218, 48],
  [1.0, 255, 250, 210],
];

function renderThermalFilter(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = size;
  canvas.height = size;
  ctx.imageSmoothingEnabled = true;

  const baseCanvas = buildBaseCanvas(source, size, crop);

  // Soft heat-diffusion pre-pass
  const blurCanvas = document.createElement('canvas');
  blurCanvas.width = size;
  blurCanvas.height = size;
  const blurCtx = blurCanvas.getContext('2d');
  if (!blurCtx) return;

  if ('filter' in blurCtx) {
    blurCtx.filter = 'blur(1.2px) contrast(1.18)';
  }
  blurCtx.drawImage(baseCanvas, 0, 0);
  blurCtx.filter = 'none';

  const srcData = blurCtx.getImageData(0, 0, size, size).data;
  const out = ctx.createImageData(size, size);
  const d = out.data;
  const nextRand = createSeededNoise(902143);

  // Build subject-weighted heat field so the person radiates warm amber/yellow against cool indigo night
  const heat = new Float32Array(size * size);
  let minH = 1;
  let maxH = 0;

  for (let y = 0; y < size; y++) {
    const ny = (y / size - 0.52) * 2;
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const idx = i * 4;
      const r = srcData[idx] / 255;
      const g = srcData[idx + 1] / 255;
      const b = srcData[idx + 2] / 255;

      // Skin/warmth bias (r > b) plus center-body thermal focus
      const lum = 0.34 * r + 0.5 * g + 0.16 * b;
      const warmthBias = Math.max(0, r - b) * 0.42;

      const nx = (x / size - 0.5) * 2;
      const subjectFalloff = Math.exp(-(nx * nx * 1.35 + Math.max(0, -ny) * 0.95));

      const h = lum * 0.68 + warmthBias + subjectFalloff * 0.34;
      heat[i] = h;
      if (h < minH) minH = h;
      if (h > maxH) maxH = h;
    }
  }

  const range = Math.max(0.25, maxH - minH);

  for (let i = 0; i < size * size; i++) {
    const norm = Math.pow(Math.min(1, Math.max(0, (heat[i] - minH) / range)), 1.08);
    const [r, g, b] = sampleRamp(THERMAL_RAMP, norm);
    const grain = nextRand() * 14;
    const idx = i * 4;
    d[idx] = Math.min(255, Math.max(0, r + grain));
    d[idx + 1] = Math.min(255, Math.max(0, g + grain));
    d[idx + 2] = Math.min(255, Math.max(0, b + grain));
    d[idx + 3] = 255;
  }

  ctx.putImageData(out, 0, 0);

  // Subtle thermal infrared bloom over hottest zones
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.24;
  if ('filter' in ctx) {
    ctx.filter = 'blur(8px) brightness(1.05)';
  }
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();
}

// 4. Cobalt Negative / X-Ray Film Halation (inverted luminous cyan-white ridges in deep navy film)
const XRAY_RAMP: Array<[number, number, number, number]> = [
  [0.0, 4, 15, 32],
  [0.28, 12, 46, 92],
  [0.56, 36, 114, 188],
  [0.82, 124, 192, 245],
  [1.0, 242, 250, 255],
];

function renderXrayFilter(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | null,
  size: number,
  crop?: PortraitCrop
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = size;
  canvas.height = size;
  ctx.imageSmoothingEnabled = true;

  const baseCanvas = buildBaseCanvas(source, size, crop);
  const baseCtx = baseCanvas.getContext('2d');
  if (!baseCtx) return;

  const srcData = baseCtx.getImageData(0, 0, size, size).data;

  // Invert luminance for eerie photographic negative / x-ray look
  const inv = new Float32Array(size * size);
  let minV = 1;
  let maxV = 0;

  for (let i = 0; i < size * size; i++) {
    const idx = i * 4;
    const l = (0.299 * srcData[idx] + 0.587 * srcData[idx + 1] + 0.114 * srcData[idx + 2]) / 255;
    const v = 1 - l;
    inv[i] = v;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }

  const range = Math.max(0.25, maxV - minV);
  const out = ctx.createImageData(size, size);
  const d = out.data;
  const nextRand = createSeededNoise(773129);

  for (let y = 0; y < size; y++) {
    const ny = (y / size - 0.45) * 2;
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const norm = (inv[i] - minV) / range;
      // S-curve contrast for deep navy shadow fabric & bright glowing facial highlights
      const curved = Math.min(1, Math.max(0, (Math.pow(norm, 1.12) - 0.5) * 1.24 + 0.5));

      const nx = (x / size - 0.5) * 2;
      const dist = Math.hypot(nx, ny);
      const edgeFade = Math.max(0.75, 1 - Math.max(0, dist - 0.65) * 0.28);

      const [r, g, b] = sampleRamp(XRAY_RAMP, curved * edgeFade);
      const grain = nextRand() * 20;
      const idx = i * 4;
      d[idx] = Math.min(255, Math.max(0, r + grain));
      d[idx + 1] = Math.min(255, Math.max(0, g + grain));
      d[idx + 2] = Math.min(255, Math.max(0, b + grain));
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(out, 0, 0);

  // Soft ghostly cobalt halation bloom around bright inverted ridges
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.38;
  if ('filter' in ctx) {
    ctx.filter = 'blur(9px) brightness(1.08) contrast(1.2)';
  }
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();
}

export function PixelPortraitCanvas({
  defaultSrc,
  alt,
  defaultCrop,
}: PixelPortraitCanvasProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadedImageRef = useRef<{
    src: string;
    img: HTMLImageElement | null;
  } | null>(null);
  const filterCacheRef = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const [filter, setFilter] = useState<PortraitFilter>('motion');
  const [isDragging, setIsDragging] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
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

  // Defer initial heavy filter pixel computation until portrait approaches viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldRender) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender]);

  // Clear cached bitmaps when source photo changes
  useEffect(() => {
    filterCacheRef.current.clear();
  }, [activeSrc]);

  useEffect(() => {
    if (!shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderSize =
      typeof window !== 'undefined' && window.innerWidth < 640 ? 440 : 520;
    const cacheKey = `${activeSrc}::${filter}::${renderSize}`;

    const paintFromCache = (cached: HTMLCanvasElement) => {
      canvas.width = cached.width;
      canvas.height = cached.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(cached, 0, 0);
    };

    const existing = filterCacheRef.current.get(cacheKey);
    if (existing) {
      paintFromCache(existing);
      return;
    }

    let cancelled = false;

    const renderAndCache = (loaded: HTMLImageElement | null) => {
      if (cancelled) return;
      const offscreen = document.createElement('canvas');
      if (filter === 'motion') {
        renderMotionFilter(offscreen, loaded, renderSize, activeCrop);
      } else if (filter === 'riso') {
        renderRisoFilter(offscreen, loaded, renderSize, activeCrop);
      } else if (filter === 'thermal') {
        renderThermalFilter(offscreen, loaded, renderSize, activeCrop);
      } else {
        renderXrayFilter(offscreen, loaded, renderSize, activeCrop);
      }
      filterCacheRef.current.set(cacheKey, offscreen);
      paintFromCache(offscreen);
    };

    // Reuse already-loaded HTMLImageElement when switching filters on the same photo
    if (loadedImageRef.current?.src === activeSrc) {
      try {
        renderAndCache(loadedImageRef.current.img);
      } catch {
        renderAndCache(null);
      }
      return;
    }

    const img = new Image();
    if (/^https?:\/\//i.test(activeSrc)) {
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
    }

    img.onload = () => {
      if (cancelled) return;
      loadedImageRef.current = { src: activeSrc, img };
      try {
        renderAndCache(img);
      } catch {
        renderAndCache(null);
      }
    };

    img.onerror = () => {
      if (cancelled) return;
      loadedImageRef.current = { src: activeSrc, img: null };
      renderAndCache(null);
    };

    img.src = activeSrc;

    return () => {
      cancelled = true;
    };
  }, [activeSrc, filter, activeCrop, shouldRender]);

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

  return (
    <figure
      ref={containerRef}
      className="rounded-2xl border-2 border-ink dark:border-paper/25 bg-ink overflow-hidden"
    >
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative aspect-square w-full bg-ink overflow-hidden group ${
          isDragging ? 'ring-4 ring-inset ring-paper' : ''
        }`}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          className="w-full h-full block"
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
          <Upload className="w-5 h-5 text-paper" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-tight">
            {isDragging ? 'Drop photo to apply filter' : 'Swap Portrait Photo'}
          </span>
          <span className="font-mono text-[11px] text-paper/75">
            Motion · Riso · Thermal · X-Ray filters
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload portrait photo for analog filter rendering"
        />
      </div>

      <figcaption className="border-t-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#141A1F] px-3 py-2 flex flex-col gap-2 text-[11px] font-mono text-ink dark:text-paper/90">
        {/* Direct 4-Filter Switcher Row */}
        <div
          className="grid grid-cols-4 gap-1"
          role="group"
          aria-label="Portrait film filter"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.id)}
                className={`min-h-[44px] sm:min-h-[30px] px-1.5 rounded-lg text-[10px] font-semibold border transition-colors ${
                  active
                    ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                    : 'border-ink/25 dark:border-paper/25 text-ink/80 dark:text-paper/80 hover:border-ink dark:hover:border-paper'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-ink/15 dark:border-paper/15">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[30px] px-1 font-semibold hover:text-amber dark:hover:text-paper/75 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{customSrc ? 'Change Photo' : 'Swap Photo'}</span>
          </button>

          {customSrc ? (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset portrait to default"
              title="Reset portrait"
              className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border border-ink/25 dark:border-paper/25 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span className="text-[10px] font-semibold">Reset</span>
            </button>
          ) : (
            <span className="text-[10px] text-ink/70 dark:text-paper/70">
              35mm Lab
            </span>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
