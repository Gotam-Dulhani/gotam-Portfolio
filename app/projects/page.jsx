import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import ScrollProgress from '../components/scroll-progress';
import ProjectsGallery from '../components/projects-gallery';
import { projectCount } from '../data/projects';

export const metadata = {
  title: 'Projects',
  description:
    'The complete project archive of Gotam Dulhani — AI agents, full-stack platforms, web apps, games, and systems programming.',
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-[72px]">
        <section className="relative overflow-hidden pb-10 pt-12 sm:pt-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid grid-fade absolute inset-0 opacity-50" />
            <div className="absolute -right-32 top-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.11),transparent_65%)]" />
          </div>

          <div className="container-x">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={13}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Back to home
            </Link>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-muted">
                  <span className="text-accent">Index</span>
                  <span className="h-px w-8 bg-line/20" />
                  <span>{projectCount} projects</span>
                </div>
                <h1 className="mt-4 text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.88] tracking-tightest">
                  All work.
                  <br />
                  <span className="font-display font-normal italic text-accent">No filler.</span>
                </h1>
              </div>

              <div className="max-w-sm lg:pb-2 lg:text-right">
                <p className="text-sm leading-relaxed text-muted">
                  A complete archive spanning AI agents, full-stack platforms, web apps, games,
                  and systems programming. Every project shipped, learned from, and kept.
                </p>
                <Link
                  href="/#contact"
                  className="group mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent"
                >
                  Have something in mind?
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="container-x pb-20 sm:pb-24">
          <ProjectsGallery />
        </div>
      </main>
      <Footer />
    </>
  );
}
