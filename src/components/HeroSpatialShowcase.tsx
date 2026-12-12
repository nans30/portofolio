import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PortfolioProject, PROJECTS } from '../data/portfolio';

const SHOWCASE_IDS = [
  'warisan-wangsa',
  'jlpt-design',
  'pos-3d',
  'hospital-simrs-core',
];

const SHOWCASE_PROJECTS: PortfolioProject[] = SHOWCASE_IDS.map((id) =>
  PROJECTS.find((p) => p.id === id)
).filter((p): p is PortfolioProject => Boolean(p));

interface HeroSpatialShowcaseProps {
  onOpenProject: (
    project: PortfolioProject,
    triggerEl: HTMLElement | null
  ) => void;
}

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const glCtx = gl as WebGLRenderingContext;
    const ext = glCtx.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : glCtx.RENDERER;
    const gpu = String(glCtx.getParameter(param) ?? '');
    glCtx.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function buildRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createPlaceholderTexture(project: PortfolioProject): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#14191E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let x = 40; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 40; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px sans-serif';
    ctx.fillText(project.title, 44, 240);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '500 18px monospace';
    ctx.fillText(`${project.index} / ${project.categoryLabel}`, 44, 280);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const grad = ctx.createRadialGradient(cx, cx, 8, cx, cx, cx);
    grad.addColorStop(0, 'rgba(6, 12, 18, 0.42)');
    grad.addColorStop(0.5, 'rgba(6, 12, 18, 0.18)');
    grad.addColorStop(0.82, 'rgba(6, 12, 18, 0.04)');
    grad.addColorStop(1, 'rgba(6, 12, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCoverTextureFromImage(
  img: HTMLImageElement,
  targetAspect: number,
  maxAnisotropy: number,
  outW: number
): THREE.CanvasTexture {
  const outH = Math.round(outW / targetAspect);
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    const srcAspect = srcW / Math.max(1, srcH);

    let sx = 0;
    let sy = 0;
    let sw = srcW;
    let sh = srcH;

    if (srcAspect > targetAspect) {
      sw = srcH * targetAspect;
      sx = (srcW - sw) / 2;
    } else {
      sh = srcW / targetAspect;
      sy = (srcH - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function HeroSpatialShowcase({
  onOpenProject,
}: HeroSpatialShowcaseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglReady, setWebglReady] = useState(true);
  const [paused, setPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const pausedRef = useRef(false);
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
  };

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
        premultipliedAlpha: true,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setClearColor(0x000000, 0);
    const isNarrow = window.innerWidth < 640;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2)
    );
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(32, 4 / 3, 0.1, 40);
    camera.position.set(0, 0.14, 7.6);
    camera.lookAt(0, 0, 0);

    // Procedural studio environment for subtle beveled edge reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Balanced matte studio lighting (warm key + cool hemisphere fill + crisp rim, no neon)
    const hemiLight = new THREE.HemisphereLight(0xf2f7fb, 0x1b232a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.55);
    keyLight.position.set(4.6, 5.5, 6.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdcebf5, 0.95);
    rimLight.position.set(-4.8, 3.2, -4.5);
    scene.add(rimLight);

    const stackRoot = new THREE.Group();
    scene.add(stackRoot);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Shared machined slab geometries
    const slabW = 3.72;
    const slabH = 2.58;
    const slabDepth = 0.11;
    const artW = 3.46;
    const artH = 2.32;
    const artAspect = artW / artH;

    const chassisGeo = new THREE.ExtrudeGeometry(
      buildRoundedRectShape(slabW, slabH, 0.08),
      {
        depth: slabDepth,
        bevelEnabled: true,
        bevelThickness: 0.026,
        bevelSize: 0.024,
        bevelSegments: 4,
        curveSegments: 16,
      }
    );
    chassisGeo.translate(0, 0, -slabDepth / 2);
    geometries.push(chassisGeo);

    const artGeo = new THREE.PlaneGeometry(artW, artH);
    geometries.push(artGeo);

    const trimBarGeo = new THREE.BoxGeometry(1.18, 0.036, 0.036);
    geometries.push(trimBarGeo);

    const cornerPinGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.03, 14);
    cornerPinGeo.rotateX(Math.PI / 2);
    geometries.push(cornerPinGeo);

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x14171b,
      roughness: 0.44,
      metalness: 0.52,
      clearcoat: 0.14,
      clearcoatRoughness: 0.28,
      envMapIntensity: 0.95,
    });
    materials.push(chassisMat);

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xb08636,
      roughness: 0.26,
      metalness: 0.88,
      envMapIntensity: 1.1,
    });
    materials.push(trimMat);

    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x7e8891,
      roughness: 0.34,
      metalness: 0.78,
      envMapIntensity: 0.95,
    });
    materials.push(pinMat);

    // Build 4 composite 3D project slabs
    const cardGroups: THREE.Group[] = [];
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    SHOWCASE_PROJECTS.forEach((project, idx) => {
      const cardGroup = new THREE.Group();

      // 1. Machined anodized obsidian slab body
      const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
      cardGroup.add(chassisMesh);

      // 2. Inset high-resolution artwork plate
      const fallbackTex = createPlaceholderTexture(project);
      textures.push(fallbackTex);

      const artMat = new THREE.MeshStandardMaterial({
        map: fallbackTex,
        roughness: 0.46,
        metalness: 0.04,
        envMapIntensity: 0.45,
      });
      materials.push(artMat);

      const artMesh = new THREE.Mesh(artGeo, artMat);
      artMesh.position.z = slabDepth / 2 + 0.028;
      cardGroup.add(artMesh);

      // 3. Subtle brushed brass architectural index bar on top edge
      const trimBar = new THREE.Mesh(trimBarGeo, trimMat);
      trimBar.position.set(-slabW / 2 + 0.72, slabH / 2 + 0.015, 0.01);
      cardGroup.add(trimBar);

      // 4. Precision rear corner pins (visible when user drags to inspect 3D angles)
      const pinOffsets: [number, number][] = [
        [-slabW / 2 + 0.18, slabH / 2 - 0.18],
        [slabW / 2 - 0.18, slabH / 2 - 0.18],
        [-slabW / 2 + 0.18, -slabH / 2 + 0.18],
        [slabW / 2 - 0.18, -slabH / 2 + 0.18],
      ];
      for (const [px, py] of pinOffsets) {
        const pin = new THREE.Mesh(cornerPinGeo, pinMat);
        pin.position.set(px, py, -slabDepth / 2 - 0.022);
        cardGroup.add(pin);
      }

      // Initial staggered positions so frame 0 renders immediately in formation
      const slot = idx;
      cardGroup.position.set(slot * 0.44 - 0.36, -slot * 0.18 + 0.12, -slot * 0.78);
      cardGroup.rotation.set(0, -0.16 - slot * 0.06, -slot * 0.032);
      stackRoot.add(cardGroup);
      cardGroups.push(cardGroup);

      // Asynchronously upgrade placeholder with cropped crisp cover artwork and free placeholder GPU memory
      if (project.coverImage) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.decoding = 'async';
        img.onload = () => {
          if (disposed) return;
          const texWidth = isNarrow ? 640 : 1024;
          const realTex = createCoverTextureFromImage(
            img,
            artAspect,
            maxAniso,
            texWidth
          );
          textures.push(realTex);
          artMat.map = realTex;
          artMat.needsUpdate = true;
          fallbackTex.dispose();
        };
        img.src = project.coverImage;
      }
    });

    // Soft grounded shadow floating organically on the cerulean Hero canvas
    const shadowTex = createSoftShadowTexture();
    textures.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(5.8, 2.2);
    geometries.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    materials.push(shadowMat);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0.1, -1.86, -0.5);
    scene.add(shadowMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lastW = 0;
    let lastH = 0;
    let resizeRafId = 0;

    const handleResize = () => {
      resizeRafId = 0;
      if (disposed) return;
      const rect = mountEl.getBoundingClientRect();
      const width = Math.max(240, Math.floor(rect.width));
      const height = Math.max(220, Math.floor(rect.height));
      if (width === lastW && height === lastH) return;
      lastW = width;
      lastH = height;
      camera.aspect = width / height;
      camera.position.z = width < 400 ? 9.3 : width < 560 ? 8.3 : 7.6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const scheduleResize = () => {
      if (resizeRafId !== 0) return;
      resizeRafId = window.requestAnimationFrame(handleResize);
    };

    let disposed = false;
    handleResize();

    const resizeObserver = new ResizeObserver(scheduleResize);
    resizeObserver.observe(mountEl);

    // Interactive pointer tilt & drag-to-inspect
    let isVisible = true;
    let isTabHidden = document.hidden;
    let loopRunning = false;
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let pointerTiltX = 0;
    let pointerTiltY = 0;

    const canvas = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragDistance += Math.hypot(dx, dy);
        dragOffsetY = THREE.MathUtils.clamp(dragOffsetY + dx * 0.0075, -0.95, 0.95);
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.0055, -0.45, 0.45);
      } else if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTiltY = nx * 0.22;
        pointerTiltX = ny * 0.12;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasQuickClick = isDragging && dragDistance < 6;
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (wasQuickClick) {
        setActiveIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
      }
    };

    const onPointerLeave = () => {
      pointerTiltX = 0;
      pointerTiltY = 0;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentRootX = 0.08;
    let currentRootY = -0.12;

    function afterDraw(cb: () => void) {
      if (disposed || !isVisible || isTabHidden) {
        loopRunning = false;
        return;
      }
      const gl = renderer.getContext();
      if (
        typeof WebGL2RenderingContext !== 'undefined' &&
        gl instanceof WebGL2RenderingContext
      ) {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || !isVisible || isTabHidden) {
            if (sync) gl.deleteSync(sync);
            loopRunning = false;
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const tick = () => {
      if (disposed || !isVisible || isTabHidden) {
        loopRunning = false;
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const motionPaused = prefersReducedMotion || pausedRef.current;
      if (!motionPaused) {
        elapsed += dt;
      }

      if (!isDragging) {
        dragOffsetX = THREE.MathUtils.damp(dragOffsetX, 0, 3.2, dt);
        dragOffsetY = THREE.MathUtils.damp(dragOffsetY, 0, 3.2, dt);
      }

      const idleBreathY = motionPaused ? 0 : Math.sin(elapsed * 0.9) * 0.05;
      const targetRootY = -0.14 + pointerTiltY + dragOffsetY + idleBreathY;
      const targetRootX = 0.07 + pointerTiltX + dragOffsetX;

      currentRootY = THREE.MathUtils.damp(currentRootY, targetRootY, 6.5, dt);
      currentRootX = THREE.MathUtils.damp(currentRootX, targetRootX, 6.5, dt);

      stackRoot.rotation.y = currentRootY;
      stackRoot.rotation.x = currentRootX;

      const count = cardGroups.length;
      const currentActive = activeIndexRef.current;

      for (let i = 0; i < count; i++) {
        const card = cardGroups[i];
        const slot = (i - currentActive + count) % count;
        const floatY = motionPaused
          ? 0
          : Math.sin(elapsed * 1.25 + i * 1.1) * 0.035;

        const tx = -0.34 + slot * 0.42;
        const ty = 0.14 - slot * 0.16 + floatY;
        const tz = 0.25 - slot * 0.78;
        const tryRot = -0.05 - slot * 0.075;
        const trzRot = -slot * 0.035;
        const targetScale = 1 - slot * 0.045;

        card.position.x = THREE.MathUtils.damp(card.position.x, tx, 6.8, dt);
        card.position.y = THREE.MathUtils.damp(card.position.y, ty, 6.8, dt);
        card.position.z = THREE.MathUtils.damp(card.position.z, tz, 6.8, dt);
        card.rotation.y = THREE.MathUtils.damp(card.rotation.y, tryRot, 6.8, dt);
        card.rotation.z = THREE.MathUtils.damp(card.rotation.z, trzRot, 6.8, dt);
        const nextScale = THREE.MathUtils.damp(card.scale.x, targetScale, 6.8, dt);
        card.scale.setScalar(nextScale);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (disposed || loopRunning || !isVisible || isTabHidden) return;
      loopRunning = true;
      lastTime = performance.now();
      tick();
    };

    const stopLoop = () => {
      loopRunning = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(mountEl);

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      if (resizeRafId !== 0) {
        window.cancelAnimationFrame(resizeRafId);
      }
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === mountEl) {
        mountEl.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-between">
      {/* Frameless transparent 3D WebGL stage floating directly over Hero background */}
      <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] lg:min-h-[380px] w-full">
        {webglReady ? (
          <div
            ref={mountRef}
            role="img"
            aria-label={`Interactive 3D showcase featuring ${activeProject.title}. Drag to tilt or click to cycle projects.`}
            className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none select-none"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-2">
            <img
              src={activeProject.coverImage}
              alt={`${activeProject.title}: ${activeProject.subtitle}`}
              width={800}
              height={600}
              referrerPolicy="no-referrer"
              className="w-full max-w-md aspect-[4/3] object-cover border-2 border-ink dark:border-paper/25 shadow-[0_18px_36px_rgba(10,10,10,0.22)]"
            />
          </div>
        )}
      </div>

      {/* Solid rounded architectural caption & switcher dock */}
      <div className="rounded-2xl border border-ink/20 dark:border-paper/20 bg-paper/95 dark:bg-[#13191F] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-ink dark:text-paper shadow-[0_10px_28px_-14px_rgba(10,10,10,0.22)]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] text-ink/70 dark:text-paper/70 tabular-nums">
            <span className="font-semibold text-ink dark:text-paper">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(SHOWCASE_PROJECTS.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeProject.categoryLabel}</span>
          </div>
          <p className="font-display text-base sm:text-lg font-bold tracking-tight truncate">
            {activeProject.title}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Resume 3D showcase motion' : 'Pause 3D showcase motion'}
            title={paused ? 'Resume motion' : 'Pause motion'}
            className="inline-flex items-center justify-center w-11 sm:w-9 min-h-[44px] sm:min-h-[36px] rounded-xl border border-ink/20 dark:border-paper/20 bg-muted/60 dark:bg-paper/[0.06] text-ink dark:text-paper hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous featured project"
            className="inline-flex items-center justify-center w-11 sm:w-9 min-h-[44px] sm:min-h-[36px] rounded-xl border border-ink/20 dark:border-paper/20 bg-muted/60 dark:bg-paper/[0.06] text-ink dark:text-paper hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next featured project"
            className="inline-flex items-center justify-center w-11 sm:w-9 min-h-[44px] sm:min-h-[36px] rounded-xl border border-ink/20 dark:border-paper/20 bg-muted/60 dark:bg-paper/[0.06] text-ink dark:text-paper hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => onOpenProject(activeProject, e.currentTarget)}
            className="inline-flex items-center justify-center px-4 min-h-[44px] sm:min-h-[36px] rounded-xl text-xs font-mono font-semibold border border-ink dark:border-paper bg-ink dark:bg-paper text-paper dark:text-ink hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors duration-150 whitespace-nowrap"
          >
            Inspect
          </button>
        </div>
      </div>
    </div>
  );
}
