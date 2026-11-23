'use client';

import { useState } from 'react';
import SectionHeading from './section-heading';
import Reveal from './reveal';

const categories = [
  {
    title: 'Languages',
    skills: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js (App Router)', 'Vite', 'TailwindCSS', 'Responsive Design'],
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'RESTful APIs', 'JWT Authentication', 'Socket.IO'],
  },
  {
    title: 'Databases & Cloud',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Firebase', 'Supabase', 'Firebase Realtime Database'],
  },
  {
    title: 'AI / ML',
    skills: ['TensorFlow', 'Keras', 'Scikit-Learn', 'NLTK', 'YOLOv8', 'Computer Vision', 'Natural Language Processing (NLP)', 'Machine Learning'],
  },
  {
    title: 'GenAI & LLMs',
    skills: ['OpenAI API', 'Google Gemini API', 'Hugging Face', 'LangChain', 'LangGraph', 'Generative AI', 'Agentic AI', 'AI Agents', 'Multi-Agent Systems', 'Prompt Engineering', 'Retrieval-Augmented Generation (RAG)', 'Tool Calling', 'Function Calling', 'FAISS', 'Embeddings', 'TF-IDF', 'Cosine Similarity'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Render', 'Streamlit', 'Gradio', 'Stripe', 'Swagger', 'n8n', 'CI/CD Pipelines'],
  },
];

export default function Skills() {
  const [active, setActive] = useState('All');
  const tabs = ['All', ...categories.map((c) => c.title)];
  const visible = active === 'All' ? categories : categories.filter((c) => c.title === active);
  const total = categories.reduce((a, c) => a + c.skills.length, 0);

  return (
    <section id="skills" className="relative scroll-mt-24 border-y border-slate-200/70 bg-slate-50/60 py-24 dark:border-neutral-800/80 dark:bg-neutral-900/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={2} label="Skills" title="My technical toolkit" subtitle={`A collection of ${total}+ technologies I use to design, build, and ship products.`} />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-full px-4 py-2 font-geist text-sm font-medium transition-all duration-200 ${
                  active === tab
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20 dark:from-cyan-500 dark:to-blue-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 60}>
              <div className="glow-card h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/60">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-geist text-lg font-semibold text-slate-900 dark:text-white">{group.title}</h3>
                  <span className="rounded-full bg-cyan-50 px-2.5 py-1 font-geistmono text-[11px] text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">{group.skills.length}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-geistmono text-xs text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:border-cyan-500/40 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}