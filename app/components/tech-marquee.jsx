import { marqueeSkills } from '../data/skills';

export default function TechMarquee() {
  const items = [...marqueeSkills, ...marqueeSkills];

  return (
    <div className="marquee relative overflow-hidden border-y border-line/10 bg-surface/40 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28" />
      <div className="marquee-track flex w-max items-center">
        {items.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="flex items-center gap-7 pr-7 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]"
          >
            <span className={index % 6 === 0 ? 'text-accent' : ''}>{skill}</span>
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 shrink-0 text-accent/60" aria-hidden>
              <path
                d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
