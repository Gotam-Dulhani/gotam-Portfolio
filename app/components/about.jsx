import Link from 'next/link';
import { ArrowUpRight, Briefcase, Layers, MapPin, Sparkles } from 'lucide-react';
import SectionHeading from './section-heading';
import Reveal from './reveal';
import LiveClock from './live-clock';

const facts = [
  {
    label: 'Currently',
    value: 'Software Engineer @ Astrik',
    icon: Briefcase,
    href: '/#experience',
  },
  {
    label: 'Focus',
    value: 'AI / ML · Full-Stack',
    icon: Layers,
  },
  {
    label: 'Based in',
    value: 'Karachi, Pakistan',
    icon: MapPin,
    clock: true,
  },
  {
    label: 'Status',
    value: 'Open to collaborations',
    icon: Sparkles,
    live: true,
  },
];

const principles = [
  {
    index: '01',
    title: 'Ship, learn, repeat',
    text: 'Momentum beats perfection. I build, measure, and improve.',
  },
  {
    index: '02',
    title: 'Design with intent',
    text: 'Every interface should feel obvious, fast, and considered.',
  },
  {
    index: '03',
    title: 'AI with a purpose',
    text: 'Technology earns its place when it solves a real problem.',
  },
];

const barcode = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2];

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          index={1}
          label="About"
          title={
            <>
              Engineer by training,{' '}
              <em className="font-display font-normal italic text-accent">builder</em> by
              instinct.
            </>
          }
          subtitle="A little context about who I am, how I work, and what I care about."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[30px] border border-line/10 bg-acid p-6 text-black sm:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 20px)',
                }}
              />
              <div className="relative flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                <span>GD® / Portfolio</span>
                <span>2026</span>
              </div>

              <div className="relative my-10 flex items-center justify-center sm:my-12">
                <span className="text-[9rem] font-semibold leading-none tracking-tightest sm:text-[10.5rem]">
                  GD
                </span>
                <span className="absolute right-0 top-0 rotate-6 rounded-full border border-black/20 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.18em]">
                  Karachi
                </span>
              </div>

              <div className="relative flex items-end justify-between border-t border-black/20 pt-4">
                <div>
                  <p className="text-lg font-semibold tracking-tight">Gotam Dulhani</p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] opacity-70">
                    Software Engineer / AI
                  </p>
                </div>
                <div className="flex h-7 items-end gap-[2px]" aria-hidden>
                  {barcode.map((width, index) => (
                    <span
                      key={`${width}-${index}`}
                      className="block h-full bg-black/80"
                      style={{ width: `${width}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {facts.map((fact) => {
                const Icon = fact.icon;
                const content = (
                  <div className="group h-full rounded-2xl border border-line/10 bg-surface p-4 transition-colors duration-300 hover:border-accent/40">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line/10 text-accent">
                        <Icon size={14} />
                      </span>
                      {fact.live ? (
                        <span className="relative flex h-2 w-2">
                          <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-acid" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                        </span>
                      ) : null}
                      {fact.href ? (
                        <ArrowUpRight
                          size={14}
                          className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      ) : null}
                    </div>
                    <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-snug">{fact.value}</p>
                    {fact.clock ? (
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-muted">
                        <span className="h-1 w-1 rounded-full bg-acid" />
                        <LiveClock withSeconds /> PKT
                      </p>
                    ) : null}
                  </div>
                );

                return fact.href ? (
                  <Link key={fact.label} href={fact.href} className="block h-full">
                    {content}
                  </Link>
                ) : (
                  <div key={fact.label}>{content}</div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <p className="max-w-2xl text-2xl font-medium leading-[1.3] tracking-[-0.02em] sm:text-3xl">
              I turn fuzzy ideas into products people can actually use —{' '}
              <span className="text-accent">with clean code, sharp interfaces,</span> and a
              healthy obsession with the details.
            </p>

            <div className="mt-7 max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              <p>
                I&apos;m Gotam — a final-year Computer Science student at FAST-NUCES and a
                Software Engineer at Astrik, building production web apps with .NET, ASP.NET
                Core, React, and SQL. My work lives where product engineering meets AI:
                full-stack platforms, RAG pipelines, autonomous agents, and computer-vision
                tools.
              </p>
              <p>
                I care about the things that make software feel effortless: architecture that
                scales, interfaces that explain themselves, and performance you can feel. When
                I&apos;m not shipping, I&apos;m teaching, experimenting, or turning a late-night
                idea into a working prototype.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-acid pl-5 font-display text-2xl italic leading-snug sm:text-3xl">
              “Build things that are useful, honest, and a little bit unforgettable.”
            </blockquote>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {principles.map((principle) => (
                <div key={principle.index} className="border-t border-line/15 pt-4">
                  <span className="font-mono text-[10px] text-accent">{principle.index}</span>
                  <h3 className="mt-2 text-sm font-semibold">{principle.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{principle.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
