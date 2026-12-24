'use client';

import { useEffect, useRef, useState } from 'react';

const SESSION_KEY = 'gd-intro-v13';
const RADIUS = 78;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const STATUS = [
  'Initializing',
  'Loading portfolio',
  'Preparing experience',
  'Almost ready',
];

export default function IntroLoader() {
  const [phase, setPhase] = useState('intro');
  const progressRef = useRef(null);
  const barRef = useRef(null);
  const arcRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem(SESSION_KEY));
    } catch {
      /* ignore */
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (seen || reduced) {
      window.__gdIntroPending = false;
      setPhase('done');
      return undefined;
    }

    window.__gdIntroPending = true;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1050;
    let raf = 0;
    let exitTimer = 0;
    let lastBucket = -1;

    const paint = (progress) => {
      if (progressRef.current) {
        progressRef.current.textContent = String(Math.round(progress * 100)).padStart(2, '0');
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
      }
      const bucket = Math.min(Math.floor(progress * 4), STATUS.length - 1);
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        if (statusRef.current) statusRef.current.textContent = STATUS[bucket];
      }
    };

    paint(0);

    const tick = (now) => {
      const raw = Math.min((now - start) / duration, 1);
      paint(1 - Math.pow(1 - raw, 2));
      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // Start the exit immediately at 100% — no dead pause.
        setPhase('exit');
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      document.body.style.overflow = '';
      window.__gdIntroPending = false;
    };
  }, []);

  useEffect(() => {
    if (phase !== 'exit') return undefined;
    window.__gdIntroPending = false;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* ignore */
    }
    // Let the curtain begin lifting, then reveal the hero portrait underneath.
    const revealTimer = window.setTimeout(() => {
      window.dispatchEvent(new Event('gd:intro-reveal'));
    }, 140);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, 500);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden
      className={`intro-shell fixed inset-0 z-[100] overflow-hidden bg-[#0b0b0a] text-[#f0eee5] ${
        phase === 'exit' ? 'intro-exit' : ''
      }`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,255,92,0.08),transparent_65%)]" />

      <div className="relative flex h-full flex-col items-center justify-between px-5 py-7 sm:px-8">
        <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
          Gotam Dulhani / Portfolio
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-[220px] w-[220px] items-center justify-center">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="rgba(240,238,229,0.08)" strokeWidth="1.5" />
              <circle
                ref={arcRef}
                cx="100"
                cy="100"
                r={RADIUS}
                fill="none"
                stroke="#d6ff5c"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE}
                transform="rotate(-90 100 100)"
              />
            </svg>

            <div className="relative px-6 text-center">
              <p className="font-mono text-[8px] uppercase tracking-[0.28em] text-white/35">
                Welcome to
              </p>
              <p className="mt-3 font-display text-[3.2rem] italic leading-none tracking-[-0.04em] text-[#f0eee5]">
                Gotam<span className="text-[#d6ff5c]">.</span>
              </p>
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.24em] text-white/45">
                Portfolio
              </p>
            </div>
          </div>

          <p
            ref={statusRef}
            className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35"
          >
            Initializing
          </p>
          <p className="mt-3 text-sm tracking-[-0.01em] text-white/55">
            Software Engineer <span className="text-[#d6ff5c]">/</span> AI{' '}
            <span className="text-[#d6ff5c]">/</span> Full-Stack
          </p>
        </div>

        <div className="w-full max-w-sm text-center">
          <p ref={progressRef} className="font-display text-5xl italic leading-none text-[#d6ff5c]">
            00
          </p>
          <div className="mt-4 h-px w-full overflow-hidden bg-white/10">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-[#d6ff5c]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
            Loading
          </p>
        </div>
      </div>
    </div>
  );
}
