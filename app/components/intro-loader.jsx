'use client';

import { useEffect, useState } from 'react';

const SESSION_KEY = 'gd-intro-v3';

export default function IntroLoader() {
  const [phase, setPhase] = useState('intro');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem(SESSION_KEY));
    } catch {
      /* ignore */
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (seen || reduced) {
      setPhase('done');
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* ignore */
    }

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 1500;
    let raf = 0;
    let exitTimer = 0;

    const tick = (now) => {
      const value = Math.min((now - start) / duration, 1);
      setProgress(Math.round(value * 100));
      if (value < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase('exit'), 220);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return;
    const timer = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, 850);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden
      className={`intro-shell fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#0b0b0a] text-[#f0eee5] ${
        phase === 'exit' ? 'intro-exit' : ''
      }`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#d6ff5c]/10 blur-[120px]" />

      <div className="relative flex items-center justify-between px-5 pt-6 font-mono text-[10px] uppercase tracking-ultra text-white/45 sm:px-8">
        <span>Gotam Dulhani — Portfolio</span>
        <span>Karachi, PK / 2026</span>
      </div>

      <div className="intro-content relative flex flex-1 flex-col items-center justify-center px-5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d6ff5c] text-sm font-black text-black">
          GD
        </span>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-ultra text-white/45">
          Software Engineer · AI · Full-Stack
        </p>
        <h1 className="mt-4 text-[clamp(2.8rem,9vw,7rem)] font-semibold leading-[0.88] tracking-tightest">
          Gotam{' '}
          <span className="ml-3 font-display font-normal italic text-[#d6ff5c]">Dulhani</span>
        </h1>

        <div className="mt-9 h-px w-full max-w-md overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#d6ff5c] transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-ultra text-white/35">
          Loading the good stuff
        </p>
      </div>

      <div className="relative flex items-end justify-between px-5 pb-6 sm:px-8">
        <p className="max-w-[180px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-white/35">
          Building intelligent software with a human touch
        </p>
        <p className="font-display text-6xl italic leading-none text-[#d6ff5c] sm:text-8xl">
          {String(progress).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}
