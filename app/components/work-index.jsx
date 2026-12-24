'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getProjectCategory } from '../data/projects';

export default function WorkIndex({ projects }) {
  const wrapRef = useRef(null);
  const previewRef = useRef(null);
  const frameRef = useRef(0);
  const pendingRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(
    () => () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    },
    []
  );

  function applyPreview(clientX, clientY) {
    const wrap = wrapRef.current;
    const preview = previewRef.current;
    if (!wrap || !preview) return;
    const rect = wrap.getBoundingClientRect();
    if (!rect.width) return;
    const rawX = clientX - rect.left;
    const viewportX = Math.max(177, Math.min(window.innerWidth - 177, clientX));
    const viewportY = Math.max(122, Math.min(window.innerHeight - 122, clientY));
    const x = Math.max(170, Math.min(rect.width - 170, viewportX - rect.left));
    const y = Math.max(130, Math.min(rect.height - 130, viewportY - rect.top));
    const tilt = ((rawX / rect.width) - 0.5) * 5;
    preview.style.left = `${x}px`;
    preview.style.top = `${y}px`;
    preview.style.transform = `translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg)`;
  }

  // Throttle cursor-following writes to one per animation frame.
  function schedulePreview(clientX, clientY) {
    pendingRef.current = { clientX, clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const point = pendingRef.current;
      if (point) applyPreview(point.clientX, point.clientY);
    });
  }

  function handleEnter(index, event) {
    setActive(index);
    if (event) {
      applyPreview(event.clientX, event.clientY);
      pendingRef.current = { clientX: event.clientX, clientY: event.clientY };
    }
  }

  function handleFocus(index) {
    setActive(index);
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    applyPreview(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  return (
    <div
      ref={wrapRef}
      className="relative mt-4"
      onMouseMove={(event) => schedulePreview(event.clientX, event.clientY)}
      onMouseLeave={() => setActive(null)}
    >
      <div className="border-b border-line/10" />

      {projects.map((project, index) => (
        <Link
          key={project.id}
          href={`/projects#${project.id}`}
          onMouseEnter={(event) => handleEnter(index, event)}
          onFocus={() => handleFocus(index)}
          onBlur={() => setActive(null)}
          aria-label={`${project.name} — view project`}
          className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line/10 py-6 sm:gap-6 sm:py-8"
        >
          <span className="self-start pt-2 font-mono text-[10px] text-muted sm:text-[11px]">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="min-w-0">
            <h3 className="text-xl font-medium leading-tight tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-3xl lg:text-[2.1rem]">
              {project.name}
            </h3>
            <p className="mt-1.5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:block">
              {getProjectCategory(project)} · {project.stack.slice(0, 3).join(' / ')}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-line/10 bg-elevated lg:hidden">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </span>
            <span className="hidden rounded-full border border-line/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted md:inline-flex">
              {getProjectCategory(project)}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-ink transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-black">
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </Link>
      ))}

      <div
        ref={previewRef}
        aria-hidden
        className="work-preview pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
        style={{ opacity: active !== null ? 1 : 0 }}
      >
        <div
          key={active ?? 'empty'}
          className="animate-panel-in relative h-[220px] w-[330px] overflow-hidden rounded-2xl border border-line/20 bg-elevated shadow-2xl shadow-black/20"
        >
          {active !== null ? (
            <>
              <Image
                src={projects[active].image}
                alt=""
                fill
                sizes="330px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white">
                {getProjectCategory(projects[active])}
              </span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
