'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import SectionHeading from './section-heading';
import Reveal from './reveal';

const details = [
  {
    label: 'Email',
    value: 'ghotamdulhani123@gmail.com',
    href: 'mailto:ghotamdulhani123@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/Gotam-Dulhani',
    href: 'https://github.com/Gotam-Dulhani',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/gotam-dulhani-47b35b289',
    href: 'https://www.linkedin.com/in/gotam-dulhani-47b35b289',
    icon: Linkedin,
  },
];

const inputClasses =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-geist text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/10';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector('script[src*="emailjs"]')) return;
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.async = true;
    script.onload = () => {
      if (typeof window !== 'undefined' && window.emailjs) {
        window.emailjs.init('L7z1jG6fb3MqQp55d');
      }
    };
    document.head.appendChild(script);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      if (typeof window !== 'undefined' && window.emailjs) {
        window.emailjs.init('L7z1jG6fb3MqQp55d');
        await window.emailjs.send('service_yp94s7j', 'template_jdey9q8', {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || 'Portfolio contact',
          message: form.message,
          to_name: 'Gotam Dulhani',
        });
        setStatus('success');
        setFeedback('Thanks! Your message has been sent successfully.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('EmailJS not loaded');
      }
    } catch (error) {
      console.error('Email send failed:', error);
      setStatus('error');
      setFeedback('Something went wrong. Please try again or email me directly.');
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 bg-slate-50/70 py-24 dark:border-neutral-800 dark:bg-neutral-900/20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={6}
          label="Contact"
          title="Let’s build something"
          subtitle="Have an idea, opportunity, or question? Send a message and I’ll get back to you."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/60 sm:p-8">
              <h3 className="font-geist text-xl font-semibold text-slate-900 dark:text-neutral-100">
                Contact details
              </h3>
              <p className="mt-2 font-geist text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
                Prefer email or socials? Reach out through any of these channels.
              </p>
              <div className="mt-6 flex flex-col gap-4">
                {details.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-100 p-3 transition-colors hover:border-cyan-200 hover:bg-cyan-50/50 dark:border-neutral-800 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-500/5"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400">
                        <Icon size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-geistmono text-[11px] uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                          {item.label}
                        </span>
                        <span className="block truncate font-geist text-sm text-slate-700 group-hover:text-cyan-700 dark:text-neutral-300 dark:group-hover:text-cyan-300">
                          {item.value}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900/60 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-geist text-sm font-medium text-slate-700 dark:text-neutral-300">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-geist text-sm font-medium text-slate-700 dark:text-neutral-300">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                </label>
              </div>

              <label className="mt-4 flex flex-col gap-1.5">
                <span className="font-geist text-sm font-medium text-slate-700 dark:text-neutral-300">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={inputClasses}
                />
              </label>

              <label className="mt-4 flex flex-col gap-1.5">
                <span className="font-geist text-sm font-medium text-slate-700 dark:text-neutral-300">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className={`${inputClasses} resize-y`}
                />
              </label>

              {feedback && (
                <p
                  role="status"
                  className={`mt-4 font-geist text-sm ${
                    status === 'success'
                      ? 'text-cyan-600 dark:text-cyan-400'
                      : 'text-red-500 dark:text-red-400'
                  }`}
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 font-geist text-sm font-medium text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-cyan-500 dark:hover:bg-cyan-400"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                <Send size={15} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}