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

// Canvas Globe component (Originkit-inspired dotted rotating globe)
(function () {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const R = 150;
  const DOTS = 800;
  const dots = [];
  for (let i = 0; i < DOTS; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    dots.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
    });
  }

  // Markers: Pakistan (Emmad) and India (Vineeta)
  function latLonToVec(lat, lon) {
    const la = lat * Math.PI / 180;
    const lo = lon * Math.PI / 180;
    return {
      x: Math.cos(la) * Math.cos(lo),
      y: Math.sin(la),
      z: Math.cos(la) * Math.sin(lo),
    };
  }
  const markers = [
    { vec: latLonToVec(33.7, 73.1), label: 'Emmad — Pakistan' },
    { vec: latLonToVec(22.3, 77.5), label: 'Vineeta — India' },
  ];

  let rot = 0;
  let running = true;

  // Pause when scrolled out of view
  const io = new IntersectionObserver((entries) => {
    running = entries[0].isIntersecting;
  }, { threshold: 0.1 });
  io.observe(canvas);

  function project(v) {
    // rotate around Y axis
    const c = Math.cos(rot), s = Math.sin(rot);
    const rx = v.x * c - v.z * s;
    const rz = v.x * s + v.z * c;
    const ry = v.y;
    // perspective
    const scale = R / (R + rz * 0.5 + R);
    return { x: canvas.width / 2 + rx * R, y: canvas.height / 2 - ry * R, z: rz, scale };
  }

  function draw() {
    if (!running) { requestAnimationFrame(draw); return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // dots
    const projected = dots.map((d) => ({ d, p: project(d) }));
    projected.sort((a, b) => a.p.z - b.p.z);
    projected.forEach(({ p }) => {
      const brightness = (p.z + 1) / 2;
      ctx.fillStyle = `rgba(74, 222, 128, ${0.15 + brightness * 0.6})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.2 + p.scale * 0.6, 0, Math.PI * 2);
      ctx.fill();
    });

    // arc between markers (draw first so markers on top)
    const mp = markers.map((m) => ({ m, p: project(m.vec) }));
    // curved line via intermediate point
    const a = mp[0].p, b = mp[1].p;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - 40;
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx, my, b.x, b.y);
    ctx.stroke();

    // markers
    mp.forEach(({ m, p }) => {
      // glow
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 16);
      grad.addColorStop(0, 'rgba(74, 222, 128, 0.9)');
      grad.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
      ctx.fill();
      // dot
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fill();
      // label
      ctx.fillStyle = '#e5e5e5';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(m.label, p.x, p.y - 12);
    });

    rot += 0.003;
    requestAnimationFrame(draw);
  }

  draw();
})();
