'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './theme-provider';

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Education', href: '/#education' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeToggle = (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all duration-200 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-cyan-500 dark:hover:text-cyan-400"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 md:px-6 ${
          scrolled
            ? 'border-slate-200/80 bg-white/90 py-2.5 shadow-lg shadow-slate-200/20 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/90 dark:shadow-none'
            : 'border-transparent bg-transparent py-4'
        }`}
      >
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 font-geist text-sm font-bold text-white shadow-md shadow-cyan-500/30 transition-transform duration-200 group-hover:scale-105 dark:bg-cyan-500">
            GD
          </span>
          <span className="font-geist text-base font-semibold tracking-tight text-slate-900 dark:text-neutral-100">
            Gotam<span className="text-cyan-600 dark:text-cyan-400">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 font-geist text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-cyan-50 hover:text-cyan-700 dark:text-neutral-400 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-2">{themeToggle}</div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {themeToggle}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-xl md:hidden dark:border-neutral-800 dark:bg-neutral-950/95">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-geist text-sm font-medium text-slate-600 transition-colors hover:bg-cyan-50 hover:text-cyan-700 dark:text-neutral-400 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}