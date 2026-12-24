import Link from 'next/link';
import { ArrowUpRight, BookOpen, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import SectionHeading from './section-heading';
import Reveal from './reveal';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'Database Systems',
  'Artificial Intelligence',
  'Machine Learning',
  'NLP',
  'Computer Vision',
  'Software Engineering',
  'Web Engineering',
];

const exploring = [
  'Retrieval-augmented generation at scale',
  'Agentic workflows & tool-calling systems',
  'The .NET / ASP.NET Core ecosystem',
  'System design for real-time products',
];

export default function Education() {
  return (
    <section id="education" className="section-pad border-y border-line/10 bg-surface/40">
      <div className="container-x">
        <SectionHeading
          index={4}
          label="Education"
          title={
            <>
              The{' '}
              <em className="font-display font-normal italic text-accent">foundation</em> behind
              the work.
            </>
          }
          subtitle="Formal computer science training, plus a habit of learning whatever the next problem demands."
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/10 bg-bg p-6 sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.1),transparent_65%)]"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line/10 bg-surface text-accent">
                  <GraduationCap size={22} />
                </span>
                <span className="rounded-full bg-acid px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-black">
                  Final Year · Class of 2027
                </span>
              </div>

              <h3 className="relative mt-8 text-3xl font-semibold tracking-tightest sm:text-4xl">
                FAST-NUCES
              </h3>
              <p className="relative mt-1 text-sm font-medium text-accent">
                BS Computer Science (BSCS)
              </p>

              <div className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={12} /> 2023 — 2027
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} /> Karachi, PK
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={12} /> Computer Science
                </span>
              </div>

              <div className="relative mt-7 border-t border-line/10 pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Selected coursework
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-line/10 bg-surface px-2.5 py-1 text-[11px] text-ink/75"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-auto pt-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-4">
                  <p className="max-w-[300px] text-xs leading-relaxed text-muted">
                    Coursework gave me the map. Building gave me the territory.
                  </p>
                  <Link
                    href="/#projects"
                    className="group inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent"
                  >
                    See the work
                    <ArrowUpRight
                      size={12}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <article className="flex h-full flex-col rounded-3xl border border-line/10 bg-bg p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 text-accent">
                  <Sparkles size={16} />
                </span>
                <ArrowUpRight size={18} className="text-muted" />
              </div>
              <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Beyond the degree
              </p>
              <h3 className="mt-2 font-display text-3xl italic leading-tight">
                Always learning.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The classroom gave me the fundamentals. Curiosity keeps the stack moving.
              </p>

              <ul className="mt-6 space-y-3 border-t border-line/10 pt-5">
                {exploring.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink/80">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-acid" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <div className="rounded-2xl bg-acid p-4 text-black">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-70">
                    Graduating
                  </p>
                  <p className="mt-1 text-xl font-semibold">Class of 2027</p>
                  <p className="mt-1 text-xs opacity-70">
                    Ready to build things that matter.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
