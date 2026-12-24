'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function readAccent() {
  if (typeof window === 'undefined') return new THREE.Color('#d6ff5c');
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length === 3 && parts.every((value) => Number.isFinite(value))) {
    return new THREE.Color(`rgb(${parts[0]}, ${parts[1]}, ${parts[2]})`);
  }
  return new THREE.Color('#d6ff5c');
}

export default function NeuralCore({ className = '' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 6.7);

    renderer.setClearAlpha(0);
    // Capping DPR keeps the pixel count reasonable on retina / 4K displays.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    mount.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, {
      width: '100%',
      height: '100%',
      display: 'block',
    });

    const group = new THREE.Group();
    scene.add(group);

    const COUNT = 900;
    const RADIUS = 2.15;
    const positions = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(1 - y * y, 0));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const jitter = RADIUS * (0.94 + Math.random() * 0.1);
      positions[i * 3] = Math.cos(theta) * radius * jitter;
      positions[i * 3 + 1] = y * jitter;
      positions[i * 3 + 2] = Math.sin(theta) * radius * jitter;
    }

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const context = spriteCanvas.getContext('2d');
    if (context) {
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.35, 'rgba(255,255,255,0.75)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
    }
    const sprite = new THREE.CanvasTexture(spriteCanvas);
    sprite.colorSpace = THREE.SRGBColorSpace;

    const initialColor = readAccent();
    let basePointSize = 0.058;
    const pointMaterial = new THREE.PointsMaterial({
      size: 0.058,
      map: sprite,
      color: initialColor,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointGeometry, pointMaterial);
    group.add(points);

    const linePositions = [];
    for (let i = 0; i < 240; i += 1) {
      const a = Math.floor(Math.random() * COUNT);
      const b = Math.floor(Math.random() * COUNT);
      if (a === b) continue;
      const ax = positions[a * 3];
      const ay = positions[a * 3 + 1];
      const az = positions[a * 3 + 2];
      const bx = positions[b * 3];
      const by = positions[b * 3 + 1];
      const bz = positions[b * 3 + 2];
      const distance = Math.hypot(ax - bx, ay - by, az - bz);
      if (distance < 1.7) {
        linePositions.push(ax, ay, az, bx, by, bz);
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: initialColor,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: initialColor,
      wireframe: true,
      transparent: true,
      opacity: 0.055,
    });
    const wireGeometry = new THREE.IcosahedronGeometry(1.45, 1);
    const wire = new THREE.Mesh(wireGeometry, wireMaterial);
    group.add(wire);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: initialColor,
      transparent: true,
      opacity: 0.3,
    });
    const ringGeometry = new THREE.TorusGeometry(2.62, 0.0045, 4, 128);
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = 1.18;
    ring.rotation.y = 0.25;
    group.add(ring);

    const syncTheme = () => {
      const dark = document.documentElement.classList.contains('dark');
      const nextColor = readAccent();

      pointMaterial.color.copy(nextColor);
      lineMaterial.color.copy(nextColor);
      wireMaterial.color.copy(nextColor);
      ringMaterial.color.copy(nextColor);

      basePointSize = dark ? 0.058 : 0.07;
      pointMaterial.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      pointMaterial.opacity = dark ? 0.9 : 0.7;
      lineMaterial.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      lineMaterial.opacity = dark ? 0.13 : 0.16;
      wireMaterial.opacity = dark ? 0.055 : 0.09;
      ringMaterial.opacity = dark ? 0.3 : 0.42;

      pointMaterial.needsUpdate = true;
      lineMaterial.needsUpdate = true;

      if (reduced) renderer.render(scene, camera);
    };

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduced) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    syncTheme();

    const themeObserver = new MutationObserver(() => {
      syncTheme();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    let visible = true;
    let pageVisible = !document.hidden;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(mount);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let raf = 0;

    const shouldRun = () => !reduced && visible && pageVisible;

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const tick = () => {
      raf = 0;
      if (!shouldRun()) return;

      elapsed += Math.min(clock.getDelta(), 0.05);
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;

      group.rotation.y = elapsed * 0.14 + currentX * 0.45;
      group.rotation.x = currentY * 0.26 + Math.sin(elapsed * 0.35) * 0.05;
      points.rotation.y = -elapsed * 0.035;
      wire.rotation.y = elapsed * 0.08;
      wire.rotation.x = Math.sin(elapsed * 0.2) * 0.18;
      ring.rotation.z = elapsed * 0.04;
      pointMaterial.size = basePointSize + Math.sin(elapsed * 1.4) * 0.008;
      renderer.render(scene, camera);

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !shouldRun()) return;
      clock.getDelta();
      raf = requestAnimationFrame(tick);
    };

    const onPageVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else stop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onPageVisibility);

    if (reduced) {
      group.rotation.y = 0.35;
      renderer.render(scene, camera);
    } else {
      start();
    }

    return () => {
      stop();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onPageVisibility);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      pointGeometry.dispose();
      lineGeometry.dispose();
      wireGeometry.dispose();
      ringGeometry.dispose();
      pointMaterial.dispose();
      lineMaterial.dispose();
      wireMaterial.dispose();
      ringMaterial.dispose();
      sprite.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`h-full w-full ${className}`} aria-hidden />;
}
