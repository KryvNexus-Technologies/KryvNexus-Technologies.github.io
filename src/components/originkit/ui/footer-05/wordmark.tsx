/* eslint-disable */
// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";
// The footer's big wordmark: solid letters above, characters below, a wipe-in intro and a pointer that parts the letters.
// Ported from the "This footer section" project's site.js. Pauses with the page's motion gate.
import { useEffect, useRef } from "react";

const WORD = "KRYV-NEXUS";
const FONT_FAMILY = `"JetBrains Mono", "Fira Code", "Courier New", monospace`;

type Pt = { x: number; y: number; top: boolean; g: string; ox: number; oy: number; rv: number };

export default function Wordmark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const footer = c.closest(".vfoot");
    const glyphs = "+*=#%-:.";
    const stray = "01[]{}<>?=@*.|";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPLIT = 0.52, BLEND = 0.36, FADE_END = 0.72, INTRO_MS = 2600;
    let W = 0, H = 0, cell = 6, dpr = 1;
    let pts: Pt[] = [];
    let dust: { x: number; y: number; g: string; p: number }[] = [];
    let sparks: { x: number; y: number; vx: number; vy: number; g: string; life: number }[] = [];
    let solid: HTMLCanvasElement | null = null, work: HTMLCanvasElement | null = null, wx: CanvasRenderingContext2D | null = null;
    const ptr = { x: -9999, y: -9999, sx: -9999, sy: -9999, on: false, h: 0, lx: 0, ly: 0 };
    let introStart: number | null = reduce ? -1e9 : null;
    let raf = 0, running = false, active = true, disposed = false, built = false, lowQ = false;

    const font = (s: number) => `600 ${s}px ${FONT_FAMILY}`;

    function build() {
      dpr = Math.min(devicePixelRatio || 1, lowQ ? 1 : 2);
      const r = c!.getBoundingClientRect(); W = r.width; H = r.height;
      if (W < 2 || H < 2) return;
      c!.width = W * dpr; c!.height = H * dpr; x!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.max(5, Math.round(W / 170));
      let fs = H * 1.5;
      const m = document.createElement("canvas").getContext("2d")!;
      m.font = font(fs); const tw = m.measureText(WORD).width; fs *= Math.min(1, (W * 0.97) / tw);
      m.font = font(fs);
      const asc = m.measureText(WORD[0]).actualBoundingBoxAscent || fs * 0.72;
      const base = H * 0.12 + asc, left = W * 0.012;
      const o = document.createElement("canvas"), ox = o.getContext("2d")!;
      o.width = W | 0; o.height = H | 0;
      ox.font = font(fs); ox.textBaseline = "alphabetic"; ox.fillStyle = "#fff";
      ox.fillText(WORD, left, base);
      const d = ox.getImageData(0, 0, W | 0, H | 0).data; pts = [];
      for (let y = 0; y < H; y += cell) for (let xx = 0; xx < W; xx += cell * 0.62) {
        const a = d[((y | 0) * (W | 0) + (xx | 0)) * 4 + 3];
        if (a > 110) pts.push({ x: xx, y, top: y + cell * 0.5 < H * BLEND,
          g: glyphs[(Math.random() * glyphs.length) | 0], ox: 0, oy: 0, rv: (xx / W) * 0.55 + Math.random() * 0.2 });
      }
      solid = document.createElement("canvas"); solid.width = W * dpr; solid.height = H * dpr;
      const sx = solid.getContext("2d")!; sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gr = sx.createLinearGradient(0, H * 0.1, 0, H * FADE_END);
      gr.addColorStop(0, "#22d3ee"); gr.addColorStop(0.35, "#22d3ee");
      gr.addColorStop(0.5, "rgba(34,211,238,.78)"); gr.addColorStop(0.65, "rgba(34,211,238,.45)");
      gr.addColorStop(0.8, "rgba(34,211,238,.18)"); gr.addColorStop(0.92, "rgba(34,211,238,.05)"); gr.addColorStop(1, "rgba(34,211,238,0)");
      sx.font = font(fs); sx.textBaseline = "alphabetic"; sx.fillStyle = gr;
      sx.fillText(WORD, left, base);
      sx.globalCompositeOperation = "destination-in";
      sx.fillStyle = "#000"; sx.fillRect(0, 0, W, H * FADE_END);
      work = document.createElement("canvas"); work.width = W * dpr; work.height = H * dpr;
      wx = work.getContext("2d")!; wx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dust = Array.from({ length: Math.round(W / 40) }, () => ({
        x: W * (0.3 + Math.random() * 0.35), y: H * (0.05 + Math.random() * 0.5),
        g: stray[(Math.random() * stray.length) | 0], p: Math.random() * Math.PI * 2,
      }));
      sparks = [];
      built = true;
    }

    const ease = (v: number) => 1 - Math.pow(1 - v, 3);

    function frame(t: number) {
      raf = 0;
      if (disposed || !built || !solid || !work || !wx) return;
      const ip = introStart === null ? 0 : Math.min(1, Math.max(0, (t - introStart) / INTRO_MS));
      const wp = ease(Math.min(1, Math.max(0, (ip - 0.3) / 0.7)));
      const front = -W * 0.15 + wp * W * 1.35, soft = W * 0.12;

      ptr.sx += (ptr.x - ptr.sx) * 0.22; ptr.sy += (ptr.y - ptr.sy) * 0.22;
      ptr.h += ((ptr.on && ip >= 1 ? 1 : 0) - ptr.h) * 0.08;
      const R = Math.max(90, W * 0.14) * (0.4 + 0.6 * ptr.h);
      const hov = ptr.h > 0.01;

      x!.clearRect(0, 0, W, H);

      if (ip > 0) {
        if (hov || wp < 1) {
          wx.save(); wx.setTransform(1, 0, 0, 1, 0, 0); wx.clearRect(0, 0, work.width, work.height);
          wx.drawImage(solid, 0, 0); wx.restore();
          if (wp < 1) {
            wx.globalCompositeOperation = "destination-in";
            const wipe = wx.createLinearGradient(front - soft, 0, front, 0);
            wipe.addColorStop(0, "rgba(0,0,0,1)"); wipe.addColorStop(1, "rgba(0,0,0,0)");
            wx.fillStyle = wipe; wx.fillRect(0, 0, W, H);
          }
          if (hov) {
            wx.globalCompositeOperation = "destination-out";
            const hole = wx.createRadialGradient(ptr.sx, ptr.sy, 0, ptr.sx, ptr.sy, R);
            for (let i = 0; i <= 12; i++) {
              const s = i / 12, f = 1 - s, e = f * f * (3 - 2 * f);
              hole.addColorStop(s, `rgba(0,0,0,${(ptr.h * 0.95 * e).toFixed(3)})`);
            }
            wx.fillStyle = hole; wx.fillRect(0, 0, W, H);
          }
          wx.globalCompositeOperation = "source-over";
          x!.drawImage(work, 0, 0, W, H);
        } else {
          x!.drawImage(solid, 0, 0, W, H);
        }
      }

      x!.font = `${cell * 1.05}px ${FONT_FAMILY}`;
      const sweep = ((t / 5300) % 1) * (W * 1.6) - W * 0.3;
      for (const p of pts) {
        const age = ip - p.rv;
        if (age <= 0) continue;
        const arrive = Math.min(1, age / 0.12);
        const fresh = 1 - arrive;

        let near = 0;
        if (hov) {
          const dx = p.x - ptr.sx, dy = p.y - ptr.sy, dd = Math.hypot(dx, dy);
          const f = Math.max(0, 1 - dd / R);
          near = f * f * (3 - 2 * f) * ptr.h;
          const push = near * near * cell * 1.6, k = dd || 1;
          p.ox += ((dx / k) * push - p.ox) * 0.2; p.oy += ((dy / k) * push - p.oy) * 0.2;
        } else { p.ox *= 0.85; p.oy *= 0.85; }

        if (p.top) {
          const edge = wp < 1 ? Math.max(0, 1 - Math.abs(p.x - (front - soft * 0.3)) / soft) : 0;
          const show = Math.max(near, edge * 0.9, fresh * 0.8);
          if (show <= 0.02) continue;
          if (Math.random() < 0.12 * show + fresh * 0.5) p.g = glyphs[(Math.random() * glyphs.length) | 0];
          x!.fillStyle = `rgba(${Math.round(190 + show * 31)},${Math.round(205 + show * 25)},255,${Math.min(1, show * 1.2)})`;
          x!.fillText(p.g, p.x + p.ox, p.y + cell + p.oy);
          continue;
        }
        const lit = Math.max(0, 1 - Math.abs(p.x - sweep) / (W * 0.16)) * (ip >= 1 ? 1 : 0);
        const depth = Math.max(0, (p.y / H - SPLIT) / (1 - SPLIT));
        const r0 = Math.min(1, Math.max(0, (p.y / H - BLEND) / (FADE_END - BLEND)));
        const ramp = r0 * r0 * (3 - 2 * r0);
        const glow = Math.max(lit * 0.6, near, fresh);
        const a = Math.min(1, ((0.85 - depth * 0.6 + lit * 0.25) * ramp + near * 0.6 + fresh * 0.6) * arrive + fresh * 0.4);
        x!.fillStyle = `rgba(${Math.round(96 + glow * 125)},${Math.round(120 + glow * 110)},${Math.round(215 + glow * 40)},${a})`;
        if ((lit > 0.4 && Math.random() < 0.04) || Math.random() < 0.1 * near + fresh * 0.6) p.g = glyphs[(Math.random() * glyphs.length) | 0];
        x!.fillText(p.g, p.x + p.ox, p.y + cell + p.oy);
      }

      if (ip > 0) {
        const bx = W * (0.5 + 0.05 * Math.sin(t / 4200)), bw = W * 0.26;
        const bi = Math.min(1, ip * 1.4);
        x!.save();
        x!.globalCompositeOperation = "source-atop";
        const tint = x!.createRadialGradient(bx, -H * 0.15, 0, bx, -H * 0.15, bw * 1.6);
        tint.addColorStop(0, `rgba(150,185,255,${0.55 * bi})`);
        tint.addColorStop(0.45, `rgba(110,150,255,${0.3 * bi})`);
        tint.addColorStop(1, "rgba(110,150,255,0)");
        x!.fillStyle = tint; x!.fillRect(0, 0, W, H);
        x!.restore();
      }

      const da = Math.min(1, Math.max(0, (ip - 0.5) / 0.5));
      if (da > 0) {
        x!.font = `${Math.max(9, cell * 1.3)}px ${FONT_FAMILY}`;
        for (const s of dust) {
          const a = (0.15 + 0.3 * (0.5 + 0.5 * Math.sin(t / 900 + s.p))) * da;
          x!.fillStyle = `rgba(200,205,220,${a})`;
          x!.fillText(s.g, s.x, s.y);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy -= 0.02; s.life -= 0.018;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        x!.fillStyle = `rgba(210,215,235,${s.life * 0.7})`;
        x!.fillText(s.g, s.x, s.y);
      }

      if (!reduce && running) raf = requestAnimationFrame(frame);
    }

    const play = () => { if (running || disposed) return; running = true; if (!raf) raf = requestAnimationFrame(frame); };
    const pause = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };

    function move(e: PointerEvent) {
      const r = c!.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      const inside = px >= 0 && py >= -r.height * 0.15 && px <= r.width && py <= r.height;
      if (inside && !ptr.on) { ptr.sx = px; ptr.sy = py; }
      ptr.on = inside; ptr.x = px; ptr.y = py;
      if (inside) {
        const sp = Math.hypot(px - ptr.lx, py - ptr.ly);
        if (sp > 3 && sparks.length < 60 && Math.random() < 0.6) {
          const ang = Math.random() * Math.PI * 2, d = Math.random() * W * 0.06;
          sparks.push({ x: px + Math.cos(ang) * d, y: py + Math.sin(ang) * d,
            vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6,
            g: stray[(Math.random() * stray.length) | 0], life: 1 });
        }
      }
      ptr.lx = px; ptr.ly = py;
    }
    const leave = () => { ptr.on = false; };

    function startIntro() {
      if (introStart !== null) return;
      introStart = performance.now();
      footer?.classList.add("in");
    }

    if (footer && !reduce) footer.classList.add("intro");

    let io: IntersectionObserver | null = null;
    let stopGate: (() => void) | undefined;
    let to: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => { clearTimeout(to); to = setTimeout(() => { build(); if (reduce) requestAnimationFrame(frame); }, 150); };

    const start = () => {
      if (disposed) return;
      build();
      if (reduce) { footer?.classList.add("in"); requestAnimationFrame(frame); return; }
      addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((es) => {
          if (es.some((e) => e.isIntersecting)) { startIntro(); io?.disconnect(); }
        }, { threshold: 0.35 });
        io.observe(c);
      } else startIntro();
      const gate = (window as any).originkitMotion;
      if (gate?.watch) {
        stopGate = gate.watch(c, ({ active: a, quality }: { active: boolean; quality?: string }) => {
          active = a;
          const q = quality === "low";
          if (q !== lowQ) { lowQ = q; build(); }
          if (active) play(); else pause();
        });
      } else play();
    };
    addEventListener("resize", onResize);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);

    return () => {
      disposed = true; pause();
      io?.disconnect(); stopGate?.(); clearTimeout(to);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      footer?.classList.remove("intro", "in");
    };
  }, []);

  return <canvas ref={ref} />;
}
