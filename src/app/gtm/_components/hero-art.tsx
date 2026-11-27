"use client";

import { useEffect, useRef } from "react";

/**
 * Eight generative hero backgrounds built from white squares, dithering and
 * simple geometry. Canvas 2D, no dependencies. Each runs only while on
 * screen, reacts to the pointer over its parent, and renders a single still
 * frame for visitors who prefer reduced motion.
 */

type Mouse = { x: number; y: number; active: boolean; down: number };
type Drawer = (c: CanvasRenderingContext2D, w: number, h: number, t: number, m: Mouse, s: Record<string, unknown>) => void;


/* ---------- helpers ---------- */

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
/** 0 at the left (behind the copy), 1 across the right. */
const fade = (x: number, w: number) => Math.min(1, Math.max(0, (x / w - 0.3) / 0.35));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/* ---------- variants ---------- */

const signalGrid: Drawer = (c, w, h, t, m, s) => {
  // Deliberately sparse: a faint dot grid, a few cells that ease on and off
  // like incoming signals, and a gentle warmth under the cursor.
  const S = 24;
  const cols = Math.ceil(w / S), rows = Math.ceil(h / S);
  let e = s.e as Float32Array | undefined; // current brightness
  let g = s.g as Float32Array | undefined; // target brightness
  if (!e || e.length !== cols * rows) {
    e = s.e = new Float32Array(cols * rows);
    g = s.g = new Float32Array(cols * rows);
  }
  if (Math.random() < 0.7) {
    const i = Math.floor(Math.random() * cols), j = Math.floor(Math.random() * rows);
    const x = i * S;
    if (Math.random() < Math.min(1, Math.max(0, (x / w - 0.42) / 0.25))) g![j * cols + i] = 0.5 + Math.random() * 0.45;
  }
  const mx = ((s.mx as number) ?? m.x) + (m.x - ((s.mx as number) ?? m.x)) * 0.08;
  const my = ((s.my as number) ?? m.y) + (m.y - ((s.my as number) ?? m.y)) * 0.08;
  s.mx = mx;
  s.my = my;
  const warm = ((s.warm as number) ?? 0) + ((m.active ? 1 : 0) - ((s.warm as number) ?? 0)) * 0.05;
  s.warm = warm;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const n = j * cols + i;
      const x = i * S + S / 2, y = j * S + S / 2;
      const f = Math.min(1, Math.max(0, (x / w - 0.38) / 0.28));
      const fm = Math.min(1, Math.max(0, (x / w - 0.3) / 0.15));
      if (fm === 0) continue;
      g![n] *= 0.992;
      e[n] += (g![n] - e[n]) * 0.04;
      let a = e[n] * f;
      if (warm > 0.01) {
        const d = Math.hypot(x - mx, y - my);
        if (d < 150) a = Math.max(a, (1 - d / 150) ** 1.5 * 0.55 * warm * fm);
      }
      if (a > 0.02) {
        c.fillStyle = `rgba(255,255,255,${a})`;
        c.fillRect(x - 3, y - 3, 6, 6);
      } else {
        c.fillStyle = `rgba(255,255,255,${0.1 * f})`;
        c.fillRect(x - 1, y - 1, 2, 2);
      }
    }
  void t;
};

const ditherCloud: Drawer = (c, w, h, t, m, s) => {
  const P = 4;
  const cw = Math.ceil(w / P), ch = Math.ceil(h / P);
  let off = s.off as HTMLCanvasElement | undefined;
  if (!off || off.width !== cw || off.height !== ch) {
    off = s.off = document.createElement("canvas");
    off.width = cw;
    off.height = ch;
  }
  const oc = off.getContext("2d")!;
  const img = oc.createImageData(cw, ch);
  const target = m.active ? { x: m.x / P, y: m.y / P } : { x: cw * (0.8 + Math.sin(t * 0.15) * 0.06), y: ch * (0.5 + Math.cos(t * 0.11) * 0.15) };
  const cx = ((s.cx as number) ?? target.x) + (target.x - ((s.cx as number) ?? target.x)) * 0.04;
  const cy = ((s.cy as number) ?? target.y) + (target.y - ((s.cy as number) ?? target.y)) * 0.04;
  s.cx = cx;
  s.cy = cy;
  const R = Math.min(cw, ch) * 0.48;
  for (let y = 0; y < ch; y++)
    for (let x = 0; x < cw; x++) {
      const d = Math.hypot(x - cx, y - cy) / R;
      let v = (1 - d) * 0.78 + (noise(x * 0.035 + t * 0.12, y * 0.035 - t * 0.08) - 0.5) * 0.6;
      v *= Math.min(1, Math.max(0, (x * P / w - 0.45) / 0.3));
      if (v > BAYER[(y & 3) * 4 + (x & 3)]) {
        const o = (y * cw + x) * 4;
        img.data[o] = img.data[o + 1] = img.data[o + 2] = 255;
        img.data[o + 3] = 150;
      }
    }
  oc.putImageData(img, 0, 0);
  c.imageSmoothingEnabled = false;
  c.drawImage(off, 0, 0, cw * P, ch * P);
};

