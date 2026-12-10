"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";

/*
 * The walk to the river (ref. 3): a hand-drawn line measured from the page
 * itself. Descendants mark where it passes:
 *   data-river="gap"     runs down the gutter between the first two visible children
 *   data-river="f:0.82"  runs down at that fraction of the element's width
 *   data-river="end"     the line finishes just above this element
 * data-river-min="1024" limits an anchor to wide screens. Below 768px the
 * line keeps to the left margin so it never runs under body text.
 */

type Pt = [number, number];

// deterministic jitter so the stroke wobbles like ink, not like a spline
function jitter(i: number, amp: number) {
  const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return (s - Math.floor(s) - 0.5) * 2 * amp;
}

function catmullRom(pts: Pt[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** a vertical run that meanders like ink: alternating sway, uneven amplitude */
function run(x: number, y0: number, y1: number, seed: number, amp = 3, step = 110): Pt[] {
  const n = Math.max(1, Math.round((y1 - y0) / step));
  const out: Pt[] = [];
  for (let k = 0; k <= n; k++) {
    const y = y0 + ((y1 - y0) * k) / n;
    const edge = k === 0 || k === n;
    const sway = Math.sin(k * 1.7 + seed) * amp * (0.55 + 0.45 * Math.abs(jitter(seed + k, 1)));
    out.push([x + (edge ? 0 : sway), y + (edge ? 0 : jitter(seed * 3 + k, step * 0.12))]);
  }
  return out;
}

function measure(root: HTMLElement): { d: string; w: number; h: number } {
  const box = root.getBoundingClientRect();
  const w = box.width;
  const h = box.height;
  const vw = window.innerWidth;
  const anchors = Array.from(root.querySelectorAll<HTMLElement>("[data-river]")).filter((el) => {
    const min = Number(el.dataset.riverMin ?? 0);
    return vw >= min && el.getClientRects().length > 0;
  });
  const endEl = anchors.find((a) => a.dataset.river === "end");
  const endRect = endEl?.getBoundingClientRect();

  // Narrow screens: keep to the left margin
  if (vw < 768) {
    const x = 10;
    const yEnd = endRect ? endRect.top - box.top - 22 : h - 40;
    const pts = run(x, 0, yEnd, 3, 6.5, 70);
    if (endRect) pts.push([endRect.left - box.left + 30, endRect.top - box.top - 8]);
    return { d: catmullRom(pts), w, h };
  }

  const pts: Pt[] = [];
  anchors.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const top = r.top - box.top;
    const bottom = r.bottom - box.top;
    const mode = el.dataset.river ?? "";
    if (mode === "end") {
      const x = r.left - box.left + r.width * 0.16;
      const prev = pts[pts.length - 1];
      if (prev) pts.push([prev[0] - 30, prev[1] + (top - prev[1]) * 0.3], [(prev[0] + x) / 2, (prev[1] + top) * 0.5 + top * 0.1 - prev[1] * 0.1]);
      pts.push([x, top - 16]);
      return;
    }
    let x = r.left - box.left + r.width / 2;
    let amp = 3;
    if (mode === "margin") {
      // walk down the right margin beside the land, with room to meander
      const contentRight = r.right - parseFloat(getComputedStyle(el).paddingRight);
      const room = vw - contentRight;
      x = contentRight + room / 2 - box.left;
      amp = Math.max(3, Math.min(20, room / 2 - 8));
    } else if (mode.startsWith("f:")) {
      x = r.left - box.left + r.width * Number(mode.slice(2));
    } else if (mode === "gap") {
      const kids = Array.from(el.children)
        .filter((c) => c.getClientRects().length > 0)
        .map((c) => c.getBoundingClientRect())
        .sort((a, b) => a.left - b.left);
      if (kids.length >= 2) {
        x = (kids[0].right + kids[1].left) / 2 - box.left;
        amp = Math.max(2, Math.min(14, (kids[1].left - kids[0].right) / 2 - 8));
      }
    }
    const seg = run(x, top, bottom, i * 17, amp);
    // a loose swing between runs, like the pen drifting across the page
    if (pts.length) {
      const prev = pts[pts.length - 1];
      const midY = (prev[1] + seg[0][1]) / 2;
      const dx = x - prev[0];
      const overshoot = Math.abs(dx) < 40 ? 0 : Math.sign(dx) * (24 + Math.abs(jitter(i * 31, 18)));
      pts.push([(prev[0] + x) / 2 + overshoot, midY]);
    }
    pts.push(...seg);
  });
  const clamped = pts.map(([x, y]) => [Math.min(w - 14, Math.max(14, x)), y] as Pt);
  return { d: catmullRom(clamped), w, h };
}

export function RiverLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [geom, setGeom] = useState<{ d: string; w: number; h: number } | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 95%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 30, mass: 0.4 });
  const full = useMotionValue(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setGeom(measure(el)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      {children}
      {geom && (
        <svg
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10"
          width={geom.w}
          height={geom.h}
          viewBox={`0 0 ${geom.w} ${geom.h}`}
          fill="none"
        >
          {/* the whole route, faint, so it reads before it is walked */}
          <path
            d={geom.d}
            stroke="var(--color-bronce)"
            strokeOpacity={0.38}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          <motion.path
            d={geom.d}
            stroke="var(--color-bronce-claro)"
            strokeWidth={2}
            strokeLinecap="round"
            style={{ pathLength: reduce ? full : progress }}
          />
        </svg>
      )}
    </div>
  );
}
