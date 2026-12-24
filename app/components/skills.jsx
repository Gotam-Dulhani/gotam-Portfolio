'use client';

import { useState } from 'react';
import SectionHeading from './section-heading';
import Reveal from './reveal';
import { skillCategories, skillCount } from '../data/skills';

function SkillCard({ group, index, spaced = true }) {
  return (
    <div
      className={`group relative inline-block w-full break-inside-avoid overflow-hidden rounded-3xl border border-line/10 bg-bg p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7 ${
        spaced ? 'mb-4' : ''
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.1),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            {String(index + 1).padStart(2, '0')} / {group.title}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            {group.title}
          </h3>
          <p className="mt-1 text-xs text-muted">{group.description}</p>
        </div>
        <span className="rounded-full border border-line/15 px-2.5 py-1 font-mono text-[9px] text-muted">
          {String(group.skills.length).padStart(2, '0')}
        </span>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="cursor-default rounded-full border border-line/10 bg-surface px-3 py-1.5 text-[11px] text-ink/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid hover:bg-acid hover:text-black"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');
  const tabs = ['All', ...skillCategories.map((category) => category.title)];
  const visible =
    active === 'All'
      ? skillCategories
      : skillCategories.filter((category) => category.title === active);
  const isAll = active === 'All';
  const regular = isAll ? visible.slice(0, -1) : visible;
  const last = isAll ? visible[visible.length - 1] : null;

  return (
    <section
      id="skills"
      className="section-pad relative border-y border-line/10 bg-surface/40"
    >
      <div className="container-x">
        <SectionHeading
          index={2}
          label="Arsenal"
          title={
            <>
              The tools behind the{' '}
              <em className="font-display font-normal italic text-accent">work</em>.
            </>
          }
          subtitle={`${skillCount} technologies I use to design, build, and ship products — from first commit to production.`}
        />

        <Reveal className="mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {tabs.map((tab) => {
              const count =
                tab === 'All'
                  ? skillCount
                  : skillCategories.find((category) => category.title === tab)?.skills.length;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active === tab}
                  onClick={() => setActive(tab)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                    active === tab
                      ? 'bg-acid text-black'
                      : 'border border-line/15 bg-bg text-muted hover:border-accent/40 hover:text-ink'
                  }`}
                >
                  {tab}
                  <span
                    className={`font-mono text-[9px] ${
                      active === tab ? 'text-black/60' : 'text-muted/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-muted lg:block">
              Constantly expanding
            </span>
          </div>
        </Reveal>

        <div key={active} className="animate-panel-in">
          <div className="columns-1 gap-4 md:columns-2">
            {regular.map((group, index) => (
              <SkillCard key={group.title} group={group} index={index} />
            ))}
          </div>

          {last ? (
            <div className="mt-4">
              <SkillCard group={last} index={visible.length - 1} spaced={false} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
