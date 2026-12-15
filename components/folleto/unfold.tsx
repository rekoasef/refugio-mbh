"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The inside spread of the brochure: on wide screens its side panels start
 * folded over the middle one and open once, when the spread scrolls into view.
 * Content is never hidden before JS runs, and reduced motion skips the fold.
 */
export function Unfold({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"open" | "folded">("open");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    setState("folded");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("open");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-state={state} className={`f-unfold ${className}`}>
      {children}
    </div>
  );
}
