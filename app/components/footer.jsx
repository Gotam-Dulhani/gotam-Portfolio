import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 font-geist text-xs font-bold text-white dark:bg-cyan-500">
            GD
          </span>
          <span className="font-geist text-sm text-slate-600 dark:text-neutral-400">
            © {new Date().getFullYear()} Gotam Dulhani
          </span>
        </div>

        <p className="flex items-center gap-2 font-geistmono text-xs text-slate-500 dark:text-neutral-500">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-cyan-500" />
          Open to opportunities
        </p>

        <div className="flex items-center gap-3">
          <Link
            href="https://github.com/Gotam-Dulhani"
            target="_blank"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-cyan-500 dark:hover:text-cyan-400"
          >
            <Github size={16} />
          </Link>
          <Link
            href="https://www.linkedin.com/in/gotam-dulhani-47b35b289"
            target="_blank"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-cyan-500 dark:hover:text-cyan-400"
          >
            <Linkedin size={16} />
          </Link>
          <Link
            href="mailto:ghotamdulhani123@gmail.com"
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-cyan-500 dark:hover:text-cyan-400"
          >
            <Mail size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}