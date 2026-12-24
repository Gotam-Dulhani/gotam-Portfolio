import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from './components/navbar';
import Footer from './components/footer';
import ScrollProgress from './components/scroll-progress';
import { projectCount } from './data/projects';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative flex min-h-[86svh] items-center overflow-hidden pt-[72px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid grid-fade absolute inset-0 opacity-50" />
          <div className="absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgb(var(--acid)/0.11),transparent_65%)]" />
        </div>

        <div className="container-x w-full py-20 sm:py-28">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-ultra text-muted">
            <span className="text-accent">Error / 404</span>
            <span className="h-px w-8 bg-line/20" />
            <span>Lost in the void</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-[clamp(3.2rem,9vw,7.5rem)] font-semibold leading-[0.86] tracking-tightest">
            This page
            <br />
            <span className="font-display font-normal italic text-accent">doesn&apos;t exist.</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            Maybe it was moved, renamed, or never built. Either way, the good stuff is one click
            away.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-acid px-6 text-sm font-semibold text-black transition-colors hover:bg-acid/90"
            >
              <ArrowLeft size={16} /> Back home
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line/20 px-6 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
            >
              Explore {projectCount} projects <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
