import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landAtlasRaw from 'world-atlas/land-110m.json';

interface HubNode {
  id: 'utc7' | 'apac' | 'eu' | 'us';
  shortLabel: string;
  tagLabel: string;
  lat: number;
  lon: number;
  accent: string;
  primary?: boolean;
}

const HUBS: HubNode[] = [
  {
    id: 'utc7',
    shortLabel: 'UTC+7',
    tagLabel: 'REMOTE · UTC+7',
    lat: -6.2,
    lon: 106.8,
    accent: '#39a0c7',
    primary: true,
  },
  {
    id: 'apac',
    shortLabel: 'APAC',
    tagLabel: 'APAC HUB',
    lat: 35.6,
    lon: 139.7,
    accent: '#4f929a',
  },
  {
    id: 'eu',
    shortLabel: 'EU',
    tagLabel: 'EUROPE',
    lat: 51.5,
    lon: -0.1,
    accent: '#65846e',
  },
  {
    id: 'us',
    shortLabel: 'US',
    tagLabel: 'AMERICAS',
    lat: 37.7,
    lon: -122.4,
    accent: '#926814',
  },
];

interface LandDotCloud {
  count: number;
  xs: Float32Array;
  ys: Float32Array;
  zs: Float32Array;
  isCoast: Uint8Array;
}

interface CoastlineSegment {
  points: Float32Array; // packed [x, y, z, x, y, z, ...]
}

interface EarthGeometry {
  dots: LandDotCloud;
  coastlines: CoastlineSegment[];
}

