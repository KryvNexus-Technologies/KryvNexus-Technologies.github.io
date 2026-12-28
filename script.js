import * as THREE from 'https://esm.sh/three@0.160.0';
import * as d3 from 'https://esm.sh/d3-geo@3.0.1';

// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section, .fade-in').forEach((el) => {
  el.classList.add('fade-in');
  observer.observe(el);
});
// Pause Neon Border animation when Hero is scrolled past
(function () {
  const hero = document.querySelector('.hero');
  const borders = document.querySelectorAll('.neon-border');
  if (!hero || !borders.length) return;
  const io = new IntersectionObserver((entries) => {
    const active = entries[0].isIntersecting;
    borders.forEach((b) => {
      if (active) b.classList.remove('is-paused');
      else b.classList.add('is-paused');
    });
  }, { threshold: 0.05 });
  io.observe(hero);
})();

// ---------------------------------------------------------------------------
// Neon Border — Originkit algorithm ported to vanilla JS
// ---------------------------------------------------------------------------
(function () {
  const container = document.querySelector('.neon-border');
  if (!container) return;

  const color = '#4ade80';
  const rounded = 24;
  const thickness = 3;
  const borderSize = 50;   // 50% — only half the border is lit
  const glow = 80;
  const speed = 8;
  const movement = 'continuous';

  // --- helpers ported from Originkit ---
  function withAlpha(input, alpha) {
    const a = Math.max(0, Math.min(1, alpha));
    const s = String(input).trim();
    const hex = s.match(/^#([0-9a-f]{3,8})$/i);
    if (hex) {
      let h = hex[1];
      if (h.length === 3 || h.length === 4) {
        h = h.split('').map((c) => c + c).join('');
      }
      const n = parseInt(h.slice(0, 6), 16);
      if (!Number.isFinite(n)) return `rgba(0,0,0,${a})`;
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }
    const rgb = s.match(/^rgba?\(([^)]+)\)/i);
    if (rgb) {
      const parts = rgb[1].split(',').map((v) => parseFloat(v));
      if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
        return `rgba(${parts[0]},${parts[1]},${parts[2]},${a})`;
      }
    }
    return `rgba(0,0,0,${a})`;
  }

  function perimeterPoint(u, w, h) {
    const d = (((u % 1) + 1) % 1) * 2 * (w + h);
    if (d < w) return [d, 0];
    if (d < w + h) return [w, d - w];
    if (d < w * 2 + h) return [w - (d - w - h), h];
    return [0, h - (d - w * 2 - h)];
  }

  function cornerLap(k, w, h) {
    const p = 2 * (w + h);
    const at = [0, w / p, (w + h) / p, (w * 2 + h) / p];
    return Math.floor(k / 4) + at[((k % 4) + 4) % 4];
  }

  function perimeterAngle(u, w, h) {
    const [x, y] = perimeterPoint(u, w, h);
    return (Math.atan2(x - w / 2, h / 2 - y) * 180) / Math.PI;
  }

  const ARC_SAMPLES = 24;
  const MIN_ARC = 0.015;

  function buildArc(lap, lengthPct, w, h, color) {
    const fw = w > 0 ? w : 100;
    const fh = h > 0 ? h : 100;
    const len = Math.max(0, Math.min(100, lengthPct));
    const span = Math.max(MIN_ARC, (len / 100) * 0.5);
    const solidT = len / 100;

    const stops = [];
    let base = 0;
    let prev = 0;
    let acc = 0;

    for (let i = 0; i <= ARC_SAMPLES; i++) {
      const f = i / ARC_SAMPLES;
      const angle = perimeterAngle(lap + (f - 0.5) * span, fw, fh);
      if (i === 0) {
        base = angle;
      } else {
        let d = angle - prev;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        acc += d;
      }
      prev = angle;

      const t = Math.abs(f - 0.5) * 2;
      const k =
        solidT >= 1 ? 1 : t <= solidT ? 1 : 1 - (t - solidT) / (1 - solidT);
      stops.push(
        `${withAlpha(color, k * k * (3 - 2 * k))} ${acc.toFixed(2)}deg`
      );
    }

    const end = acc.toFixed(2);
    stops.push(`${withAlpha(color, 0)} ${end}deg`);
    stops.push(`${withAlpha(color, 0)} 360deg`);

    return `conic-gradient(from ${base.toFixed(2)}deg at 50% 50%, ${stops.join(
      ', '
    )})`;
  }

  const SLOWEST_CYCLE = 30;
  const FASTEST_CYCLE = 4;
  const SLOWEST_STEP = 3;
  const FASTEST_STEP = 0.35;
  const STEP_EASE = [0.72, 0.16, 0.18, 1.05];
  const GLIDE_EASE = [0.65, 0, 0.35, 1];

  function makeEaseFn(pts) {
    const [x1, y1, x2, y2] = pts;
    if (x1 === y1 && x2 === y2) return (t) => t;
    const bez = (a, b, t) => {
      const u = 1 - t;
      return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t;
    };
    return (t) => {
      const x = Math.max(0, Math.min(1, t));
      let s = x;
      for (let i = 0; i < 8; i++) {
        const cx = bez(x1, x2, s) - x;
        const u = 1 - s;
        const dx =
          3 * u * u * x1 + 6 * u * s * (x2 - x1) + 3 * s * s * (1 - x2);
        if (Math.abs(dx) < 1e-6) break;
        s -= cx / dx;
        s = Math.max(0, Math.min(1, s));
      }
      return bez(y1, y2, s);
    };
  }

  const stepEase = makeEaseFn(STEP_EASE);
  const glideEase = makeEaseFn(GLIDE_EASE);

  const thick = Math.max(1, Math.min(10, thickness));
  const sizeRef = { w: 0, h: 0 };
  const radius =
    (Math.max(0, Math.min(100, rounded)) / 100) *
    (Math.min(sizeRef.w || 180, sizeRef.h || 180) / 2);
  const amount = Math.max(0, Math.min(100, glow)) / 100;
  const MAX_GLOW_REACH = 36;
  const MAX_GLOW_BLUR = 57;
  const glowOuter = 10 + MAX_GLOW_REACH + MAX_GLOW_BLUR * 2;

  const GLOW_LAYERS = [
    { blur: 8, opacity: 0.5, reach: 0.3 },
    { blur: 15, opacity: 0.3, reach: 0.6 },
    { blur: 57, opacity: 0.18, reach: 1 },
  ];

  const BAND_MASK_CSS = {
    WebkitMaskImage: 'linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)',
    WebkitMaskClip: 'content-box, border-box',
    WebkitMaskComposite: 'xor',
    maskImage: 'linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)',
    maskClip: 'content-box, border-box',
    maskComposite: 'exclude',
  };

  // --- build DOM ---
  const groupA = document.createElement('div');
  groupA.className = 'nb-group nb-group-a';
  const groupB = document.createElement('div');
  groupB.className = 'nb-group nb-group-b';
  container.appendChild(groupA);
  container.appendChild(groupB);

  function addGlowLayers(group) {
    GLOW_LAYERS.forEach((l, i) => {
      const layer = document.createElement('div');
      layer.className = 'nb-glow-layer';
      const r = thick + amount * MAX_GLOW_REACH * l.reach;
      Object.assign(layer.style, {
        position: 'absolute',
        inset: -glowOuter + 'px',
        boxSizing: 'border-box',
        padding: glowOuter + 'px',
        borderRadius: radius > 0 ? radius + glowOuter + 'px' : '0',
        opacity: l.opacity,
        mixBlendMode: 'plus-lighter',
        filter: l.blur ? `blur(${l.blur.toFixed(1)}px)` : 'none',
        WebkitFilter: l.blur ? `blur(${l.blur.toFixed(1)}px)` : 'none',
        ...BAND_MASK_CSS,
      });
      const band = document.createElement('div');
      band.className = 'nb-band';
      Object.assign(band.style, {
        position: 'absolute',
        inset: -r + 'px',
        boxSizing: 'border-box',
        padding: r + 'px',
        borderRadius: radius > 0 ? radius + r + 'px' : '0',
        background: 'var(--arc)',
        ...BAND_MASK_CSS,
        mixBlendMode: 'plus-lighter',
      });
      layer.appendChild(band);
      group.appendChild(layer);
    });

    Array.from({ length: 2 }).forEach((_, i) => {
      const wrap = document.createElement('div');
      Object.assign(wrap.style, {
        position: 'absolute',
        inset: '0',
        mixBlendMode: 'plus-lighter',
      });
      const band = document.createElement('div');
      band.className = 'nb-band';
      Object.assign(band.style, {
        position: 'absolute',
        inset: '0',
        boxSizing: 'border-box',
        padding: thick + 'px',
        borderRadius: radius > 0 ? radius + thick + 'px' : '0',
        background: 'var(--arc)',
        ...BAND_MASK_CSS,
        mixBlendMode: 'plus-lighter',
      });
      wrap.appendChild(band);
      group.appendChild(wrap);
    });
  }

  addGlowLayers(groupA);
  addGlowLayers(groupB);

  // --- animation ---
  let lap = 0;
  let corner = 0;
  let stepT = 0;
  let last = performance.now();
  let raf;

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const s = Math.max(0, Math.min(20, speed));

    if (s > 0) {
      const beat =
        movement === 'step'
          ? SLOWEST_STEP + ((FASTEST_STEP - SLOWEST_STEP) * (s - 1)) / 19
          : (SLOWEST_CYCLE + ((FASTEST_CYCLE - SLOWEST_CYCLE) * (s - 1)) / 19) /
            4;

      stepT += dt / beat;
      while (stepT >= 1) {
        stepT -= 1;
        corner += 1;
      }
      const eased =
        movement === 'step'
          ? stepEase(Math.min(1, stepT * 2))
          : glideEase(stepT);

      const rect = container.getBoundingClientRect();
      sizeRef.w = rect.width;
      sizeRef.h = rect.height;
      const w = rect.width;
      const h = rect.height;
      const from = cornerLap(corner, w, h);
      const to = cornerLap(corner + 1, w, h);
      lap = from + (to - from) * eased;

      groupA.style.setProperty('--arc', buildArc(lap, borderSize, w, h, color));
      groupB.style.setProperty(
        '--arc',
        buildArc(lap + 0.5, borderSize, w, h, color)
      );
    }

    raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);

  // Pause when scrolled past Hero
  const io = new IntersectionObserver((entries) => {
    const active = entries[0].isIntersecting;
    if (active) {
      raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
    }
  }, { threshold: 0.05 });
  io.observe(document.querySelector('.hero'));
})();

