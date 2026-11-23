'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import Reveal from './reveal';
import SectionHeading from './section-heading';

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={(index % 6) * 70}>
      <article className="glow-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5 dark:border-neutral-800 dark:bg-neutral-900/60">
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-neutral-950">
          <Image src={project.image} alt={`${project.name} preview`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
          <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 font-geistmono text-[10px] text-white backdrop-blur-md">
            {project.type}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-geist text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{project.name}</h3>
          <p className="mt-2 line-clamp-3 flex-1 font-geist text-sm leading-relaxed text-slate-600 dark:text-neutral-400">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-md bg-slate-100 px-2 py-1 font-geistmono text-[10px] text-slate-600 dark:bg-neutral-800 dark:text-neutral-400">{tech}</span>
            ))}
            {project.stack.length > 4 && <span className="rounded-md bg-slate-100 px-2 py-1 font-geistmono text-[10px] text-slate-500 dark:bg-neutral-800 dark:text-neutral-500">+{project.stack.length - 4}</span>}
          </div>
          <div className="mt-5 flex items-center gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-geist text-sm font-medium text-slate-600 transition-colors hover:text-cyan-600 dark:text-neutral-400 dark:hover:text-cyan-400">
                <Github size={15} /> Code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-geist text-sm font-medium text-cyan-700 transition-colors hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300">
                <ExternalLink size={14} /> Live
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={5} label="Projects" title="Things I've built" subtitle="From AI-powered apps to full-stack platforms and systems programming — here's my work." />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {!showAll && projects.length > 6 && (
              <button onClick={() => setShowAll(true)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-geist text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl dark:from-cyan-500 dark:to-blue-500">
                Show All {projects.length} Projects <ChevronDown size={16} />
              </button>
            )}
            {showAll && (
              <button onClick={() => setShowAll(false)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-geist text-sm font-medium text-slate-700 transition-all hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                Show Less
              </button>
            )}
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-geist text-sm font-medium text-slate-700 transition-all hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300">
              Projects Page <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}