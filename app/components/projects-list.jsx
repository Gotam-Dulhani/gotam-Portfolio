'use client';

import Image from 'next/image';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import Reveal from './reveal';

export default function ProjectsList() {
  return (
    <div className="grid grid-cols-1 gap-8">
      {projects.map((project, index) => (
        <Reveal key={project.id} delay={(index % 4) * 60}>
          <article id={project.id} className="glow-card scroll-mt-28 grid overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 dark:border-neutral-800 dark:bg-neutral-900/60 lg:grid-cols-2">
            <div className={`relative min-h-[260px] bg-slate-100 dark:bg-neutral-950 lg:min-h-[360px] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
            </div>
            <div className={`flex flex-col justify-center p-6 sm:p-8 lg:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-3">
                <span className="font-geistmono text-xs font-medium uppercase tracking-wider text-cyan-600 dark:text-cyan-400">{project.type}</span>
                <span className="font-geistmono text-xs text-slate-400 dark:text-neutral-600">#{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h2 className="mt-3 font-geist text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{project.name}</h2>
              <p className="mt-4 font-geist text-base leading-relaxed text-slate-600 dark:text-neutral-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-lg bg-slate-100 px-3 py-1.5 font-geistmono text-xs text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">{tech}</span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 font-geist text-sm font-medium text-slate-700 transition-all hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300">
                    <Github size={16} /> Source Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2.5 font-geist text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5 dark:from-cyan-500 dark:to-blue-500">
                    <ExternalLink size={15} /> Live Demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}