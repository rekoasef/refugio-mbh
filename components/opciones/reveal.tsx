"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

/*
 * Entrances for the two options. Content is visible in the server HTML; only
 * elements that start below the fold are set pending on mount and come in
 * when they reach the view. Reduced motion: nothing is ever hidden.
 *   kind="rise"   fades up out of a soft blur
 *   kind="frame"  a photo frame opens from an inset clip to its full edge
 */
export function Reveal({
  as,
  kind = "rise",
  delay = 0,
  className = "",
  style,
  children,
}: {
  as?: ElementType;
  kind?: "rise" | "frame";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const Tag = as ?? "div";
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // already on screen at load: leave it as it is, no flash
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.rvState = "pending";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        requestAnimationFrame(() => {
          el.dataset.rvState = "in";
        });
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-rv={kind}
      className={className}
      style={{ ...style, ["--rv-delay" as string]: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
