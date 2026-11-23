'use client';

import { Brain, Code2, Rocket, Sparkles } from 'lucide-react';
import Reveal from './reveal';
import SectionHeading from './section-heading';

const highlights = [
  { icon: Brain, title: 'AI & ML', text: 'Building with LLMs, RAG, agents, NLP, and computer vision to create smart products.' },
  { icon: Code2, title: 'Full-Stack Engineering', text: 'From React/Next.js frontends to .NET/Node APIs, databases, and cloud deployments.' },
  { icon: Rocket, title: 'Production Mindset', text: 'Focused on clean code, scalable architecture, and shipping reliable features.' },
  { icon: Sparkles, title: 'Always Learning', text: 'Final-year CS student constantly exploring new tools, frameworks, and ideas.' },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={1} label="About" title="A bit about me" subtitle="Engineer, builder, and lifelong learner — turning complex problems into elegant digital solutions." />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="glow-card relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900/70">
              <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
              <p className="relative font-geist text-base leading-relaxed text-slate-700 dark:text-neutral-300">
                I&apos;m a <span className="font-semibold text-slate-900 dark:text-white">Software Engineer at Astrik</span> and a final-year Computer Science student at <span className="font-semibold text-slate-900 dark:text-white">FAST-NUCES</span> (Class of 2027).
              </p>
              <p className="relative mt-4 font-geist text-base leading-relaxed text-slate-700 dark:text-neutral-300">
                My work sits at the intersection of software engineering and AI. I enjoy building production-ready applications — from full-stack web platforms to intelligent systems powered by LLMs, RAG, and computer vision.
              </p>
              <p className="relative mt-4 font-geist text-base leading-relaxed text-slate-700 dark:text-neutral-300">
                I value clean code, thoughtful design, and collaboration. Whether it&apos;s a startup product or an AI experiment, I love bringing ideas to life.
              </p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {['Karachi, PK', 'FAST-NUCES \'27', 'Software Engineer @ Astrik'].map((tag) => (
                  <span key={tag} className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-geistmono text-xs text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="glow-card group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/5 dark:border-neutral-800 dark:bg-neutral-900/60">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-600 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-400">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-geist text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-2 font-geist text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}