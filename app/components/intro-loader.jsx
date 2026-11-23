'use client';

import { useEffect, useState } from 'react';
import { markIntroDone, markIntroMerged } from './intro-signal';

const HOLD_MS = 1400;
const EXIT_MS = 500;
const SESSION_KEY = 'gotam-intro-played-v2';

export default function IntroLoader() {
  const [phase, setPhase] = useState('hidden'); // hidden | show | exit | done

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let played = false;
    try {
      played = !!window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    if (reduced || played) {
      markIntroMerged();
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* ignore */
    }
    setPhase('show');
  }, []);

  useEffect(() => {
    if (phase !== 'show') return;
    const t = setTimeout(() => setPhase('exit'), HOLD_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'exit') return;
    const t = setTimeout(() => {
      markIntroMerged();
      markIntroDone();
      setPhase('done');
    }, EXIT_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    document.body.style.overflow = phase === 'show' || phase === 'exit' ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  if (phase === 'hidden' || phase === 'done') return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-500 dark:bg-neutral-950 ${
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="intro-rise flex flex-col items-center px-6 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-600 font-geist text-lg font-bold text-white shadow-lg shadow-cyan-500/30 dark:bg-cyan-500">
          GD
        </div>
        <p className="font-geist text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-neutral-100">
          Gotam Dulhani
        </p>
        <p className="mt-2 font-geistmono text-sm text-slate-500 dark:text-neutral-400">
          Software Engineer · AI · Full-Stack
        </p>
        <div className="intro-bar mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-600 to-blue-500" />
      </div>
    </div>
  );
}