// ---------------------------------------------------------------------------
// Globe — Originkit algorithm ported to vanilla JS (three.js + d3-geo)
// ---------------------------------------------------------------------------
(function () {
  const container = document.querySelector('.globe-card');
  if (!container) return;

  // Config — matches your Originkit Globe props
  const speed = 2;
  const dots = { color: '#4ade80', size: 5, density: 8, allDots: false };
  const fill = 'dots';
  const scale = 8;
  const stopOnHover = true;
  const markerConfig = {
    markers: [
      { lat: 33.6007, lng: 73.0679, name: 'Emmad Safdar' },   // Rawalpindi, Pakistan
      { lat: 20.5937, lng: 78.9629, name: 'Vineeta Arya' },   // India
    ],
    color: '#4ade80',
    size: 60,
  };
  const direction = 'left';
  const initialLatitude = 23;
  // Longitude that faces the camera at load. With latLngToPosition
  // (z = cos(lat)cos(lng)) and the camera on +Z, longitude L faces the
  // camera when rotation.y = -L, so we store the value we want to see:
  // ~76°E = midpoint of Rawalpindi (73.07) and India center (78.96).
  const initialLongitude = 76;
  const oceanColor = '#050505';
  const outlineColor = '#4ade80';
  const showOutline = true;
  const graticuleColor = '#1f2937';
  const showGrid = true;
  const outlineWidth = 1;
  const dragSpeed = 5;
  const detail = 5;

  let renderer, scene, camera, globeGroup, oceanMesh, dotInstances,
    continentOutlineGroup, graticuleGroup, markerMeshes = [];
  let animationFrameId = null;
  let rotation = { x: 0, y: 0 };
  let targetRotation = { x: 0, y: 0 };
  let velocity = { x: 0, y: 0 };
  let isDragging = false;
  let isHovering = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let rotationSpeed = 0;
  let lerpFactor = 0.4;
  let velocityDecay = 0.7;
  let globeRadius = 1;
  let globeGroupObj = null;

  const baseRotationSpeed = (() => {
    const clamped = Math.max(0, Math.min(10, speed));
    return 0 + (clamped / 10) * 0.9;
  })();
  rotationSpeed = direction === 'left' ? -baseRotationSpeed : baseRotationSpeed;

  const dotSpacing = (() => {
    const clamped = Math.max(1, Math.min(10, dots.density));
    return (clamped / 10) * (8 - 24) + 24; // map 1..10 -> 24..8
  })();
  const dotSizeMultiplier = (() => {
    const clamped = Math.max(1, Math.min(10, dots.size));
    return (clamped / 10) * (0.5 - 0.1) + 0.1;
  })();
  const scaleMultiplier = (() => {
    const clamped = Math.max(1, Math.min(20, scale));
    return (clamped / 20) * (2 - 0.2) + 0.2;
  })();

  function parseColorToRgba(input) {
    if (!input || input.trim() === '') return { r: 0, g: 0, b: 0, a: 0 };
    const str = input.trim();
    const rgbaMatch = str.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/i
    );
    if (rgbaMatch) {
      return {
        r: Math.max(0, Math.min(255, parseFloat(rgbaMatch[1]))) / 255,
        g: Math.max(0, Math.min(255, parseFloat(rgbaMatch[2]))) / 255,
        b: Math.max(0, Math.min(255, parseFloat(rgbaMatch[3]))) / 255,
        a: rgbaMatch[4] !== undefined
          ? Math.max(0, Math.min(1, parseFloat(rgbaMatch[4])))
          : 1,
      };
    }
    const hex = str.replace(/^#/, '');
    if (hex.length === 8) {
      return {
        r: parseInt(hex.slice(0, 2), 16) / 255,
        g: parseInt(hex.slice(2, 4), 16) / 255,
        b: parseInt(hex.slice(4, 6), 16) / 255,
        a: parseInt(hex.slice(6, 8), 16) / 255,
      };
    }
    if (hex.length === 6) {
      return {
        r: parseInt(hex.slice(0, 2), 16) / 255,
        g: parseInt(hex.slice(2, 4), 16) / 255,
        b: parseInt(hex.slice(4, 6), 16) / 255,
        a: 1,
      };
    }
    return { r: 0, g: 0, b: 0, a: 1 };
  }

  function latLngToPosition(lat, lng) {
    const latRad = lat * (Math.PI / 180);
    const lngRad = lng * (Math.PI / 180);
    return {
      x: Math.cos(latRad) * Math.sin(lngRad),
      y: Math.sin(latRad),
      z: Math.cos(latRad) * Math.cos(lngRad),
    };
  }

  function simplifyRing(ring, detail) {
    if (ring.length < 2) return ring;
    if (detail >= 10) return ring;
    const stepSize = Math.max(1, Math.floor((detail / 10) * (1 - 10) + 10));
    const simplified = [ring[0]];
    for (let i = stepSize; i < ring.length - 1; i += stepSize) {
      simplified.push(ring[Math.min(i, ring.length - 1)]);
    }
    const lastPoint = ring[ring.length - 1];
    const firstPoint = ring[0];
    const isClosed =
      Math.abs(lastPoint[0] - firstPoint[0]) < 1e-4 &&
      Math.abs(lastPoint[1] - firstPoint[1]) < 1e-4;
    if (!isClosed) simplified.push(lastPoint);
    return simplified.length >= 2 ? simplified : ring;
  }

  // Loading / fallback state
  const loader = document.createElement('div');
  loader.className = 'globe-loading';
  loader.textContent = 'Loading globe…';
  container.appendChild(loader);

  function showFallback(msg) {
    loader.textContent = msg;
    loader.classList.add('globe-fallback');
  }

  async function init() {
    try {
    const rect = container.getBoundingClientRect();
    const containerWidth = rect.width || 400;
    const containerHeight = rect.height || 400;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(
      50,
      containerWidth / containerHeight,
      0.1,
      1e3
    );
    globeRadius = 1 * scaleMultiplier;
    const cameraDistance = 2.5 / scaleMultiplier;
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerWidth, containerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.opacity = '0';
    canvas.style.visibility = 'hidden';
    container.appendChild(canvas);

    const oceanRgba = parseColorToRgba(oceanColor);
    const outlineRgba = parseColorToRgba(outlineColor);
    const dotRgba = parseColorToRgba(dots.color);
    const markerRgba = parseColorToRgba(markerConfig.color);
    const graticuleRgba = parseColorToRgba(graticuleColor);

    const oceanColorObj = new THREE.Color(oceanColor);
    const oceanMaterial = new THREE.MeshBasicMaterial({
      color: oceanColorObj,
      transparent: oceanRgba.a < 1 || oceanRgba.a === 0,
      opacity: oceanRgba.a,
    });
    const oceanGeometry = new THREE.SphereGeometry(globeRadius, 64, 64);
    oceanMesh = new THREE.Mesh(oceanGeometry, oceanMaterial);

    continentOutlineGroup = new THREE.Group();
    graticuleGroup = new THREE.Group();

    globeGroupObj = new THREE.Group();

    if (showGrid && graticuleRgba.a > 0) {
      const graticuleColorObj = new THREE.Color(graticuleColor);
      const graticuleMaterial = new THREE.MeshBasicMaterial({
        color: graticuleColorObj,
        transparent: graticuleRgba.a < 1 || graticuleRgba.a === 0,
        opacity: graticuleRgba.a,
      });
      const gridWidth = 1;
      const gridSpacing = 15;
      for (let lat = -90; lat <= 90; lat += gridSpacing) {
        const positions = [];
        const segments = 64;
        for (let i = 0; i <= segments; i++) {
          const lng = (i / segments) * 360 - 180;
          const pos = latLngToPosition(lat, lng);
          positions.push(
            pos.x * globeRadius,
            pos.y * globeRadius,
            pos.z * globeRadius
          );
        }
        if (positions.length >= 6) {
          const points = positionsToVector3(pointsFromArray(positions));
          if (points.length >= 2) {
            const curve = new THREE.CatmullRomCurve3(points);
            const radius = (gridWidth / 10) * 0.01;
            const tubeGeometry = new THREE.TubeGeometry(
              curve,
              points.length * 2,
              radius,
              8,
              false
            );
            const tubeMesh = new THREE.Mesh(tubeGeometry, graticuleMaterial);
            tubeMesh.renderOrder = 0;
            graticuleGroup.add(tubeMesh);
          }
        }
      }
      for (let lng = -180; lng < 180; lng += gridSpacing) {
        const positions = [];
        const segments = 64;
        for (let i = 0; i <= segments; i++) {
          const lat = (i / segments) * 180 - 90;
          const pos = latLngToPosition(lat, lng);
          positions.push(
            pos.x * globeRadius,
            pos.y * globeRadius,
            pos.z * globeRadius
          );
        }
        if (positions.length >= 6) {
          const points = positionsToVector3(pointsFromArray(positions));
          if (points.length >= 2) {
            const curve = new THREE.CatmullRomCurve3(points);
            const radius = (gridWidth / 10) * 0.01;
            const tubeGeometry = new THREE.TubeGeometry(
              curve,
              points.length * 2,
              radius,
              8,
              false
            );
            const tubeMesh = new THREE.Mesh(tubeGeometry, graticuleMaterial);
            tubeMesh.renderOrder = 0;
            graticuleGroup.add(tubeMesh);
          }
        }
      }
    }

    // Render base globe (ocean + grid + markers) immediately, land data async
    // Camera on +Z: longitude L faces camera when rotation.y = -L,
    // latitude is centered when rotation.x = +lat.
    // Euler order YXZ: yaw (spin) is applied in world space, so the globe
    // spins left-to-right around the vertical axis and never tumbles.
    globeGroupObj.rotation.order = 'YXZ';
    globeGroupObj.rotation.y = (-initialLongitude * Math.PI) / 180;
    globeGroupObj.rotation.x = (initialLatitude * Math.PI) / 180;
    scene.add(globeGroupObj);
    globeGroupObj.add(oceanMesh);
    if (showGrid && graticuleRgba.a > 0) {
      globeGroupObj.add(graticuleGroup);
    }
    updateMarkers();
    markerMeshes.forEach((mesh) => globeGroupObj.add(mesh));

    rotation.x = (initialLatitude * Math.PI) / 180;
    rotation.y = (-initialLongitude * Math.PI) / 180;
    targetRotation.x = rotation.x;
    targetRotation.y = rotation.y;

    const smoothingN = Math.max(0, Math.min(1, 8 / 10));
    lerpFactor = smoothingN === 0 ? 1 : 0.4 + (smoothingN / 1) * (0.03 - 0.4);
    velocityDecay = smoothingN === 0 ? 1 : 0.7 + (smoothingN / 1) * (0.96 - 0.7);

    renderer.render(scene, camera);
    canvas.style.opacity = '1';
    canvas.style.visibility = 'visible';
    animate();

    // Debug helper: set rotation and force a render
    window.__setGlobeRotation = (latDeg, lngDeg) => {
      rotation.x = (latDeg * Math.PI) / 180;
      rotation.y = (-lngDeg * Math.PI) / 180;
      targetRotation.x = rotation.x;
      targetRotation.y = rotation.y;
      globeGroupObj.rotation.x = rotation.x;
      globeGroupObj.rotation.y = rotation.y;
      renderer.render(scene, camera);
    };

    // Resize observer
    const ro = new ResizeObserver(() => {
      const newWidth = container.clientWidth || container.offsetWidth || 400;
      const newHeight = container.clientHeight || container.offsetHeight || 400;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      const newCameraDistance = 2.5 / scaleMultiplier;
      camera.position.set(0, 0, newCameraDistance);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    });
    ro.observe(container);

    // Mouse interaction
    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      velocity.x = 0;
      velocity.y = 0;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });
    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const sensitivity = (() => {
        const clamped = Math.max(0, Math.min(10, dragSpeed));
        return 0.001 + (clamped / 10) * (0.02 - 0.001);
      })();
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      // Horizontal mouse movement spins the globe left/right (y axis),
      // vertical movement tilts it (x axis).
      targetRotation.y += dx * sensitivity;
      targetRotation.x += dy * sensitivity;
      targetRotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, targetRotation.x)
      );
      velocity.y = dx * sensitivity * 0.3;
      velocity.x = dy * sensitivity * 0.3;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });
    document.addEventListener('mouseup', () => {
      isDragging = false;
    });

    window.__globeStage = 'base-rendered';

    // Load land data (110m = smaller/faster than 50m; with timeout fallback)
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      const response = await fetch(
        'https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json',
        { signal: controller.signal }
      );
      clearTimeout(timeout);
      if (!response.ok) throw new Error('Failed to load land data');
      const landFeatures = await response.json();
      loader.remove();

      if (showOutline && outlineRgba.a > 0) {
        const outlineColorObj = new THREE.Color(outlineColor);
        const outlineMaterial = new THREE.MeshBasicMaterial({
          color: outlineColorObj,
          transparent: outlineRgba.a < 1,
          opacity: outlineRgba.a,
          depthTest: true,
          depthWrite: true,
        });
        const projection = d3.geoEquirectangular();
        const pathGenerator = d3.geoPath().projection(projection);
        landFeatures.features.forEach((feature) => {
          const geometry = feature.geometry;
          if (!geometry || !geometry.coordinates) return;
          const processRing = (ring) => {
            if (ring.length < 2) return;
            const simplifiedRing = simplifyRing(ring, detail);
            const positions = [];
            simplifiedRing.forEach((coord) => {
              const [lng, lat] = coord;
              const pos = latLngToPosition(lat, lng);
              positions.push(
                pos.x * globeRadius,
                pos.y * globeRadius,
                pos.z * globeRadius
              );
            });
            if (positions.length >= 6) {
              const points = positionsToVector3(pointsFromArray(positions));
              if (points.length > 0 &&
                points[0].distanceTo(points[points.length - 1]) > 0.001) {
                points.push(points[0].clone());
              }
              if (points.length >= 2) {
                const curve = new THREE.CatmullRomCurve3(points);
                const radius = (outlineWidth / 10) * 0.01;
                const tubeGeometry = new THREE.TubeGeometry(
                  curve,
                  points.length * 2,
                  radius,
                  8,
                  false
                );
                const tubeMesh = new THREE.Mesh(tubeGeometry, outlineMaterial);
                tubeMesh.renderOrder = 0;
                continentOutlineGroup.add(tubeMesh);
              }
            }
          };
          if (geometry.type === 'Polygon' && geometry.coordinates.length > 0) {
            processRing(geometry.coordinates[0]);
          } else if (geometry.type === 'MultiPolygon') {
            geometry.coordinates.forEach((polygon) => {
              if (polygon.length > 0) processRing(polygon[0]);
            });
          }
        });
      }

      // Build dot bitmap
      const bitmapWidth = 2048;
      const bitmapHeight = 1024;
      const offscreenCanvas = document.createElement('canvas');
      offscreenCanvas.width = bitmapWidth;
      offscreenCanvas.height = bitmapHeight;
      const ctx = offscreenCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Canvas not supported');
      const projection = d3.geoEquirectangular().fitSize(
        [bitmapWidth, bitmapHeight],
        { type: 'Sphere' }
      );
      const pathGenerator = d3.geoPath().projection(projection).context(ctx);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, bitmapWidth, bitmapHeight);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      landFeatures.features.forEach((feature) => {
        pathGenerator(feature);
      });
      ctx.fill();
      const imageData = ctx.getImageData(0, 0, bitmapWidth, bitmapHeight);
      const pixels = imageData.data;
      const isOnLand = (lng, lat) => {
        const x =
          Math.round(((lng + 180) / 360) * bitmapWidth) % bitmapWidth;
        const y = Math.round(((90 - lat) / 180) * bitmapHeight);
        const clampedY = Math.max(0, Math.min(bitmapHeight - 1, y));
        const idx = (clampedY * bitmapWidth + x) * 4;
        return pixels[idx] > 128;
      };

      if (fill === 'solid') {
        // Solid fill mode skipped for performance; fall back to dots
      }

      const dotCoordinates = [];
      const baseStep = dotSpacing * 0.08;
      for (let lat = -90; lat <= 90; lat += baseStep) {
        const latRad = (Math.abs(lat) * Math.PI) / 180;
        const cosLat = Math.cos(latRad);
        const lngStep =
          cosLat > 0.01
            ? baseStep / Math.max(0.3, cosLat)
            : 360;
        for (let lng = -180; lng < 180; lng += lngStep) {
          if (dots.allDots || isOnLand(lng, lat)) {
            dotCoordinates.push([lng, lat]);
          }
        }
      }

      if (dotCoordinates.length > 0) {
        const dotGeometry = new THREE.SphereGeometry(
          0.01 * dotSizeMultiplier,
          4,
          4
        );
        const dotColorObj = new THREE.Color(dots.color);
        const dotMaterial = new THREE.MeshBasicMaterial({
          color: dotColorObj,
          transparent: dotRgba.a < 1 || dotRgba.a === 0,
          opacity: dotRgba.a,
        });
        dotInstances = new THREE.InstancedMesh(
          dotGeometry,
          dotMaterial,
          dotCoordinates.length
        );
        const matrix = new THREE.Matrix4();
        for (let i = 0; i < dotCoordinates.length; i++) {
          const [lng, lat] = dotCoordinates[i];
          const pos = latLngToPosition(lat, lng);
          matrix.makeScale(1, 1, 1);
          matrix.setPosition(
            pos.x * globeRadius,
            pos.y * globeRadius,
            pos.z * globeRadius
          );
          dotInstances.setMatrixAt(i, matrix);
        }
        dotInstances.instanceMatrix.needsUpdate = true;
        globeGroupObj.add(dotInstances);
      }

      updateMarkers();
      markerMeshes.forEach((mesh) => globeGroupObj.add(mesh));
      globeGroupObj.add(continentOutlineGroup);
      renderer.render(scene, camera);
      window.__globeStage = 'land-loaded';
    } catch (err) {
      console.error('Globe load error:', err);
      showFallback('Globe data unavailable — check your connection. The rest of the site still works.');
    }
    } catch (err) {
      window.__globeError = String(err && err.stack || err);
      console.error('Globe init error:', err);
      showFallback('Globe failed to start.');
    }
  }

  function positionsFromArray(arr) {
    const points = [];
    for (let i = 0; i < arr.length; i += 3) {
      points.push(new THREE.Vector3(arr[i], arr[i + 1], arr[i + 2]));
    }
    return points;
  }

  function pointsFromArray(arr) {
    return positionsFromArray(arr);
  }

  function positionsToVector3(points) {
    return points;
  }

  function updateMarkers() {
    markerMeshes.forEach((mesh) => {
      if (globeGroupObj) globeGroupObj.remove(mesh);
    });
    markerMeshes = [];
    // Clear existing name labels
    container.querySelectorAll('.globe-marker-label').forEach((el) => el.remove());
    if (markerConfig.markers && markerConfig.markers.length > 0) {
      // Tiny dots: 2% of globe radius, no glow spheres
      const markerSize = 0.02;
      const markerGeometry = new THREE.SphereGeometry(markerSize, 16, 16);
      const markerColorObj = new THREE.Color(markerConfig.color);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: markerColorObj,
        transparent: true,
        opacity: 0.9,
      });
      markerConfig.markers.forEach((marker) => {
        if (
          !marker ||
          typeof marker.lat !== 'number' ||
          typeof marker.lng !== 'number'
        )
          return;
        const pos = latLngToPosition(marker.lat, marker.lng);
        const markerMesh = new THREE.Mesh(
          markerGeometry,
          markerMaterial.clone()
        );
        markerMesh.position.set(
          pos.x * globeRadius,
          pos.y * globeRadius,
          pos.z * globeRadius
        );
        globeGroupObj.add(markerMesh);
        markerMeshes.push(markerMesh);

        // Name label anchored to this marker (screen-projected each frame)
        if (marker.name) {
          const label = document.createElement('div');
          label.className = 'globe-marker-label';
          label.textContent = marker.name;
          // Stagger: first marker's label sits higher so overlapping
          // markers (Pakistan/India are close) never cover each other
          label.dataset.level = String(markerConfig.markers.indexOf(marker));
          container.appendChild(label);
          markerMesh.userData.label = label;
          markerMesh.userData.basePos = new THREE.Vector3(
            pos.x * globeRadius, pos.y * globeRadius, pos.z * globeRadius
          );
        }
      });

      // Arc removed per request — dots only. Keep group handle for debugging.
      window.__globeGroup = globeGroupObj;
    }
  }

  function animate() {
    let needsRender = false;
    const threshold = 0.01;

    if (
      !isDragging &&
      rotationSpeed !== 0 &&
      !window.__rotPaused &&
      (!stopOnHover || !isHovering)
    ) {
      targetRotation.y += rotationSpeed * 0.01;
      needsRender = true;
    }

    if (!isDragging && lerpFactor < 1) {
      if (Math.abs(velocity.x) > threshold || Math.abs(velocity.y) > threshold) {
        targetRotation.x += velocity.x;
        targetRotation.y += velocity.y;
        // Tilt (x) is clamped; yaw (y) wraps freely so spin never stalls
        targetRotation.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, targetRotation.x)
        );
        velocity.x *= velocityDecay;
        velocity.y *= velocityDecay;
      } else {
        velocity.x = 0;
        velocity.y = 0;
      }
    }

    const dx = targetRotation.x - rotation.x;
    const dy = targetRotation.y - rotation.y;
    if (
      Math.abs(dx) > threshold ||
      Math.abs(dy) > threshold ||
      rotationSpeed !== 0 ||
      isDragging
    ) {
      rotation.x += dx * lerpFactor;
      rotation.y += dy * lerpFactor;
      // Tilt (x) clamped to a hemisphere; yaw (y) rotates freely 360°
      rotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, rotation.x)
      );
      needsRender = true;
    }

    if (
      needsRender ||
      rotationSpeed !== 0 ||
      isDragging
    ) {
      globeGroupObj.rotation.x = rotation.x;
      globeGroupObj.rotation.y = rotation.y;
      renderer.render(scene, camera);

      // Update marker name labels from projected screen positions
      const rectG = container.getBoundingClientRect();
      markerMeshes.forEach((mesh) => {
        const label = mesh.userData.label;
        if (!label) return;
        const v = mesh.userData.basePos.clone().applyEuler(globeGroupObj.rotation);
        // Push label slightly above the surface along its normal
        v.multiplyScalar(1 + 0.06 / globeRadius);
        v.project(camera);
        const behind = v.z > 1;
        const sx = (v.x * 0.5 + 0.5) * rectG.width;
        const sy = (-v.y * 0.5 + 0.5) * rectG.height;
        if (behind || sx < -80 || sx > rectG.width + 80) {
          label.style.opacity = '0';
        } else {
          label.style.opacity = '1';
          label.style.left = sx + 'px';
          label.style.top = sy + 'px';
        }
      });
    }

    const hasVelocity =
      Math.abs(velocity.x) > threshold ||
      Math.abs(velocity.y) > threshold;
    const hasLerpDelta =
      Math.abs(dx) > threshold || Math.abs(dy) > threshold;
    const needsContinue =
      isDragging || rotationSpeed !== 0 || hasVelocity || hasLerpDelta;
    if (needsContinue) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      animationFrameId = null;
    }
  }

  init();
})();

