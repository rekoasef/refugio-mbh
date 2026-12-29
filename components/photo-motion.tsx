"use client";

import { useEffect } from "react";

/**
 * Lets every [data-photo] below the fold open as it enters the screen (styles
 * in app/marca/motion.css). Photos are only hidden from here, so without JS or
 * with reduced motion they are simply visible.
 */
export function PhotoMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          // photos in a row open one after another, left to right
          el.style.transitionDelay = `${Math.round(Math.max(0, e.boundingClientRect.left / window.innerWidth) * 260)}ms`;
          el.dataset.photo = "open";
          io.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-photo]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    for (const el of waiting) {
      el.dataset.photo = "waiting";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of waiting) el.dataset.photo = "";
    };
  }, []);

  return null;
}