const scanline: Drawer = (c, w, h, t, m, s) => {
  const S = 14;
  const cols = Math.ceil(w / S), rows = Math.ceil(h / S);
  let hit = s.hit as Float32Array | undefined;
  if (!hit || hit.length !== cols * rows) hit = s.hit = new Float32Array(cols * rows);
  const scan = ((t * 0.16) % 1.2) * h - h * 0.1;
  const band = 120;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const n = j * cols + i, x = i * S, y = j * S;
      const f = fade(x, w);
      if (f === 0) continue;
      const near = Math.max(0, 1 - Math.abs(y - scan) / band);
      if (near > 0.9 && hash(i, j + Math.floor(t * 0.16)) > 0.86) hit[n] = 1;
      if (m.active && Math.abs(x - m.x) < S * 1.5) hit[n] = Math.max(hit[n], 0.25 * (1 - Math.abs(y - m.y) / h));
      hit[n] *= 0.997;
      const a = (0.12 + near * 0.55 + hit[n] * 0.85) * f;
      c.fillStyle = `rgba(255,255,255,${a})`;
      const sz = near > 0.5 || hit[n] > 0.3 ? S - 5 : 2;
      c.fillRect(x + (S - sz) / 2, y + (S - sz) / 2, sz, sz);
    }
};

type P = { sx: number; sy: number; ty: number; o: number; keep: boolean; z: number };
const qualification: Drawer = (c, w, h, t, m, s) => {
  let ps = s.ps as P[] | undefined;
  if (!ps) {
    ps = s.ps = Array.from({ length: 180 }, (_, i) => ({
      sx: w * (0.4 + Math.random() * 0.6),
      sy: Math.random() * h,
      ty: h * 0.2 + (i % 24) * (h * 0.6 / 24),
      o: Math.random(),
      keep: Math.random() < 0.28,
      z: 3 + Math.floor(Math.random() * 4),
    }));
  }
  const lx = w * 0.82;
  c.fillStyle = "rgba(255,255,255,0.12)";
  c.fillRect(lx, h * 0.18, 1, h * 0.64);
  for (const p of ps) {
    const k = (t * 0.07 + p.o) % 1;
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    let x = p.sx + (lx - p.sx) * e;
    let y = p.sy + (p.ty - p.sy) * e;
    let a = Math.min(1, k * 6) * (p.keep ? 1 - Math.max(0, k - 0.85) / 0.15 : Math.max(0, 1 - k / 0.45));
    if (m.active) {
      const d = Math.hypot(x - m.x, y - m.y);
      if (d < 120) {
        const push = (1 - d / 120) * 24;
        x += ((x - m.x) / (d || 1)) * push;
        y += ((y - m.y) / (d || 1)) * push;
      }
    }
    a *= fade(x, w) * (p.keep ? 0.95 : 0.45);
    if (a < 0.01) continue;
    c.fillStyle = `rgba(255,255,255,${a})`;
    c.fillRect(x, y, p.z, p.z);
  }
};

const halftone: Drawer = (c, w, h, t, m, s) => {
  const S = 20;
  const auto = { x: w * (0.75 + Math.sin(t * 0.2) * 0.08), y: h * (0.5 + Math.cos(t * 0.17) * 0.18) };
  const tx = m.active ? m.x : auto.x, ty = m.active ? m.y : auto.y;
  const cx = ((s.cx as number) ?? tx) + (tx - ((s.cx as number) ?? tx)) * 0.06;
  const cy = ((s.cy as number) ?? ty) + (ty - ((s.cy as number) ?? ty)) * 0.06;
  s.cx = cx;
  s.cy = cy;
  c.fillStyle = "#fff";
  for (let y = S / 2; y < h; y += S)
    for (let x = S / 2; x < w; x += S) {
      const f = fade(x, w);
      if (f === 0) continue;
      const d = Math.hypot(x - cx, y - cy);
      const wave = 0.5 + 0.5 * Math.sin(d / 34 - t * 1.6);
      const fall = Math.max(0, 1 - d / (Math.max(w, h) * 0.42));
      const z = (S - 4) * wave * fall * f;
      if (z < 1) continue;
      c.globalAlpha = 0.25 + 0.6 * fall;
      c.fillRect(x - z / 2, y - z / 2, z, z);
    }
  c.globalAlpha = 1;
};

