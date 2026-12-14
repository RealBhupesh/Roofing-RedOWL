"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays its children's entrance once, when they scroll into view. Elements marked .step rise in order of --n.
 * Everything is visible without JavaScript, with reduced motion, or if already on screen when the page loads
 * (unless `onLoad` asks for the entrance then too).
 */
export function Play({ children, className = "", onLoad = false }: { children: ReactNode; className?: string; onLoad?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!onLoad && el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.play = "armed";
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.play = "run";
      seen.disconnect();
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, [onLoad]);
  return <div ref={root} className={className}>{children}</div>;
}
