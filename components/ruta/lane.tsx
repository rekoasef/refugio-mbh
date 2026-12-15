"use client";

import { useEffect, useRef } from "react";

/**
 * The road's center line down the left edge of the page, painted as the
 * visitor drives (scrolls). Fully painted without JS or with reduced motion.
 */
export function Lane({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      // the paint reaches about three quarters down the screen, so the line is seen being drawn;
      // the dashes keep their geometry because the line is uncovered, not stretched
      const r = el.getBoundingClientRect();
      const tip = Math.max(0, Math.min(r.height, window.innerHeight * 0.74 - r.top));
      el.style.clipPath = `inset(0 0 ${(r.height - tip).toFixed(1)}px 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className={`r-lane ${className}`} aria-hidden />;
}
