'use client';

import { useEffect, useState } from 'react';

const SESSION_KEY = 'gd-intro-v10';

const STATUS = [
  'Initializing',
  'Loading portfolio',
  'Preparing experience',
  'Almost ready',
];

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
      window.__gdIntroPending = false;
      setPhase('done');
      return;
    }

    window.__gdIntroPending = true;

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* ignore */
    }

    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 2900;
    let raf = 0;
    let exitTimer = 0;

    const tick = (now) => {
      const value = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - value, 2.2);
      setProgress(Math.round(eased * 100));
      if (value < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase('exit'), 420);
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
    if (phase !== 'exit') return;
    const timer = window.setTimeout(() => {
      window.__gdIntroPending = false;
      window.dispatchEvent(new Event('gd:intro-reveal'));
      setPhase('done');
      document.body.style.overflow = '';
    }, 850);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  const status = STATUS[Math.min(Math.floor(progress / 28), STATUS.length - 1)];
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      aria-hidden
      className={`intro-shell fixed inset-0 z-[100] overflow-hidden bg-[#0b0b0a] text-[#f0eee5] ${
        phase === 'exit' ? 'intro-exit' : ''
      }`}
    >
      <style>{`
        @keyframes loaderSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes loaderSoftIn {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes loaderGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.08); }
        }
        .loader-spin {
          transform-origin: 100px 100px;
          animation: loaderSpin 8s linear infinite;
        }
        .loader-soft-in {
          animation: loaderSoftIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .loader-glow {
          animation: loaderGlow 2.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .loader-spin, .loader-soft-in, .loader-glow { animation: none !important; }
        }
      `}</style>

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.1]" />
      <div className="loader-glow pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6ff5c]/[0.08] blur-[120px]" />

      <div className="relative flex h-full flex-col items-center justify-between px-5 py-7 sm:px-8">
        <div className="loader-soft-in font-mono text-[9px] uppercase tracking-[0.24em] text-white/35" style={{ animationDelay: '0.1s' }}>
          Gotam Dulhani / Portfolio
        </div>

        <div className="loader-soft-in flex flex-col items-center text-center" style={{ animationDelay: '0.2s' }}>
          <div className="relative flex h-[220px] w-[220px] items-center justify-center">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(240,238,229,0.08)" strokeWidth="1.5" />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#d6ff5c"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 100 100)"
                style={{ transition: 'stroke-dashoffset 0.18s linear' }}
              />
              <g className="loader-spin">
                <circle cx="100" cy="22" r="3.5" fill="#d6ff5c" />
                <circle cx="178" cy="100" r="2" fill="rgba(240,238,229,0.35)" />
                <circle cx="100" cy="178" r="2" fill="rgba(240,238,229,0.18)" />
                <circle cx="22" cy="100" r="2" fill="rgba(240,238,229,0.18)" />
              </g>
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

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
            {status}
          </p>
          <p className="mt-3 text-sm tracking-[-0.01em] text-white/55">
            Software Engineer <span className="text-[#d6ff5c]">/</span> AI <span className="text-[#d6ff5c]">/</span> Full-Stack
          </p>
        </div>

        <div className="loader-soft-in w-full max-w-sm text-center" style={{ animationDelay: '0.35s' }}>
          <p className="font-display text-5xl italic leading-none text-[#d6ff5c]">
            {String(progress).padStart(2, '0')}
          </p>
          <div className="mt-4 h-px w-full overflow-hidden bg-white/10">
            <div className="h-full bg-[#d6ff5c] transition-[width] duration-150 ease-linear" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
            {progress === 100 ? 'Welcome' : 'Please wait'}
          </p>
        </div>
      </div>
    </div>
  );
}
