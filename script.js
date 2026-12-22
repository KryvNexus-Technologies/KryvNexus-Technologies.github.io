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

// Canvas Globe component — Black + Grey world map (Originkit-inspired)
(function () {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // World continents simplified polygons [lat, lon] — black/grey map
  const LAND = '#d1d5db';   // continents bright grey
  const OCEAN = '#374151';  // oceans dark grey
  const GREEN = '#4ade80';  // arc + markers only

  const WORLD = [
    // North America
    [[7, -86], [17, -88], [23, -89], [27, -102], [32, -117], [37, -120], [45, -124], [49, -125], [55, -132], [60, -135], [70, -138], [75, -125], [83, -95], [80, -65], [75, -55], [60, -50], [45, -55], [40, -74], [35, -80], [30, -86], [25, -80], [18, -83], [7, -86]],
    // Central America
    [[18, -90], [15, -90], [12, -88], [9, -84], [7, -80], [8, -78], [11, -85], [15, -88], [18, -90]],
    // South America
    [[12, -80], [10, -70], [2, -60], [0, -50], [10, -35], [20, -45], [30, -60], [35, -60], [40, -62], [45, -70], [50, -72], [55, -68], [55, -65], [45, -58], [30, -50], [15, -48], [10, -60], [12, -80]],
    // Europe
    [[35, -10], [36, 0], [40, 5], [44, 8], [48, 10], [50, 12], [55, 13], [60, 15], [65, 20], [70, 25], [75, 30], [80, 25], [82, 15], [78, 5], [70, 0], [60, -8], [55, -12], [45, -8], [35, -10]],
    // Africa
    [[37, -18], [30, -16], [25, -18], [20, -17], [15, -17], [10, -18], [5, -20], [0, -22], [-10, -20], [-15, -15], [-20, -12], [-25, -15], [-30, -20], [-35, -22], [-35, 18], [-30, 25], [-25, 30], [-20, 32], [-15, 38], [-10, 40], [0, 42], [10, 45], [15, 50], [20, 55], [25, 55], [30, 35], [35, 15], [37, -18]],
    // Asia
    [[10, 75], [12, 77], [15, 78], [20, 78], [25, 75], [30, 75], [32, 74], [35, 73], [37, 75], [40, 78], [45, 80], [50, 85], [55, 88], [60, 90], [65, 95], [70, 100], [75, 105], [80, 110], [82, 120], [80, 130], [75, 135], [70, 140], [65, 145], [60, 145], [55, 150], [50, 155], [45, 150], [40, 140], [35, 130], [30, 125], [25, 120], [20, 118], [15, 120], [10, 120], [5, 115], [0, 105], [-5, 100], [-10, 95], [0, 92], [5, 97], [10, 95], [12, 90], [15, 85], [20, 80], [25, 82], [10, 75]],
    // Indian subcontinent detail (India/Pakistan region)
    [[25, 68], [28, 69], [30, 72], [32, 75], [35, 76], [37, 75], [35, 73], [33, 71], [30, 70], [28, 69], [27, 70], [25, 72], [23, 74], [20, 76], [18, 76], [15, 75], [12, 76], [10, 77], [8, 78], [6, 80], [8, 82], [12, 82], [15, 80], [18, 80], [22, 78], [25, 76], [25, 68]],
    // Middle East
    [[30, 35], [35, 40], [40, 45], [45, 50], [48, 55], [50, 60], [52, 65], [30, 65], [25, 55], [22, 50], [20, 45], [25, 40], [30, 35]],
    // Australia
    [[-10, 112], [-10, 120], [-15, 125], [-20, 130], [-25, 135], [-30, 140], [-35, 145], [-40, 148], [-43, 145], [-40, 140], [-35, 138], [-30, 135], [-25, 130], [-20, 125], [-15, 120], [-10, 115], [-10, 112]],
    // Antarctica
    [[-60, -120], [-60, -90], [-60, -60], [-60, -30], [-60, 0], [-60, 30], [-60, 60], [-60, 90], [-60, 120], [-60, 150], [-60, 180], [-70, -150], [-75, -120], [-80, -60], [-85, 0], [-80, 60], [-70, 120], [-60, 150], [-60, 180], [-60, -120]],
  ];

  let rot = 0;
  let speed = 0.002;   // Speed 2 (slow)
  let running = true;
  const LON0 = (-23) * Math.PI / 180;   // Long -23
  const LAT0 = 23 * Math.PI / 180;      // Lat 23

  // Pause when scrolled out of view
  const io = new IntersectionObserver((entries) => {
    running = entries[0].isIntersecting;
  }, { threshold: 0.1 });
  io.observe(canvas);

  function fitCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const size = Math.min(Math.max(rect.width, 280), 420);
    canvas.width = size;
    canvas.height = size;
    return size;
  }

  // Orthographic projection onto disk
  function project(lat, lon) {
    const la = lat * Math.PI / 180;
    const lo = lon * Math.PI / 180;
    // rotate globe around Y by rot
    const l = lo - rot;
    const c = Math.cos(LAT0), s = Math.sin(LAT0);
    const x = Math.cos(la) * Math.sin(l);
    const y = c * Math.sin(la) - s * Math.cos(la) * Math.cos(l);
    const z = s * Math.sin(la) + c * Math.cos(la) * Math.cos(l);
    if (z <= 0) return null; // back face
    return { x, y, z };
  }

  function drawPolygon(points) {
    let began = false;
    for (const [lat, lon] of points) {
      const p = project(lat, lon);
      if (!p) { began = false; continue; }
      const cx = canvas.width / 2 + p.x * R;
      const cy = canvas.height / 2 - p.y * R;
      if (!began) { ctx.beginPath(); ctx.moveTo(cx, cy); began = true; }
      else ctx.lineTo(cx, cy);
    }
    if (began) { ctx.closePath(); ctx.fill(); }
  }

  function draw() {
    if (!running) { requestAnimationFrame(draw); return; }
    const size = fitCanvas();
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, size, size);

    // Ocean disk
    const cX = size / 2, cY = size / 2;
    ctx.beginPath();
    ctx.arc(cX, cY, R, 0, Math.PI * 2);
    ctx.fillStyle = OCEAN;
    ctx.fill();

    // Land masses
    ctx.fillStyle = LAND;
    WORLD.forEach(drawPolygon);

    // Grid / graticule subtle
    ctx.strokeStyle = 'rgba(209, 213, 219, 0.08)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.arc(cX, cY, R, 0, Math.PI * 2);
    ctx.stroke();

    // Green arc between Pakistan & India (draw before markers)
    const pa = project(33.7, 73.1);
    const inP = project(22.3, 77.5);
    if (pa && inP) {
      const ax = cX + pa.x * R, ay = cY - pa.y * R;
      const bx = cX + inP.x * R, by = cY - inP.y * R;
      const mx = (ax + bx) / 2, my = (ay + by) / 2 - 28;
      const grad = ctx.createLinearGradient(ax, ay, bx, by);
      grad.addColorStop(0, 'rgba(74, 222, 128, 0.9)');
      grad.addColorStop(0.5, 'rgba(74, 222, 128, 0.5)');
      grad.addColorStop(1, 'rgba(74, 222, 128, 0.9)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = 'rgba(74, 222, 128, 0.5)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(mx, my, bx, by);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Markers + labels — separated, no overlap
    const markerData = [
      { lat: 33.7, lon: 73.1, label: 'Emmad — Pakistan', tag: '[PAKISTAN]', offsetY: -24 },
      { lat: 22.3, lon: 77.5, label: 'Vineeta — India', tag: '[INDIA]', offsetY: 24 },
    ];
    markerData.forEach(({ lat, lon, label, tag, offsetY }) => {
      const p = project(lat, lon);
      if (!p) return;
      const x = cX + p.x * R, y = cY - p.y * R;
      // leader line from dot to label (12px)
      const labelX = x, labelY = y + offsetY;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(labelX, labelY);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // glow dot
      const grad = ctx.createRadialGradient(x, y, 0, x, y, 18);
      grad.addColorStop(0, 'rgba(74, 222, 128, 0.9)');
      grad.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      // green dot
      ctx.fillStyle = GREEN;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // label pill
      ctx.font = 'bold 13px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const tagW = ctx.measureText(tag).width + 14;
      const lblW = ctx.measureText(label).width + 14;
      const pillW = Math.max(tagW, lblW);
      const pillH = 20;
      const px = x - pillW / 2;
      const py = labelY - pillH / 2;
      // black pill bg
      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      roundedRect(px, py, pillW, pillH, 6);
      ctx.fill();
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 1;
      ctx.stroke();
      // tag
      ctx.fillStyle = '#9ca3af';
      ctx.fillText(tag, x, py + pillH / 2 - 2);
      // label
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, x, py + pillH / 2 + 9);
    });

    rot += speed;
    requestAnimationFrame(draw);
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  window.addEventListener('resize', draw);
  draw();
})();

// Neon Border — Originkit algorithm ported to vanilla JS
(function () {
  const container = document.querySelector('.neon-border');
  if (!container) return;

  const color = '#4ade80';
  const rounded = 24;
  const thickness = 6;
  const borderSize = 50;   // 50% — only half the border is lit
  const glow = 100;
  const speed = 16;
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
    WebkitMaskComposite: 'destination-out',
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
