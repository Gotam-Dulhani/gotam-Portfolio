'use client';

import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import SectionHeading from './section-heading';
import Reveal from './reveal';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-y border-slate-200/70 bg-slate-50/60 py-24 dark:border-neutral-800/80 dark:bg-neutral-900/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={4} label="Education" title="Academic background" subtitle="The foundation behind my engineering mindset and problem-solving skills." />

        <Reveal>
          <article className="glow-card max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/60 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <span className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-600 dark:text-cyan-400">
                  <GraduationCap size={24} />
                </span>
                <div>
                  <h3 className="font-geist text-xl font-semibold text-slate-900 dark:text-white">FAST-NUCES, Karachi</h3>
                  <p className="font-geist text-base text-slate-600 dark:text-neutral-400">Bachelor of Science in Computer Science (BSCS)</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 font-geistmono text-xs text-slate-500 dark:text-neutral-400 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-neutral-800"><Calendar size={13} /> 2023 — 2027</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-neutral-800"><MapPin size={13} /> Karachi</span>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 sm:pl-16">
              <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-geistmono text-xs text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">Final Year</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1 font-geistmono text-xs text-slate-600 dark:border-neutral-700 dark:text-neutral-400"><BookOpen size={12} /> Computer Science</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}