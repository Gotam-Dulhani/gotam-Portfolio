'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';

const roles = ['Software Engineer @ Astrik', 'AI/ML Developer', 'Full-Stack Builder', 'Problem Solver'];

function useTypewriter(words, { typeSpeed = 60, deleteSpeed = 35, delaySpeed = 1500 } = {}) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (!words?.length) return;
    let wi = 0, ci = 0, del = false, t;
    const tick = () => {
      const cur = words[wi];
      if (!del) {
        ci++; setText(cur.slice(0, ci));
        if (ci === cur.length) { del = true; t = setTimeout(tick, delaySpeed); return; }
        t = setTimeout(tick, typeSpeed);
      } else {
        ci--; setText(cur.slice(0, ci));
        if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
        t = setTimeout(tick, deleteSpeed);
      }
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [words, typeSpeed, deleteSpeed, delaySpeed]);
  return text;
}

function CountUp({ end, suffix = '', duration = 1600 }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = (node) => {
    if (!node || started) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); obs.disconnect(); }
    }, { threshold: 0.4 });
    obs.observe(node);
  };

  useEffect(() => {
    if (!started) return;
    let start;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * end));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, end, duration]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const stats = [
  { end: 25, suffix: '+', label: 'Projects' },
  { end: 1, suffix: '+', label: 'Years Exp' },
  { end: 60, suffix: '+', label: 'Skills' },
];

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.12),_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.15),_transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(99,102,241,0.12),_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_bottom_right,_rgba(99,102,241,0.12),_transparent_45%)]" />
        <div className="orb-float absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />
        <div className="orb-float-alt absolute top-40 right-0 h-96 w-96 rounded-full bg-blue-400/15 blur-3xl dark:bg-blue-500/10" />
        <div className="bg-grid absolute inset-0 opacity-60" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-cyan-200/80 bg-white/70 px-4 py-1.5 font-geistmono text-xs text-cyan-700 shadow-sm backdrop-blur dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300" style={{ animationDelay: '0.1s' }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
            </span>
            Available for opportunities
          </div>

          <p className="animate-fade-in-up mt-6 font-geist text-base font-medium text-slate-600 dark:text-neutral-400 sm:text-lg" style={{ animationDelay: '0.2s' }}>
            <Sparkles className="mr-1 inline-block h-4 w-4 text-cyan-500" /> Hey there, I&apos;m
          </p>

          <h1 className="animate-fade-in-up mt-2 font-geist text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl md:text-7xl dark:text-white" style={{ animationDelay: '0.3s' }}>
            Gotam{' '}
            <span className="animate-gradient-text bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Dulhani
            </span>
          </h1>

          <p className="animate-fade-in-up mt-5 min-h-[2.2rem] font-geist text-xl font-semibold text-slate-700 sm:text-2xl dark:text-neutral-200" style={{ animationDelay: '0.4s' }}>
            {typed}<span className="caret" />
          </p>

          <p className="animate-fade-in-up mt-5 max-w-2xl font-geist text-base leading-relaxed text-slate-600 sm:text-lg dark:text-neutral-400" style={{ animationDelay: '0.5s' }}>
            Final-year Computer Science student at <span className="font-medium text-slate-800 dark:text-neutral-200">FAST-NUCES</span> and Software Engineer at <span className="font-medium text-slate-800 dark:text-neutral-200">Astrik</span>. I build intelligent, scalable web products and AI-powered applications that turn ideas into real impact.
          </p>

          <div className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: '0.6s' }}>
            <Link href="/projects" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-7 py-3.5 font-geist text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 dark:from-cyan-500 dark:to-blue-500">
              Explore Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/resume.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-7 py-3.5 font-geist text-sm font-semibold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300">
              <Download size={16} /> Download CV
            </Link>
          </div>

          <div className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: '0.7s' }}>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-neutral-400">
              <MapPin size={15} className="text-cyan-500" /> Karachi, Pakistan
            </div>
            <div className="flex items-center gap-2">
              <a href="https://github.com/Gotam-Dulhani" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-400 dark:hover:border-cyan-500 dark:hover:text-cyan-400">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/gotam-dulhani-47b35b289" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-400 dark:hover:border-cyan-500 dark:hover:text-cyan-400">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="animate-fade-in-up mt-10 grid grid-cols-3 gap-3 max-w-md" style={{ animationDelay: '0.8s' }}>
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-center backdrop-blur transition-transform duration-300 hover:-translate-y-1 dark:border-neutral-800 dark:bg-neutral-900/50">
                <div className="font-geist text-2xl font-bold text-slate-900 dark:text-white"><CountUp end={s.end} suffix={s.suffix} /></div>
                <div className="font-geistmono text-[11px] uppercase tracking-wider text-slate-500 dark:text-neutral-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-in-up relative mx-auto w-full max-w-[420px] lg:ml-auto" style={{ animationDelay: '0.35s' }}>
          <div className="pulse-glow absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-cyan-400/30 via-blue-400/20 to-blue-400/30 blur-3xl dark:from-cyan-500/20 dark:via-blue-500/10 dark:to-blue-500/20" />
          <div className="float-y glow-card relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-3 shadow-2xl shadow-cyan-500/5 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image src="/gotam.jpg" alt="Gotam Dulhani" fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}