/* ---------- Liquid Glass Clocks (Originkit) ---------- */
(function() {
  function getTimeInTz(offsetMinutes) {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + offsetMinutes * 60000);
  }
  function drawClock(canvas, offsetMin) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cx = W/2, cy = H/2, R = Math.min(W,H)/2 - 14;
    const t = getTimeInTz(offsetMin);
    const h = t.getHours() % 12;
    const m = t.getMinutes();
    const s = t.getSeconds() + t.getMilliseconds()/1000;
    ctx.clearRect(0,0,W,H);
    const og = ctx.createRadialGradient(cx,cy,R*0.8,cx,cy,R*1.1);
    og.addColorStop(0,'rgba(74,222,128,0.18)');
    og.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = og; ctx.fillRect(0,0,W,H);
    const body = ctx.createRadialGradient(cx-R*0.3,cy-R*0.3,R*0.1,cx,cy,R);
    body.addColorStop(0,'rgba(31,41,55,0.95)');
    body.addColorStop(0.6,'rgba(17,24,39,0.95)');
    body.addColorStop(1,'rgba(0,0,0,0.98)');
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fillStyle=body; ctx.fill();
    ctx.beginPath(); ctx.arc(cx,cy,R*0.92,0,Math.PI*2);
    ctx.lineWidth=1; ctx.strokeStyle='rgba(74,222,128,0.25)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.lineWidth=2.5; ctx.strokeStyle='rgba(74,222,128,0.6)'; ctx.stroke();
    for (let i=0;i<60;i++){
      const a = (i*6-90)*Math.PI/180;
      const major = i%5===0;
      const r1 = major ? R-12 : R-8;
      const x1 = cx+Math.cos(a)*r1, y1=cy+Math.sin(a)*r1;
      const x2 = cx+Math.cos(a)*(R-3), y2=cy+Math.sin(a)*(R-3);
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
      ctx.lineWidth = major ? 2.5 : 1;
      ctx.strokeStyle = major ? 'rgba(74,222,128,0.85)' : 'rgba(127,184,214,0.4)';
      ctx.stroke();
    }
    const ha = ((h+m/60)*30-90)*Math.PI/180;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(ha);
    const hg = ctx.createLinearGradient(0,0,R*0.48,0);
    hg.addColorStop(0,'rgba(74,222,128,0.4)'); hg.addColorStop(1,'rgba(74,222,128,1)');
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(R*0.48,0);
    ctx.lineWidth=R*0.07; ctx.lineCap='round'; ctx.strokeStyle=hg; ctx.shadowColor='#4ade80'; ctx.shadowBlur=12; ctx.stroke();
    ctx.shadowBlur=0; ctx.restore();
    const ma = (m*6+s/60*6-90)*Math.PI/180;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(ma);
    const mg = ctx.createLinearGradient(0,0,R*0.72,0);
    mg.addColorStop(0,'rgba(127,184,214,0.4)'); mg.addColorStop(1,'rgba(127,184,214,1)');
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(R*0.72,0);
    ctx.lineWidth=R*0.045; ctx.lineCap='round'; ctx.strokeStyle=mg; ctx.shadowColor='#7fb8d6'; ctx.shadowBlur=10; ctx.stroke();
    ctx.shadowBlur=0; ctx.restore();
    const sa = (s*6-90)*Math.PI/180;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(sa);
    ctx.beginPath(); ctx.moveTo(-R*0.12,0); ctx.lineTo(R*0.82,0);
    ctx.lineWidth=1.8; ctx.lineCap='round'; ctx.strokeStyle='#fa7319'; ctx.shadowColor='#fa7319'; ctx.shadowBlur=8; ctx.stroke();
    ctx.shadowBlur=0; ctx.restore();
    const hub = ctx.createRadialGradient(cx,cy,0,cx,cy,R*0.06);
    hub.addColorStop(0,'#fff'); hub.addColorStop(0.5,'#4ade80'); hub.addColorStop(1,'#166534');
    ctx.beginPath(); ctx.arc(cx,cy,R*0.05,0,Math.PI*2); ctx.fillStyle=hub; ctx.fill();
    const hh = String(t.getHours()).padStart(2,'0');
    const mm = String(t.getMinutes()).padStart(2,'0');
    const ss = String(t.getSeconds()).padStart(2,'0');
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillStyle = '#e5e7eb'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.shadowColor='rgba(74,222,128,0.5)'; ctx.shadowBlur=6;
    ctx.fillText(hh+':'+mm+':'+ss, cx, cy + R*0.38);
    ctx.shadowBlur=0;
  }
  function init() {
    const c1 = document.getElementById('clock-emmad');
    const c2 = document.getElementById('clock-vineeta');
    if (!c1 || !c2) return;
    const tick = () => { drawClock(c1, 300); drawClock(c2, 330); };
    tick(); setInterval(tick, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
'@