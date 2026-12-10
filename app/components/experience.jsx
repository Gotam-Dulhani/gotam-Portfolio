import SectionHeading from './section-heading';
import Reveal from './reveal';
import { experiences, experienceCount } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index={3}
              label="Experience"
              title={
                <>
                  Where I&apos;ve{' '}
                  <em className="font-display font-normal italic text-accent">shipped</em>.
                </>
              }
              subtitle="A track record across product engineering, AI, and teaching — each role sharpened a different edge."
              className="mb-8"
            />

            <div className="hidden border-t border-line/15 pt-6 lg:block">
              <div className="flex items-end gap-3">
                <p className="text-6xl font-semibold leading-none tracking-tightest">
                  {String(experienceCount).padStart(2, '0')}
                </p>
                <p className="mb-1 max-w-[150px] text-xs leading-relaxed text-muted">
                  roles since 2025 across Karachi & remote teams.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-acid" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                </span>
                Currently building at Astrik
              </div>
            </div>
          </div>

          <div className="relative border-l border-line/15 pl-6 sm:pl-10">
            {experiences.map((job, index) => (
              <Reveal key={`${job.company}-${job.role}`} delay={index * 60}>
                <article className="group relative pb-10 last:pb-0">
                  <span
                    className={`absolute -left-[31px] top-2 h-4 w-4 rounded-full border-4 border-bg sm:-left-[47px] ${
                      job.current ? 'bg-acid' : 'bg-muted/40'
                    }`}
                  >
                    {job.current ? (
                      <span className="absolute inset-0 animate-ping rounded-full bg-acid/50" />
                    ) : null}
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
                    <span className="h-px w-5 bg-line/20" />
                    <span>{job.period}</span>
                    {job.current ? (
                      <span className="rounded-full bg-acid px-2 py-0.5 font-semibold text-black">
                        Now
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm">
                    <span className="font-medium text-ink">{job.company}</span>
                    <span className="text-muted"> · {job.location}</span>
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {job.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line/10 bg-surface px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
