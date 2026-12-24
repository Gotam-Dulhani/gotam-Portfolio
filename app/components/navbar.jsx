'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import ThemeToggle from './theme-toggle';
import LiveClock from './live-clock';
import { projectCount } from '../data/projects';

const links = [
  { label: 'About', href: '/#about', index: '01' },
  { label: 'Skills', href: '/#skills', index: '02' },
  { label: 'Experience', href: '/#experience', index: '03' },
  { label: 'Work', href: '/#projects', index: '04' },
  { label: 'Contact', href: '/#contact', index: '05' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    let last = null;
    const update = () => {
      raf = 0;
      const next = window.scrollY > 16;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled || open
            ? 'border-line/10 bg-bg/95'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between">
          <Link href="/" className="group flex items-center gap-3" aria-label="Gotam Dulhani — home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-acid text-[13px] font-black tracking-tight text-black transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              GD
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-tight">Gotam Dulhani</span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                Software Engineer
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-line mx-1.5 px-1 py-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium text-muted transition-colors hover:text-ink xl:inline-flex"
            >
              Resume <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/#contact"
              className="hidden items-center gap-2 rounded-full bg-acid px-4 py-2.5 text-[12px] font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/15 text-ink transition-colors hover:border-accent/40 md:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-bg md:hidden">
          <div className="container-x flex min-h-full flex-col py-8">
            <div className="flex flex-col">
              {links.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-line/10 py-5"
                  style={{ animation: `fade-in-up 0.5s ${i * 60}ms cubic-bezier(0.22,1,0.36,1) both` }}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] text-muted">{link.index}</span>
                    <span className="text-4xl font-semibold tracking-tightest transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>

            <Link
              href="/projects"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-between rounded-2xl bg-acid px-5 py-4 text-sm font-semibold text-black"
            >
              All {projectCount} projects <ArrowUpRight size={16} />
            </Link>

            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-between rounded-2xl border border-line/15 px-5 py-4 text-sm font-medium text-ink transition-colors hover:border-accent/40"
            >
              Resume / CV
              <Download size={16} className="text-accent" />
            </Link>

            <div className="mt-auto pt-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Link
                    href="https://github.com/Gotam-Dulhani"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-muted"
                  >
                    <Github size={16} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/gotam-dulhani-47b35b289"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-muted"
                  >
                    <Linkedin size={16} />
                  </Link>
                  <Link
                    href="mailto:gotamdulhani272@gmail.com"
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-muted"
                  >
                    <Mail size={16} />
                  </Link>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] uppercase tracking-ultra text-muted">Karachi, PK</p>
                  <LiveClock className="mt-1 block font-mono text-xs text-ink" withSeconds />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
