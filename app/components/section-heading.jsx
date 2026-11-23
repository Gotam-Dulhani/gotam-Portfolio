'use client';

import Reveal from './reveal';

export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <Reveal>
      <div className="mb-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-geistmono text-xs font-medium text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
          <span>{String(index).padStart(2, '0')}</span>
          <span className="h-1 w-1 rounded-full bg-cyan-400" />
          <span className="uppercase tracking-wider">{label}</span>
        </div>
        <h2 className="font-geist text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl dark:text-neutral-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl font-geist text-base leading-relaxed text-slate-600 dark:text-neutral-400">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}