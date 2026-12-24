'use client';

import { useRef } from 'react';

export default function Magnetic({ children, strength = 14, className = '' }) {
  const ref = useRef(null);
  const reducedRef = useRef(null);

  if (reducedRef.current === null && typeof window !== 'undefined') {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function handleMove(event) {
    const el = ref.current;
    if (!el || reducedRef.current) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    el.style.transform = `translate3d(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px, 0)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  }

  return (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block transition-transform duration-300 ease-smooth ${className}`}
    >
      {children}
    </span>
  );
}
