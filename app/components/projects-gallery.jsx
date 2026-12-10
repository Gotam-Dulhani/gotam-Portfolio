'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Search, X } from 'lucide-react';
import {
  getProjectCategory,
  projectCategories,
  projects,
} from '../data/projects';

export default function ProjectsGallery() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const result = {};
    projectCategories.forEach((category) => {
      result[category] =
        category === 'All'
          ? projects.length
          : projects.filter((project) => getProjectCategory(project) === category).length;
    });
    return result;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        active === 'All' || getProjectCategory(project) === active;
      if (!matchesCategory) return false;
      if (!needle) return true;
      const haystack = `${project.name} ${project.type} ${project.stack.join(' ')} ${
        project.description
      }`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [active, query]);

  function reset() {
    setActive('All');
    setQuery('');
  }

  return (
    <div>
      <div className="sticky top-[71px] z-30 -mx-1 mb-8 border-y border-line/10 bg-bg/85 px-1 py-3 backdrop-blur-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium transition-all duration-300 ${
                  active === category
                    ? 'bg-acid text-black'
                    : 'border border-line/15 bg-bg text-muted hover:border-accent/40 hover:text-ink'
                }`}
              >
                {category}
                <span
                  className={`font-mono text-[9px] ${
                    active === category ? 'text-black/60' : 'text-muted/70'
                  }`}
                >
                  {counts[category]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative lg:ml-auto lg:w-64">
            <Search
              size={14}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, stack..."
              aria-label="Search projects"
              className="w-full rounded-full border border-line/15 bg-bg py-2 pl-9 pr-9 text-xs text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent/50"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
              >
                <X size={12} />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        <span>
          Showing {String(filtered.length).padStart(2, '0')} of{' '}
          {String(projects.length).padStart(2, '0')}
        </span>
        <span className="hidden sm:block">Scroll for more</span>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => {
            const originalIndex = projects.findIndex((item) => item.id === project.id) + 1;
            const category = getProjectCategory(project);
            return (
              <article
                key={project.id}
                id={project.id}
                className="group scroll-mt-32 overflow-hidden rounded-3xl border border-line/10 bg-surface transition-colors duration-300 hover:border-accent/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line/10 bg-elevated">
                  <Image
                    src={project.image}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    <span className="text-accent">
                      {String(originalIndex).padStart(2, '0')}
                    </span>
                    <span className="h-px w-4 bg-line/20" />
                    <span>{project.type}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    {project.name}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line/10 bg-bg px-2.5 py-1 font-mono text-[9px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 ? (
                      <span className="rounded-full border border-line/10 bg-bg px-2.5 py-1 font-mono text-[9px] text-muted">
                        +{project.stack.length - 5}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line/10 pt-4">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                      >
                        <Github size={14} /> Source
                      </a>
                    ) : null}
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-ink"
                      >
                        <ExternalLink size={13} /> Live demo
                        <ArrowUpRight size={12} />
                      </a>
                    ) : !project.github ? (
                      <GitHubFallback />
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-line/10 bg-surface/50 py-24 text-center">
          <p className="font-display text-4xl italic">Nothing here yet.</p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            No projects match that search. Try a different stack or reset the filters.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-full bg-acid px-5 py-2.5 text-xs font-semibold text-black"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

function GitHubFallback() {
  return (
    <Link
      href="https://github.com/Gotam-Dulhani"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
    >
      <Github size={14} /> More on GitHub
      <ArrowUpRight size={12} />
    </Link>
  );
}