const trace: Drawer = (c, w, h, t, m, s) => {
  const S = 32;
  const cols = Math.ceil(w / S), rows = Math.ceil(h / S);
  let e = s.e as Float32Array | undefined;
  if (!e || e.length !== cols * rows) e = s.e = new Float32Array(cols * rows);
  const px = m.active ? m.x : w * (0.72 + 0.2 * Math.sin(t * 0.5));
  const py = m.active ? m.y : h * (0.5 + 0.32 * Math.sin(t * 0.37 + 1));
  const lx = (s.lx as number) ?? px, ly = (s.ly as number) ?? py;
  const steps = Math.max(1, Math.ceil(Math.hypot(px - lx, py - ly) / (S / 2)));
  for (let k = 0; k <= steps; k++) {
    const qi = Math.floor((lx + ((px - lx) * k) / steps) / S), qj = Math.floor((ly + ((py - ly) * k) / steps) / S);
    if (qi >= 0 && qi < cols && qj >= 0 && qj < rows) e[qj * cols + qi] = 1;
  }
  s.lx = px;
  s.ly = py;
  c.lineWidth = 1;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const n = j * cols + i, x = i * S, y = j * S;
      const f = fade(x, w);
      if (f === 0) continue;
      e[n] *= 0.99;
      c.strokeStyle = `rgba(255,255,255,${0.07 * f})`;
      c.strokeRect(x + 0.5, y + 0.5, S - 1, S - 1);
      if (e[n] > 0.02) {
        c.fillStyle = `rgba(255,255,255,${e[n] * 0.9 * f})`;
        const z = (S - 6) * Math.min(1, e[n] * 1.4);
        c.fillRect(x + (S - z) / 2, y + (S - z) / 2, z, z);
      }
    }
};

const bars: Drawer = (c, w, h, t, m) => {
  const S = 10;
  const cols = Math.ceil(w / (S + 2));
  for (let i = 0; i < cols; i++) {
    const x = i * (S + 2);
    const f = Math.min(1, Math.max(0, (x / w - 0.48) / 0.2));
    if (f === 0) continue;
    let v = noise(i * 0.09, t * 0.35) * 0.75 + noise(i * 0.31, t * 0.8) * 0.25;
    if (m.active) v += Math.max(0, 1 - Math.abs(x - m.x) / 160) * 0.35;
    const n = Math.floor((v * h * 0.5) / (S + 2));
    for (let k = 0; k < n; k++) {
      const y = h - (k + 1) * (S + 2) - h * 0.08;
      const a = (k === n - 1 ? 0.95 : 0.08 + (k / n) * 0.35) * f;
      c.fillStyle = `rgba(255,255,255,${a})`;
      c.fillRect(x, y, S, S);
    }
  }
};

type Pulse = { x: number; y: number; t0: number };
const pulse: Drawer = (c, w, h, t, m, s) => {
  const S = 18;
  let ps = s.ps as Pulse[] | undefined;
  if (!ps) ps = s.ps = [];
  if (t - ((s.last as number) ?? -9) > 2.4) {
    ps.push({ x: w * (0.55 + Math.random() * 0.4), y: h * (0.2 + Math.random() * 0.6), t0: t });
    s.last = t;
  }
  if (m.active && t - ((s.lastM as number) ?? -9) > 0.6) {
    ps.push({ x: m.x, y: m.y, t0: t });
    s.lastM = t;
  }
  s.ps = ps = ps.filter((p) => t - p.t0 < 3.2).slice(-6);
  for (let y = S / 2; y < h; y += S)
    for (let x = S / 2; x < w; x += S) {
      const f = fade(x, w);
      if (f === 0) continue;
      let I = 0;
      for (const p of ps) {
        const age = t - p.t0;
        const r = age * 170;
        const d = Math.max(Math.abs(x - p.x), Math.abs(y - p.y));
        I += Math.exp(-(((d - r) / 16) ** 2)) * (1 - age / 3.2);
      }
      I = Math.min(1, I);
      const z = 2 + (S - 6) * I;
      c.fillStyle = `rgba(255,255,255,${(0.12 + I * 0.8) * f})`;
      c.fillRect(x - z / 2, y - z / 2, z, z);
    }
};

const DRAWERS: Drawer[] = [signalGrid, ditherCloud, scanline, qualification, halftone, trace, bars, pulse];

export function HeroArt({ variant, className }: { variant: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const draw = DRAWERS[variant % DRAWERS.length];
    const state: Record<string, unknown> = {};
    const mouse: Mouse = { x: 0, y: 0, active: false, down: 0 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = false;
    const t0 = performance.now();

    const frame = (now: number) => {
      raf = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = canvas.width / Math.max(1, w);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, w, h, (now - t0) / 1000, mouse, state);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (reduce) {
        // A settled still frame: advance the simulation a little, then stop.
        for (let i = 0; i < 90; i++) draw(ctx, w, h, 4 + i / 30, mouse, state);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw(ctx, w, h, 7, mouse, state);
      } else kick();
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = e.pointerType === "mouse";
    };
    const leave = () => (mouse.active = false);

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce) kick();
    });
    io.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden className={className ?? "pointer-events-none absolute inset-0 h-full w-full"} />;
}
