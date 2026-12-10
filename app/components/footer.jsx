import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import LiveClock from './live-clock';

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Work', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Gotam-Dulhani', icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gotam-dulhani-47b35b289',
    icon: Linkedin,
  },
  { label: 'Email', href: 'mailto:ghotamdulhani123@gmail.com', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line/10 bg-surface/30">
      <div className="container-x">
        <div className="grid gap-10 py-14 md:grid-cols-[1.5fr_0.7fr_0.8fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-acid text-[13px] font-black text-black transition-transform duration-300 group-hover:-rotate-6">
                GD
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-tight">Gotam Dulhani</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                  Software Engineer
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Building intelligent software with a human touch — from Karachi to wherever the
              next problem is.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-acid" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-acid" />
                </span>
                Open to collaborations
              </span>
              <span className="inline-flex items-center gap-1.5">
                Karachi <LiveClock className="text-ink" /> PKT
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-line text-sm text-ink/75 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-2 text-sm text-ink/75 transition-colors hover:text-ink"
                    >
                      <Icon size={14} className="text-muted transition-colors group-hover:text-accent" />
                      {social.label}
                      <ArrowUpRight
                        size={12}
                        className="text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-sm text-ink/75 transition-colors hover:text-ink"
                >
                  Resume / CV
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="select-none border-t border-line/10 py-8">
          <p className="whitespace-nowrap text-[clamp(2.4rem,10.5vw,8.8rem)] font-semibold leading-[0.78] tracking-tightest text-ink/[0.075] transition-colors duration-500 hover:text-ink/[0.12]">
            GOTAM DULHANI<span className="text-acid/80">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            © {new Date().getFullYear()} Gotam Dulhani · All rights reserved
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Built with Next.js, Three.js &amp; too much chai.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-line/15 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent/40 hover:text-ink sm:self-auto"
          >
            Back to top
            <ArrowUp
              size={12}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
