"use client";

import { useEffect, useRef } from "react";

/*
 * Fireflies over the night section: a few warm points that drift, blink and
 * fade back to dark, and drift toward the pointer when it is near. Runs only
 * while on screen; reduced motion shows nothing.
 */
export function Fireflies({ count = 34, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flies = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: h * (0.25 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 0.9,
      r: 1.2 + Math.random() * 1.6,
      seed: i,
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= w && pointer.y <= h;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    let raf = 0;
    let running = false;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flies) {
        // wander
        f.vx += Math.sin(now * 0.0004 * f.speed + f.seed) * 0.006 * dt;
        f.vy += Math.cos(now * 0.0005 * f.speed + f.seed * 1.7) * 0.006 * dt;
        // gather toward the pointer, softly
        if (pointer.active) {
          const dx = pointer.x - f.x;
          const dy = pointer.y - f.y;
          const d = Math.hypot(dx, dy);
          if (d < 260 && d > 24) {
            f.vx += (dx / d) * 0.022 * dt;
            f.vy += (dy / d) * 0.022 * dt;
          }
        }
        f.vx *= 0.985;
        f.vy *= 0.985;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        if (f.y < h * 0.1) f.vy += 0.02;
        if (f.y > h + 10) f.y = h * 0.3;

        // blink: long dark, short glow, then fade back
        const b = Math.max(0, Math.sin(now * 0.0012 * f.speed + f.phase));
        const glow = Math.pow(b, 3);
        if (glow < 0.02) continue;
        const rad = f.r * 7;
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
        g.addColorStop(0, `rgba(255, 226, 150, ${0.95 * glow})`);
        g.addColorStop(0.25, `rgba(232, 196, 110, ${0.45 * glow})`);
        g.addColorStop(1, "rgba(232, 196, 110, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [count]);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden />;
}