function latLonToVec3(latDeg: number, lonDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function targetRotationForHub(latDeg: number, lonDeg: number) {
  // Align given lat/lon toward the camera (+z) with slight editorial offset
  const lonRad = (lonDeg * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;
  return {
    y: -lonRad,
    x: Math.max(-0.78, Math.min(0.78, -latRad * 0.85)),
  };
}

let cachedEarthGeometry: EarthGeometry | null = null;

function buildEarthGeometry(): EarthGeometry {
  if (cachedEarthGeometry) return cachedEarthGeometry;

  const topology = landAtlasRaw as unknown as Topology<{
    land: GeometryCollection;
  }>;
  const landGeo = feature(topology, topology.objects.land);

  // 1. Rasterize real Natural Earth 110m polygons onto a crisp 1440x720 equirectangular land mask
  const maskW = 1440;
  const maskH = 720;
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = maskW;
  maskCanvas.height = maskH;
  const maskCtx = maskCanvas.getContext('2d');

  const coastlines: CoastlineSegment[] = [];

  const traceRing = (ring: number[][]) => {
    if (!maskCtx || ring.length < 3) return;

    // Draw filled land mask
    maskCtx.moveTo(((ring[0][0] + 180) / 360) * maskW, ((90 - ring[0][1]) / 180) * maskH);
    for (let i = 1; i < ring.length; i++) {
      const prevLon = ring[i - 1][0];
      const currLon = ring[i][0];
      const px = ((currLon + 180) / 360) * maskW;
      const py = ((90 - ring[i][1]) / 180) * maskH;
      if (Math.abs(currLon - prevLon) > 180) {
        maskCtx.moveTo(px, py);
      } else {
        maskCtx.lineTo(px, py);
      }
    }
    maskCtx.closePath();

    // Store simplified 3D coastline vectors for crisp subtle shoreline definition
    if (ring.length >= 6) {
      const step = ring.length > 90 ? 2 : 1;
      const coords: number[] = [];
      for (let i = 0; i < ring.length; i += step) {
        const v = latLonToVec3(ring[i][1], ring[i][0]);
        coords.push(v.x, v.y, v.z);
      }
      if (coords.length >= 9) {
        coastlines.push({ points: new Float32Array(coords) });
      }
    }
  };

  if (maskCtx) {
    maskCtx.fillStyle = '#000000';
    maskCtx.fillRect(0, 0, maskW, maskH);
    maskCtx.fillStyle = '#FFFFFF';
    maskCtx.beginPath();

    const extractGeometry = (geom: {
      type: string;
      coordinates?: unknown;
      geometries?: Array<{ type: string; coordinates?: unknown }>;
    }) => {
      if (geom.type === 'Polygon' && Array.isArray(geom.coordinates)) {
        const rings = geom.coordinates as number[][][];
        rings.forEach(traceRing);
      } else if (geom.type === 'MultiPolygon' && Array.isArray(geom.coordinates)) {
        const polys = geom.coordinates as number[][][][];
        polys.forEach((poly) => poly.forEach(traceRing));
      } else if (geom.type === 'GeometryCollection' && Array.isArray(geom.geometries)) {
        geom.geometries.forEach(extractGeometry);
      }
    };

    for (const f of landGeo.features) {
      if (f.geometry) {
        extractGeometry(f.geometry as { type: string; coordinates?: unknown; geometries?: Array<{ type: string; coordinates?: unknown }> });
      }
    }

    maskCtx.fill('evenodd');
  }

  // 2. Sample 24,000 Fibonacci sphere points against the real Earth land mask
  const maskPixels = maskCtx
    ? maskCtx.getImageData(0, 0, maskW, maskH).data
    : null;

  const isLandPixel = (mx: number, my: number) => {
    if (!maskPixels) return false;
    const x = ((mx % maskW) + maskW) % maskW;
    const y = Math.max(0, Math.min(maskH - 1, my));
    return maskPixels[(y * maskW + x) * 4] > 120;
  };

  const totalSamples = 24000;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const tempX: number[] = [];
  const tempY: number[] = [];
  const tempZ: number[] = [];
  const tempCoast: number[] = [];

  for (let i = 0; i < totalSamples; i++) {
    const y = 1 - (i / (totalSamples - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const lat = (Math.asin(-y) * 180) / Math.PI;
    const lon = (Math.atan2(x, z) * 180) / Math.PI;

    const mx = Math.floor(((lon + 180) / 360) * maskW);
    const my = Math.floor(((90 - lat) / 180) * maskH);

    if (isLandPixel(mx, my)) {
      const coast =
        !isLandPixel(mx + 3, my) ||
        !isLandPixel(mx - 3, my) ||
        !isLandPixel(mx, my + 3) ||
        !isLandPixel(mx, my - 3);
      tempX.push(x);
      tempY.push(y);
      tempZ.push(z);
      tempCoast.push(coast ? 1 : 0);
    }
  }

  cachedEarthGeometry = {
    dots: {
      count: tempX.length,
      xs: new Float32Array(tempX),
      ys: new Float32Array(tempY),
      zs: new Float32Array(tempZ),
      isCoast: new Uint8Array(tempCoast),
    },
    coastlines,
  };

  return cachedEarthGeometry;
}

function rotatePoint(
  x: number,
  y: number,
  z: number,
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number
) {
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return { x: x1, y: y2, z: z2 };
}

// Precompute latitude & longitude graticule polylines
const GRATICULE_LINES: Float32Array[] = (() => {
  const lines: Float32Array[] = [];
  // Latitudes: -60, -30, 0 (equator), 30, 60
  for (const lat of [-60, -30, 0, 30, 60]) {
    const pts: number[] = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      const v = latLonToVec3(lat, lon);
      pts.push(v.x, v.y, v.z);
    }
    lines.push(new Float32Array(pts));
  }
  // Longitudes every 30°
  for (let lon = -180; lon < 180; lon += 30) {
    const pts: number[] = [];
    for (let lat = -84; lat <= 84; lat += 6) {
      const v = latLonToVec3(lat, lon);
      pts.push(v.x, v.y, v.z);
    }
    lines.push(new Float32Array(pts));
  }
  return lines;
})();

const INITIAL_ROT = targetRotationForHub(4, 112);

export function InteractiveGlobeCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const rotRef = useRef({ y: INITIAL_ROT.y, x: INITIAL_ROT.x });
  const targetRotRef = useRef<{ y: number; x: number } | null>(null);
  const velRef = useRef({ y: 0.0022, x: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  const [dragging, setDragging] = useState(false);
  const [activeHub, setActiveHub] = useState<HubNode['id']>('utc7');
  const activeHubRef = useRef<HubNode['id']>(activeHub);
  activeHubRef.current = activeHub;

  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const darkModeRef = useRef<boolean>(
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );

  useEffect(() => {
    const syncTheme = () => {
      darkModeRef.current = document.documentElement.classList.contains('dark');
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let earth: EarthGeometry | null = null;
    let rafId = 0;
    let resizeRafId = 0;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let isTabHidden = document.hidden;
    let loopRunning = false;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      if (nextW === width && nextH === height) return;

      width = nextW;
      height = nextH;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const scheduleResize = () => {
      window.cancelAnimationFrame(resizeRafId);
      resizeRafId = window.requestAnimationFrame(resize);
    };

    resize();
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(container);

    const draw = () => {
      if (width === 0 || height === 0 || !earth) return;

      const darkMode = darkModeRef.current;
      const currentActiveHub = activeHubRef.current;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.44;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient drop shadow beneath the globe
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(
        cx,
        cy + radius * 0.96,
        radius * 0.08,
        cx,
        cy + radius * 0.96,
        radius * 0.85
      );
      shadowGrad.addColorStop(
        0,
        darkMode ? 'rgba(0, 0, 0, 0.55)' : 'rgba(10, 10, 10, 0.14)'
      );
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy + radius * 0.96,
        radius * 0.78,
        radius * 0.14,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();

      // 3D matte lit sphere surface
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.34,
        radius * 0.06,
        cx + radius * 0.08,
        cy + radius * 0.08,
        radius * 1.06
      );

      if (darkMode) {
        sphereGrad.addColorStop(0, '#1B2024');
        sphereGrad.addColorStop(0.58, '#121518');
        sphereGrad.addColorStop(0.9, '#0C0E10');
        sphereGrad.addColorStop(1, '#080A0C');
      } else {
        sphereGrad.addColorStop(0, '#FFFFFF');
        sphereGrad.addColorStop(0.62, '#F4F5F4');
        sphereGrad.addColorStop(0.9, '#E6E8E7');
        sphereGrad.addColorStop(1, '#D8DCDB');
      }

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Clip interior cartography cleanly to the sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      const { y: rotY, x: rotX } = rotRef.current;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // 1. Subtle 3D graticule grid
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = darkMode
        ? 'rgba(255, 255, 255, 0.07)'
        : 'rgba(10, 10, 10, 0.06)';

      for (let g = 0; g < GRATICULE_LINES.length; g++) {
        const line = GRATICULE_LINES[g];
        ctx.beginPath();
        let penDown = false;
        for (let i = 0; i < line.length; i += 3) {
          const p = rotatePoint(
            line[i],
            line[i + 1],
            line[i + 2],
            cosY,
            sinY,
            cosX,
            sinX
          );
          if (p.z > 0.01) {
            const px = cx + p.x * radius;
            const py = cy + p.y * radius;
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }

      // 2. Subtle hairline Natural Earth coastlines
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = darkMode
        ? 'rgba(255, 255, 255, 0.16)'
        : 'rgba(10, 10, 10, 0.16)';

      for (let c = 0; c < earth.coastlines.length; c++) {
        const pts = earth.coastlines[c].points;
        ctx.beginPath();
        let penDown = false;
        let lastPx = 0;
        let lastPy = 0;

        for (let i = 0; i < pts.length; i += 3) {
          const p = rotatePoint(
            pts[i],
            pts[i + 1],
            pts[i + 2],
            cosY,
            sinY,
            cosX,
            sinX
          );
          if (p.z > 0.02) {
            const px = cx + p.x * radius;
            const py = cy + p.y * radius;
            if (
              !penDown ||
              Math.hypot(px - lastPx, py - lastPy) > radius * 0.28
            ) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
            lastPx = px;
            lastPy = py;
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
      }

      // 3. Natural Earth micro-dot matrix
      const { count, xs, ys, zs, isCoast } = earth.dots;
      const baseDotR = Math.max(0.75, radius * 0.0082);

      const bucketsDark = [
        'rgba(180, 214, 228, 0.22)',
        'rgba(210, 232, 240, 0.48)',
        'rgba(236, 246, 250, 0.74)',
        'rgba(255, 255, 255, 0.92)',
      ];
      const bucketsLight = [
        'rgba(55, 65, 68, 0.22)',
        'rgba(32, 38, 40, 0.44)',
        'rgba(18, 22, 24, 0.66)',
        'rgba(10, 10, 10, 0.86)',
      ];
      const palette = darkMode ? bucketsDark : bucketsLight;

      const bucketPaths: Path2D[] = [
        new Path2D(),
        new Path2D(),
        new Path2D(),
        new Path2D(),
      ];

      for (let i = 0; i < count; i++) {
        const x0 = xs[i];
        const y0 = ys[i];
        const z0 = zs[i];

        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        if (z2 < 0.0) continue;

        const px = cx + x1 * radius;
        const py = cy + y2 * radius;
        const coastalBoost = isCoast[i] ? 0.18 : 0;
        const shade = Math.min(0.99, z2 * 0.88 + coastalBoost);
        const bucketIdx = Math.min(3, Math.floor(shade * 4));
        const r = baseDotR * (0.72 + z2 * 0.48) * (isCoast[i] ? 1.12 : 1);

        const path = bucketPaths[bucketIdx];
        path.moveTo(px + r, py);
        path.arc(px, py, r, 0, Math.PI * 2);
      }

      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = palette[b];
        ctx.fill(bucketPaths[b]);
      }

      // 4. Clean hairline geodesic arcs
      const originVec = latLonToVec3(HUBS[0].lat, HUBS[0].lon);

      for (let h = 1; h < HUBS.length; h++) {
        const targetVec = latLonToVec3(HUBS[h].lat, HUBS[h].lon);
        const steps = 32;
        ctx.beginPath();
        let started = false;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const ix = originVec.x * (1 - t) + targetVec.x * t;
          const iy = originVec.y * (1 - t) + targetVec.y * t;
          const iz = originVec.z * (1 - t) + targetVec.z * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * 0.14;

          const p = rotatePoint(
            (ix / len) * lift,
            (iy / len) * lift,
            (iz / len) * lift,
            cosY,
            sinY,
            cosX,
            sinX
          );

          if (p.z > -0.02) {
            const px = cx + p.x * radius;
            const py = cy + p.y * radius;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }

        ctx.strokeStyle = darkMode
          ? 'rgba(255, 255, 255, 0.26)'
          : 'rgba(10, 10, 10, 0.26)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Inner spherical limb vignette
      const innerLimb = ctx.createRadialGradient(
        cx - radius * 0.22,
        cy - radius * 0.22,
        radius * 0.55,
        cx,
        cy,
        radius
      );
      innerLimb.addColorStop(0, 'rgba(0,0,0,0)');
      innerLimb.addColorStop(
        1,
        darkMode ? 'rgba(0, 0, 0, 0.36)' : 'rgba(10, 10, 10, 0.08)'
      );
      ctx.fillStyle = innerLimb;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Crisp architectural sphere rim border
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = darkMode
        ? 'rgba(255, 255, 255, 0.2)'
        : 'rgba(10, 10, 10, 0.2)';
      ctx.stroke();

      // 5. Render architectural pins + callout tag
      for (let h = 0; h < HUBS.length; h++) {
        const hub = HUBS[h];
        const v = latLonToVec3(hub.lat, hub.lon);
        const p = rotatePoint(v.x, v.y, v.z, cosY, sinY, cosX, sinX);
        if (p.z < 0.08) continue;

        const px = cx + p.x * radius;
        const py = cy + p.y * radius;
        const isSelected = hub.id === currentActiveHub;

        ctx.beginPath();
        ctx.arc(px, py, hub.primary || isSelected ? 4.2 : 3, 0, Math.PI * 2);
        ctx.fillStyle = darkMode ? '#FFFFFF' : '#0A0A0A';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = darkMode ? '#0A0A0A' : '#FFFFFF';
        ctx.stroke();

        if ((hub.primary || isSelected) && p.z > 0.24) {
          const tagText = hub.tagLabel;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          const textW = ctx.measureText(tagText).width;
          const boxW = textW + 16;
          const boxH = 22;
          const bx = Math.min(width - boxW - 8, Math.max(8, px - boxW / 2));
          const by = Math.max(8, py - 34);

          ctx.beginPath();
          ctx.moveTo(px, by + boxH);
          ctx.lineTo(px, py - 5);
          ctx.strokeStyle = darkMode
            ? 'rgba(255,255,255,0.45)'
            : 'rgba(10,10,10,0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = darkMode ? '#F5F6F4' : '#0A0A0A';
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeStyle = darkMode
            ? 'rgba(255,255,255,0.25)'
            : 'rgba(10,10,10,0.8)';
          ctx.lineWidth = 1;
          ctx.strokeRect(bx, by, boxW, boxH);

          ctx.fillStyle = darkMode ? '#0A0A0A' : '#FFFFFF';
          ctx.textBaseline = 'middle';
          ctx.fillText(tagText, bx + 8, by + boxH / 2 + 0.5);
        }
      }
    };

    const tick = () => {
      if (!isVisible || isTabHidden) {
        loopRunning = false;
        return;
      }

      if (!dragRef.current.active) {
        if (targetRotRef.current) {
          let dy = targetRotRef.current.y - rotRef.current.y;
          while (dy > Math.PI) dy -= Math.PI * 2;
          while (dy < -Math.PI) dy += Math.PI * 2;
          const dx = targetRotRef.current.x - rotRef.current.x;

          rotRef.current.y += dy * 0.085;
          rotRef.current.x += dx * 0.085;

          if (Math.abs(dy) < 0.005 && Math.abs(dx) < 0.005) {
            targetRotRef.current = null;
            velRef.current = { y: 0.0018, x: 0 };
          }
        } else if (!prefersReducedMotion && !pausedRef.current) {
          rotRef.current.y += velRef.current.y;
          rotRef.current.x += velRef.current.x;
          velRef.current.y += (0.0018 - velRef.current.y) * 0.04;
          velRef.current.x *= 0.92;
          rotRef.current.x = Math.max(-0.82, Math.min(0.82, rotRef.current.x));
        }
      }

      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (loopRunning || !isVisible || isTabHidden) return;
      if (!earth) {
        earth = buildEarthGeometry();
      }
      loopRunning = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      loopRunning = false;
      window.cancelAnimationFrame(rafId);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopLoop();
      window.cancelAnimationFrame(resizeRafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro.disconnect();
    };
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    targetRotRef.current = null;
    dragRef.current = {
      active: true,
      lastX: event.clientX,
      lastY: event.clientY,
    };
    setDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.lastX;
    const dy = event.clientY - dragRef.current.lastY;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;

    rotRef.current.y += dx * 0.0062;
    rotRef.current.x = Math.max(
      -0.82,
      Math.min(0.82, rotRef.current.x + dy * 0.0062)
    );
    velRef.current = { y: dx * 0.0022, x: dy * 0.0014 };
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setDragging(false);
  };

  const handleFocusHub = (hub: HubNode) => {
    setActiveHub(hub.id);
    targetRotRef.current = targetRotationForHub(hub.lat, hub.lon);
  };

  const handleResetOrbit = () => {
    setActiveHub('utc7');
    targetRotRef.current = { y: INITIAL_ROT.y, x: INITIAL_ROT.x };
  };

  return (
    <div className="flex flex-col rounded-2xl border border-ink/20 dark:border-paper/20 bg-paper dark:bg-[#0D1114] overflow-hidden">
      <div className="px-4 py-2 border-b border-ink/15 dark:border-paper/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink/80 dark:text-paper/80">
        <span>Global Remote Reach</span>
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Focus globe on remote region"
        >
          {HUBS.map((hub) => {
            const isActive = activeHub === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => handleFocusHub(hub)}
                aria-pressed={isActive}
                className={`min-h-[44px] sm:min-h-[30px] px-2.5 sm:px-2 rounded-lg text-[10px] font-semibold border transition-colors ${
                  isActive
                    ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                    : 'border-ink/25 dark:border-paper/25 text-ink/80 dark:text-paper/80 hover:border-ink dark:hover:border-paper'
                }`}
              >
                {hub.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[320px] sm:h-[360px] select-none touch-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Interactive high-detail 3D dotted world globe showing remote collaboration regions"
          className={`absolute inset-0 w-full h-full block ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        />
      </div>

      <div className="px-4 py-1.5 border-t border-ink/15 dark:border-paper/15 flex items-center justify-between gap-2 text-[11px] font-mono text-ink/75 dark:text-paper/75">
        <span>Drag globe to explore</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume globe rotation' : 'Pause globe rotation'}
            className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[32px] px-1 font-semibold text-ink dark:text-paper hover:text-amber dark:hover:text-paper/75 transition-colors"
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

          <button
            type="button"
            onClick={handleResetOrbit}
            className="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[32px] px-1 font-semibold text-ink dark:text-paper hover:text-amber dark:hover:text-paper/75 transition-colors"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
