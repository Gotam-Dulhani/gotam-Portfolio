'use client';

import Reveal from './reveal';

export default function SectionHeading({
  index,
  label,
  title,
  subtitle,
  className = 'mb-12 md:mb-16',
}) {
  return (
    <Reveal className={className}>
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-muted sm:text-[11px]">
        <span className="text-accent">({String(index).padStart(2, '0')})</span>
        <span className="h-px w-8 bg-line/20" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 max-w-4xl text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.02] tracking-tightest">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
