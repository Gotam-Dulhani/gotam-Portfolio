'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import LiveClock from './live-clock';

const EMAIL = 'ghotamdulhani123@gmail.com';

const socials = [
  {
    label: 'GitHub',
    handle: '@Gotam-Dulhani',
    href: 'https://github.com/Gotam-Dulhani',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    handle: 'in/gotam-dulhani',
    href: 'https://www.linkedin.com/in/gotam-dulhani-47b35b289',
    icon: Linkedin,
  },
];

const inputClasses =
  'w-full rounded-xl border border-line/15 bg-bg px-4 py-3 text-sm text-ink outline-none transition-all duration-300 placeholder:text-muted/70 focus:border-accent/60 focus:ring-2 focus:ring-acid/20';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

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

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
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
        setFeedback('Message sent. I’ll get back to you soon.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('EmailJS not loaded');
      }
    } catch (error) {
      console.error('Email send failed:', error);
      setStatus('error');
      setFeedback('Something went wrong. Please email me directly instead.');
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line/10 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="radial-acid absolute inset-0" />
        <div className="bg-grid grid-fade absolute inset-0 opacity-40" />
      </div>

      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-muted sm:text-[11px]">
              <span className="text-accent">(06)</span>
              <span className="h-px w-8 bg-line/20" />
              <span>Contact</span>
            </div>

            <h2 className="mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-tightest">
              Have an idea?
              <br />
              <span className="font-display font-normal italic text-accent">
                Let&apos;s build it.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              I&apos;m always up for ambitious projects, interesting problems, and conversations
              about AI, product, or the next big thing. The inbox is open.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Link
                href={`mailto:${EMAIL}`}
                className="link-line break-all text-base font-medium sm:text-lg"
              >
                {EMAIL}
              </Link>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line/15 text-muted transition-colors hover:border-accent/40 hover:text-ink"
              >
                {copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
              </button>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-line/10 py-3"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={15} className="text-muted transition-colors group-hover:text-accent" />
                      <span className="text-sm font-medium">{social.label}</span>
                      <span className="font-mono text-[10px] text-muted">{social.handle}</span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} className="text-accent" /> Karachi, PK
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-acid" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
                </span>
                Local <LiveClock className="text-ink" withSeconds />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={12} className="text-accent" /> Replies within 24h
              </span>
            </div>
          </div>

          <div className="rounded-[28px] border border-line/10 bg-surface p-6 shadow-xl shadow-black/5 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Project inquiry / 01
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">Send a message</h3>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-acid text-black">
                <Send size={15} />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Name
                  </span>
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
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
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
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Subject
                </span>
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
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the idea, role, or problem..."
                  className={`${inputClasses} resize-y`}
                />
              </label>

              {feedback ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-sm ${
                    status === 'success' ? 'text-accent' : 'text-red-500'
                  }`}
                >
                  {feedback}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group mt-6 flex w-full items-center justify-between rounded-xl bg-acid px-5 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-acid/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{status === 'loading' ? 'Sending...' : 'Send message'}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover:translate-x-0.5">
                  {status === 'loading' ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <ArrowUpRight size={14} />
                  )}
                </span>
              </button>

              <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Or email me directly — I read everything.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
