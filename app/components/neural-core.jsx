'use client';

import { useEffect, useRef } from 'react';

/*
 * Lightweight constellation sphere rendered on a 2D canvas.
 * Same visual language as the old WebGL scene (glowing points, linked nodes,
 * tilted orbit ring) without shipping Three.js or depending on WebGL.
 */

function parseAccent() {
  if (typeof window === 'undefined') return { r: 214, g: 255, b: 92 };
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length === 3 && parts.every((value) => Number.isFinite(value))) {
    return { r: parts[0], g: parts[1], b: parts[2] };
  }
  return { r: 214, g: 255, b: 92 };
}

function makeSprite({ r, g, b }) {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.22, `rgba(${r},${g},${b},1)`);
  gradient.addColorStop(0.55, `rgba(${r},${g},${b},0.38)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 32, 32);
  return canvas;
}

const COUNT = 210;
const PERSPECTIVE = 3.2;

export default function NeuralCore({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;
    mount.appendChild(canvas);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fibonacci sphere — evenly distributed nodes.
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pz = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(1 - y * y, 0));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const jitter = 0.94 + ((i * 37) % 100) / 1000;
      px[i] = Math.cos(theta) * radius * jitter;
      py[i] = y * jitter;
      pz[i] = Math.sin(theta) * radius * jitter;
    }

    // Short neighbor links for the constellation look.
    const maxEdges = 110;
    const edges = [];
    const candidates = [];
    for (let i = 0; i < COUNT; i += 1) {
      for (let j = i + 1; j < COUNT; j += 1) {
        const dx = px[i] - px[j];
        const dy = py[i] - py[j];
        const dz = pz[i] - pz[j];
        const dist = dx * dx + dy * dy + dz * dz;
        if (dist < 0.1) candidates.push([i, j, dist]);
      }
    }
    candidates.sort((a, b) => a[2] - b[2]);
    const step = Math.max(1, Math.floor(candidates.length / maxEdges));
    for (let i = 0; i < candidates.length && edges.length < maxEdges; i += step) {
      edges.push(candidates[i]);
    }

    // Three great circles give the sphere a subtle wireframe structure.
    const circles = [];
    const CIRCLE_STEPS = 48;
    for (let c = 0; c < 3; c += 1) {
      const ring = [];
      for (let s = 0; s <= CIRCLE_STEPS; s += 1) {
        const a = (s / CIRCLE_STEPS) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        if (c === 0) ring.push([ca, sa, 0]);
        else if (c === 1) ring.push([ca, 0, sa]);
        else ring.push([0, ca, sa]);
      }
      circles.push(ring);
    }

    // Outer tilted orbit ring (unit radius scaled by 1.28).
    const ringPoints = [];
    for (let s = 0; s <= 96; s += 1) {
      const a = (s / 96) * Math.PI * 2;
      const x = Math.cos(a) * 1.28;
      const z = Math.sin(a) * 1.28;
      // Fixed tilt: rotate around X (1.18) then Y (0.25).
      const y1 = -z * Math.sin(1.18) * 1;
      const z1 = z * Math.cos(1.18);
      const x2 = x * Math.cos(0.25) + z1 * Math.sin(0.25);
      const z2 = -x * Math.sin(0.25) + z1 * Math.cos(0.25);
      ringPoints.push([x2, y1, z2]);
    }

    let width = 1;
    let height = 1;
    let dpr = 1;
    let radius = 160;
    let colors = parseAccent();
    let sprite = makeSprite(colors);
    let dark = true;

    const projectedX = new Float32Array(COUNT);
    const projectedY = new Float32Array(COUNT);
    const projectedScale = new Float32Array(COUNT);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      radius = Math.min(width, height) * 0.43;
      if (!raf) draw(elapsed);
    };

    function project(x, y, z, yaw, pitch, out) {
      // Rotate Y (yaw), then X (pitch).
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const f = PERSPECTIVE / (PERSPECTIVE + z2);
      out[0] = width / 2 + x1 * f * radius;
      out[1] = height / 2 + y2 * f * radius;
      out[2] = f;
      out[3] = z2;
    }

    const scratch = [0, 0, 0, 0];
    const scratchB = [0, 0, 0, 0];

    let elapsed = 1.2;
    let raf = 0;
    let visible = true;
    let pageVisible = !document.hidden;
    let lastTime = 0;

    const syncTheme = () => {
      dark = document.documentElement.classList.contains('dark');
      colors = parseAccent();
      sprite = makeSprite(colors);
      if (!raf) draw(elapsed);
    };

    function draw(time) {
      const { r, g, b } = colors;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const yaw = 0.35 + time * 0.16 + currentX * 0.55;
      const pitch = 0.16 + Math.sin(time * 0.3) * 0.06 + currentY * 0.32;
      const pulse = 0.94 + Math.sin(time * 1.4) * 0.06;

      // Project all nodes.
      for (let i = 0; i < COUNT; i += 1) {
        project(px[i], py[i], pz[i], yaw, pitch, scratch);
        projectedX[i] = scratch[0];
        projectedY[i] = scratch[1];
        projectedScale[i] = scratch[2];
      }

      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';

      // Orbit ring.
      ctx.beginPath();
      for (let i = 0; i < ringPoints.length; i += 1) {
        const p = ringPoints[i];
        project(p[0], p[1], p[2], yaw, pitch, scratch);
        if (i === 0) ctx.moveTo(scratch[0], scratch[1]);
        else ctx.lineTo(scratch[0], scratch[1]);
      }
      ctx.strokeStyle = `rgba(${r},${g},${b},${dark ? 0.3 : 0.42})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Great circles (faint wireframe).
      ctx.strokeStyle = `rgba(${r},${g},${b},${dark ? 0.055 : 0.09})`;
      ctx.beginPath();
      for (let c = 0; c < circles.length; c += 1) {
        const ring = circles[c];
        for (let i = 0; i < ring.length; i += 1) {
          const p = ring[i];
          project(p[0], p[1], p[2], yaw, pitch, scratch);
          if (i === 0) ctx.moveTo(scratch[0], scratch[1]);
          else ctx.lineTo(scratch[0], scratch[1]);
        }
      }
      ctx.stroke();

      // Constellation links.
      ctx.beginPath();
      for (let e = 0; e < edges.length; e += 1) {
        const [a, bidx] = edges[e];
        ctx.moveTo(projectedX[a], projectedY[a]);
        ctx.lineTo(projectedX[bidx], projectedY[bidx]);
      }
      ctx.strokeStyle = `rgba(${r},${g},${b},${dark ? 0.12 : 0.16})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Glowing nodes, back to front.
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
      const baseSize = dark ? 5.6 : 6.4;
      for (let i = 0; i < COUNT; i += 1) {
        const f = projectedScale[i];
        const size = baseSize * f * pulse;
        ctx.globalAlpha = dark ? Math.min(0.55 + f * 0.38, 1) : Math.min(0.5 + f * 0.35, 0.9);
        ctx.drawImage(sprite, projectedX[i] - size / 2, projectedY[i] - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    const tick = (now) => {
      raf = 0;
      if (!visible || !pageVisible) return;
      const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      elapsed += delta;
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      draw(elapsed);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || reduced || !visible || !pageVisible) return;
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const onPageVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else stop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    syncTheme();

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(mount);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onPageVisibility);

    if (reduced) {
      draw(elapsed);
    } else {
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onPageVisibility);
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} className={`h-full w-full ${className}`} aria-hidden />;
}
