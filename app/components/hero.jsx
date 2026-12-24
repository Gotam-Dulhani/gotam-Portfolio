'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import CountUp from './count-up';
import LiveClock from './live-clock';
import Magnetic from './magnetic';
import { projectCount } from '../data/projects';
import { skillCount } from '../data/skills';
import { experienceCount } from '../data/experience';

const NeuralCore = dynamic(() => import('./neural-core'), { ssr: false });

const roles = [
  'Software Engineer @ Astrik',
  'AI / ML Developer',
  'Full-Stack Builder',
  'Final-Year CS @ FAST',
];

function useTypewriter(words, { typeSpeed = 62, deleteSpeed = 32, delaySpeed = 1600 } = {}) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!words?.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return undefined;
    }
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(tick, delaySpeed);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
      } else {
        charIndex -= 1;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    };

    timer = setTimeout(tick, 450);
    return () => clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, delaySpeed]);

  return text;
}

// Isolated so the typewriter re-renders only its own span, never the whole hero.
function Typewriter({ words }) {
  const text = useTypewriter(words);
  return (
    <>
      <span className="min-h-[1.2em]">{text}</span>
      <span className="caret" />
    </>
  );
}

function CircularBadge() {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-line/15 bg-surface sm:h-32 sm:w-32">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path
            id="hero-badge-circle"
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-muted font-mono text-[7px] uppercase tracking-[0.22em]">
          <textPath href="#hero-badge-circle" startOffset="0">
            Build · ship · learn · repeat ·
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" aria-hidden>
        <path
          d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2L4.2 19.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

const stats = [
  { end: projectCount, suffix: '+', label: 'Projects built' },
  { end: skillCount, suffix: '+', label: 'Technologies' },
  { end: experienceCount, suffix: '', label: 'Roles & internships' },
];

export default function Hero() {
  const [portraitRevealed, setPortraitRevealed] = useState(false);
  const tiltFrame = useRef(0);
  const tiltScene = useRef(null);

  useEffect(
    () => () => {
      if (tiltFrame.current) cancelAnimationFrame(tiltFrame.current);
    },
    []
  );

  useEffect(() => {
    let frame = 0;
    const reveal = () => setPortraitRevealed(true);

    if (window.__gdIntroPending) {
      window.addEventListener('gd:intro-reveal', reveal);
      return () => window.removeEventListener('gd:intro-reveal', reveal);
    }

    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(reveal);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('gd:intro-reveal', reveal);
    };
  }, []);

  const handlePortraitMove = (event) => {
    if (event.pointerType === 'touch' || tiltFrame.current) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    tiltFrame.current = requestAnimationFrame(() => {
      tiltFrame.current = 0;
      el.style.setProperty('--ry', `${(nx * 6).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-ny * 5).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
  };

  const handlePortraitLeave = () => {
    const el = tiltScene.current;
    if (!el) return;
    if (tiltFrame.current) {
      cancelAnimationFrame(tiltFrame.current);
      tiltFrame.current = 0;
    }
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '20%');
  };

  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-28 sm:pt-32 md:min-h-svh">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid grid-fade absolute inset-0 opacity-80" />
        <div className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.13),transparent_65%)]" />
        <div className="absolute -bottom-28 -left-28 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.11),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr] md:gap-6 lg:gap-8">
          <div>
            <div
              className="animate-fade-in-up inline-flex items-center gap-2.5 rounded-full border border-line/15 bg-surface py-1.5 pl-2.5 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              style={{ animationDelay: '0.05s' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-acid" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
              </span>
              Open to collaborations · 2026
            </div>

            <h1
              className="animate-fade-in-up mt-7 text-[clamp(3.5rem,8vw,6.9rem)] font-semibold leading-[0.86] tracking-tightest"
              style={{ animationDelay: '0.12s' }}
            >
              <span className="block">Gotam</span>
              <span className="mt-1 block font-display text-[1.04em] font-normal italic leading-[0.8] text-accent">
                Dulhani
              </span>
            </h1>

            <div
              className="animate-fade-in-up mt-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]"
              style={{ animationDelay: '0.2s' }}
            >
              <span className="h-px w-7 bg-accent/70" />
              <Typewriter words={roles} />
            </div>

            <p
              className="animate-fade-in-up mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
              style={{ animationDelay: '0.28s' }}
            >
              Software Engineer at{' '}
              <span className="font-medium text-ink">Astrik</span> and a final-year Computer
              Science student at{' '}
              <span className="font-medium text-ink">FAST-NUCES</span>. I build AI-powered
              products and full-stack platforms — from RAG pipelines to interfaces that feel
              effortless.
            </p>

            <div
              className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '0.36s' }}
            >
              <Magnetic strength={10}>
                <Link
                  href="/projects"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-acid px-6 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(0,0,0,0.04)] transition-all duration-300 hover:bg-acid/90"
                >
                  View selected work
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Magnetic>
              <Magnetic strength={10}>
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line/20 px-6 text-sm font-medium text-ink transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                >
                  Download CV <Download size={15} />
                </Link>
              </Magnetic>
            </div>

            <div
              className="animate-fade-in-up mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ animationDelay: '0.44s' }}
            >
              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com/Gotam-Dulhani"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink"
                >
                  <Github size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/gotam-dulhani-47b35b289"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href="mailto:gotamdulhani272@gmail.com"
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink"
                >
                  <Mail size={15} />
                </a>
              </div>

              <div className="h-5 w-px bg-line/15" />

              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin size={13} className="text-accent" /> Karachi, Pakistan
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" /> Local{' '}
                <LiveClock className="text-ink" />
              </span>
            </div>
          </div>

          <div
            ref={tiltScene}
            className="hero-portrait-scene relative order-first mx-auto w-full max-w-[440px] md:order-none md:ml-auto"
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
          >
            <div className="pointer-events-none absolute -inset-x-14 -inset-y-16 -z-10 opacity-70 sm:opacity-100">
              <NeuralCore />
            </div>

            <div className="hero-portrait-tilt">
              <div
                className={`hero-portrait-stage relative mx-auto w-[64%] max-w-[290px] sm:w-[76%] sm:max-w-[330px] lg:w-[82%] lg:max-w-[360px] ${
                  portraitRevealed ? 'is-revealed' : ''
                }`}
              >
                <span className="hero-tag-pop absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-6 whitespace-nowrap rounded-full bg-acid px-3.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-black shadow-lg">
                  AI × Full-Stack
                </span>

                <span
                  className="hero-chip absolute -left-6 top-[20%] z-20 hidden sm:block"
                  style={{ '--d': '2.55s', '--chip-x': '-24px' }}
                >
                  <span className="animate-float inline-flex rounded-full border border-line/15 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink shadow-sm">
                    Python
                  </span>
                </span>
                <span
                  className="hero-chip absolute -right-6 top-[20%] z-20 hidden sm:block"
                  style={{ '--d': '2.7s', '--chip-x': '24px' }}
                >
                  <span className="animate-float-delayed inline-flex rounded-full border border-line/15 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink shadow-sm">
                    React.js
                  </span>
                </span>
                <span
                  className="hero-chip absolute -right-10 bottom-[24%] z-20 hidden sm:block"
                  style={{ '--d': '2.85s', '--chip-x': '24px' }}
                >
                  <span className="animate-float inline-flex rounded-full border border-line/15 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink shadow-sm">
                    .NET
                  </span>
                </span>
                <span
                  className="hero-chip absolute -left-10 bottom-[24%] z-20 hidden sm:block"
                  style={{ '--d': '3s', '--chip-x': '-24px' }}
                >
                  <span className="animate-float-delayed inline-flex rounded-full border border-line/15 bg-surface px-3 py-1.5 font-mono text-[10px] text-ink shadow-sm">
                    LangGraph
                  </span>
                </span>

                <div className="hero-portrait-rig relative">
                  <div className="hero-portrait-card">
                    <div className="hero-card-face relative">
                      <div className="relative overflow-hidden rounded-[999px_999px_30px_30px] border border-line/15 bg-surface p-2 shadow-2xl shadow-black/10">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[999px_999px_24px_24px] bg-elevated">
                          <div className="hero-portrait-photo absolute inset-0">
                            <Image
                              src="/Gotam.jpeg"
                              alt="Gotam Dulhani"
                              fill
                              priority
                              sizes="(max-width: 1024px) 80vw, 360px"
                              className="object-cover object-[center_20%] transition-transform duration-700 hover:scale-[1.02]"
                            />
                          </div>
                          <div className="hero-portrait-sheen pointer-events-none absolute inset-0 z-10" />
                          <div className="hero-portrait-glare pointer-events-none absolute inset-0 z-10" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                        </div>
                      </div>
                    </div>

                    <div className="hero-card-face hero-card-back">
                      <div className="relative h-full overflow-hidden rounded-[999px_999px_30px_30px] border border-acid/25 bg-surface p-2 shadow-2xl shadow-black/10">
                        <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[999px_999px_24px_24px] bg-[#0b0c08]">
                          <div className="bg-grid absolute inset-0 opacity-70" />
                          <div className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.22),transparent_65%)]" />
                          <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.16),transparent_65%)]" />
                          <span className="relative font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">
                            Gotam Dulhani
                          </span>
                          <span className="relative mt-4 font-display text-[4.5rem] italic leading-none text-acid">
                            GD
                          </span>
                          <span className="relative mt-5 font-mono text-[8px] uppercase tracking-[0.24em] text-white/35">
                            Portfolio · 2026
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero-badge-pop absolute -bottom-9 -right-2 z-20 sm:-right-6">
                  <CircularBadge />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="animate-fade-in-up mt-16 grid grid-cols-3 divide-x divide-line/10 border-y border-line/10"
          style={{ animationDelay: '0.55s' }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-3 py-5 sm:px-6 sm:py-6">
              <p className="text-2xl font-semibold tracking-tight sm:text-4xl">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted sm:text-[10px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            Portfolio / 2026
          </p>
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:inline-flex">
            Scroll to explore
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-line/20 p-1">
              <span className="scroll-dot h-1 w-1 rounded-full bg-accent" />
            </span>
            <ArrowDown size={11} />
          </span>
        </div>
      </div>
    </section>
  );
}
