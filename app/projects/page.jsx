import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProjectsList from '../components/projects-list';

export const metadata = {
  title: 'Projects — Gotam Dulhani',
  description: 'Featured projects by Gotam Dulhani: AI chatbots, eCommerce platforms, and more.',
};

export default function ProjectsPage() {
  return (
    <main className="pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <Link
          href="/"
          className="mb-8 inline-flex cursor-pointer items-center gap-2 font-geist text-sm font-medium text-slate-500 transition-colors duration-200 hover:text-cyan-600 dark:text-neutral-500 dark:hover:text-cyan-400"
        >
          <ArrowLeft size={14} />
          back to home
        </Link>

        <div className="mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-geistmono text-xs font-medium text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
            <span>Portfolio</span>
            <span className="h-1 w-1 rounded-full bg-cyan-400" />
            <span className="uppercase tracking-wider">Projects</span>
          </div>
          <h1 className="font-geist text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl dark:text-neutral-100">
            Featured Projects
          </h1>
          <p className="mt-4 max-w-2xl font-geist text-base leading-relaxed text-slate-600 dark:text-neutral-400">
            A selection of applications I&apos;ve built — spanning AI, full-stack web development, and
            product-focused problem solving.
          </p>
        </div>

        <ProjectsList />
      </div>
    </main>
  );
}
