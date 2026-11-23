'use client';

import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './section-heading';
import Reveal from './reveal';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Astrik',
    period: 'Oct 2026 — Present',
    location: 'Karachi, PK',
    description: 'Joined full-time after completing the Future Tech Leaders Internship Program 2026. Building and maintaining web applications using .NET, ASP.NET Core, React.js, and SQL, contributing to feature delivery, bug fixing, and collaborative software development.',
    tags: ['.NET', 'ASP.NET Core', 'React.js', 'SQL'],
    current: true,
  },
  {
    role: 'Software Development Intern',
    company: 'Astrik',
    period: 'Jul 2026 — Oct 2026',
    location: 'Karachi, PK',
    description: 'Gained hands-on experience in software development, teamwork, and industry best practices through the Future Tech Leaders Internship Program 2026.',
    tags: ['Software Development', 'Teamwork'],
  },
  {
    role: 'AI Intern',
    company: 'Apexcify Technologys',
    period: 'Mar 2026 — Apr 2026',
    location: 'Remote',
    description: 'Developed AI applications involving NLP, Computer Vision, and Deep Learning using Python. Built image classification, object detection, and sentiment analysis solutions using TensorFlow, OpenCV, NLTK, and Scikit-Learn.',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'NLP'],
  },
  {
    role: 'Full-Stack Development Intern',
    company: 'DevelopersHub Corporation',
    period: 'Feb 2026 — Mar 2026',
    location: 'Remote',
    description: 'Worked on full-stack web applications using modern JavaScript frameworks, REST APIs, and cloud-based authentication. Gained exposure to WebSockets, payment gateway integration, and cloud deployment workflows.',
    tags: ['JavaScript', 'REST APIs', 'Cloud'],
  },
  {
    role: 'Student Lab Assistant (SLA)',
    company: 'FAST-NUCES, Karachi Campus',
    period: 'Aug 2025 — Apr 2026',
    location: 'Karachi, PK',
    description: 'Conducted Programming Fundamentals labs, guiding students in C/C++ programming, debugging, and algorithm design.',
    tags: ['C/C++', 'Teaching', 'Mentoring'],
  },
  {
    role: 'Teaching Assistant (TA)',
    company: 'FAST-NUCES, Karachi Campus',
    period: 'Jan 2025 — May 2025',
    location: 'Karachi, PK',
    description: 'Assisted students with digital logic design, Boolean algebra, and circuit concepts while evaluating assignments and quizzes.',
    tags: ['Digital Logic Design', 'Teaching'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={3} label="Experience" title="Where I've contributed" subtitle="Roles and internships that shaped my engineering and problem-solving skills." />

        <div className="relative space-y-6 before:absolute before:left-[23px] before:top-2 before:hidden before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-cyan-500/50 before:via-slate-200 before:to-transparent md:before:block dark:before:via-neutral-800">
          {experiences.map((exp, i) => (
            <Reveal key={`${exp.company}-${exp.role}`} delay={i * 70}>
              <article className="glow-card relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/5 dark:border-neutral-800 dark:bg-neutral-900/60 md:ml-12 sm:p-7">
                <div className="absolute -left-[37px] top-8 hidden h-4 w-4 rounded-full border-4 border-white bg-cyan-500 shadow dark:border-neutral-950 md:block" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 text-cyan-600 dark:text-cyan-400">
                      <Briefcase size={20} />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-geist text-lg font-semibold text-slate-900 dark:text-white">{exp.role}</h3>
                        {exp.current && (
                          <span className="rounded-full bg-cyan-100 px-2.5 py-0.5 font-geistmono text-[10px] font-semibold uppercase tracking-wider text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="font-geist text-base text-cyan-700 dark:text-cyan-300">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 font-geistmono text-xs text-slate-500 dark:text-neutral-400 sm:justify-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-neutral-800"><Calendar size={13} /> {exp.period}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-neutral-800"><MapPin size={13} /> {exp.location}</span>
                  </div>
                </div>
                <p className="mt-4 font-geist text-sm leading-relaxed text-slate-600 dark:text-neutral-400 sm:pl-[60px]">{exp.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 sm:pl-[60px]">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-slate-200 px-2.5 py-1 font-geistmono text-[11px] text-slate-600 dark:border-neutral-700 dark:text-neutral-400">{tag}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}