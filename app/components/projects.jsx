import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './section-heading';
import WorkIndex from './work-index';
import { featuredProjects, projectCount } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index={5}
            label="Selected Work"
            title={
              <>
                Things I&apos;ve{' '}
                <em className="font-display font-normal italic text-accent">built</em>.
              </>
            }
            subtitle="AI agents, full-stack platforms, and experiments that turned into products."
            className="max-w-2xl"
          />

          <Link
            href="/projects"
            className="group mb-2 inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line/15 px-4 py-2.5 text-xs font-medium transition-colors duration-300 hover:border-accent/40 hover:text-accent sm:self-auto"
          >
            All {projectCount} projects
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-10 sm:mt-12">
          <WorkIndex projects={featuredProjects} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Showing 06 / {String(projectCount).padStart(2, '0')} projects
          </p>
          <Link
            href="/projects"
            className="link-line font-mono text-[9px] uppercase tracking-[0.18em] text-accent"
          >
            Browse the full archive
          </Link>
        </div>
      </div>
    </section>
  );
}
