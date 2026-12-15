"use client";

import { useEffect, useRef } from "react";

/*
 * A eucalyptus branch drawn in brass line that grows in from a margin,
 * leaving the middle of the section as a clearing. Leaves are long and
 * sickle-shaped, set alternately along the stem. Drawn once, by stroke,
 * when the section enters the view; fully drawn without JS or with reduced
 * motion.
 */

type Pt = { x: number; y: number };

function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

// deterministic variation
function rnd(i: number) {
  const s = Math.sin(i * 91.7 + 17.3) * 43758.5453;
  return s - Math.floor(s);
}

type Branch = { p0: Pt; p1: Pt; p2: Pt; p3: Pt; leaves: number; from: number; to: number; len: number; nuts: number[] };

const W = 320;
const H = 900;

const branches: Branch[] = [
  // main stem: from the top edge, sweeping down along the margin
  { p0: { x: 300, y: -10 }, p1: { x: 210, y: 150 }, p2: { x: 70, y: 260 }, p3: { x: 40, y: 600 }, leaves: 11, from: 0.08, to: 0.97, len: 122, nuts: [0.42, 0.78] },
  // a lower twig reaching back toward the clearing
  { p0: { x: 64, y: 400 }, p1: { x: 120, y: 470 }, p2: { x: 190, y: 520 }, p3: { x: 250, y: 610 }, leaves: 6, from: 0.18, to: 1, len: 104, nuts: [0.55] },
  // a short twig near the top
  { p0: { x: 205, y: 120 }, p1: { x: 235, y: 165 }, p2: { x: 270, y: 190 }, p3: { x: 312, y: 215 }, leaves: 4, from: 0.25, to: 1, len: 92, nuts: [] },
];

/** Adult eucalyptus leaf: long, narrow, sickle-curved, hanging from a short stalk. */
function leafPath(at: Pt, angle: number, len: number, bend: number) {
  const w = len * 0.085;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const tx = (x: number, y: number) => `${(at.x + x * c - y * s).toFixed(1)} ${(at.y + x * s + y * c).toFixed(1)}`;
  const stalk = len * 0.08;
  return (
    `M ${tx(0, 0)} L ${tx(stalk, 0)} ` +
    `C ${tx(len * 0.35, -w * 1.5)}, ${tx(len * 0.78, -w * 0.4 + bend * w)}, ${tx(len, bend * w * 2.6)} ` +
    `C ${tx(len * 0.74, w * 1.3 + bend * w)}, ${tx(len * 0.32, w * 1.4)}, ${tx(stalk, 0)}`
  );
}

/** A cluster of gumnuts on a short stalk: three small cups. */
function gumnuts(at: Pt) {
  const d: string[] = [];
  const end = { x: at.x + 4, y: at.y + 18 };
  d.push(`M ${at.x} ${at.y} Q ${at.x + 6} ${at.y + 8}, ${end.x} ${end.y}`);
  const cups = [
    { x: end.x - 7, y: end.y + 7 },
    { x: end.x + 1, y: end.y + 10 },
    { x: end.x + 9, y: end.y + 6 },
  ];
  for (const k of cups) {
    d.push(`M ${end.x} ${end.y} L ${k.x} ${k.y - 3}`);
    // cup: a rounded capsule open at the bottom
    d.push(`M ${k.x - 3.6} ${k.y - 3} C ${k.x - 4} ${k.y + 4}, ${k.x + 4} ${k.y + 4}, ${k.x + 3.6} ${k.y - 3} Z`);
  }
  return d;
}

function build() {
  const stems: string[] = [];
  const leaves: { d: string; delay: number }[] = [];
  const nuts: { d: string; delay: number }[] = [];
  let k = 0;
  branches.forEach((b, bi) => {
    stems.push(`M ${b.p0.x} ${b.p0.y} C ${b.p1.x} ${b.p1.y}, ${b.p2.x} ${b.p2.y}, ${b.p3.x} ${b.p3.y}`);
    for (let i = 0; i < b.leaves; i++) {
      const t = b.from + ((b.to - b.from) * i) / Math.max(1, b.leaves - 1);
      const p = bez(b.p0, b.p1, b.p2, b.p3, t);
      const q = bez(b.p0, b.p1, b.p2, b.p3, Math.min(1, t + 0.01));
      const tangent = Math.atan2(q.y - p.y, q.x - p.x);
      const side = i % 2 === 0 ? 1 : -1;
      // eucalyptus leaves hang: pull every leaf toward straight down
      const off = tangent + side * (0.5 + rnd(k) * 0.3);
      const angle = off * 0.35 + (Math.PI / 2) * 0.65 + (rnd(k + 3) - 0.5) * 0.25;
      const len = b.len * (0.8 + rnd(k + 7) * 0.35);
      const bend = side * (0.6 + rnd(k + 11) * 0.5);
      leaves.push({ d: leafPath(p, angle, len, bend), delay: bi * 0.25 + t * 1.3 });
      k++;
    }
    for (const t of b.nuts) {
      const p = bez(b.p0, b.p1, b.p2, b.p3, t);
      for (const d of gumnuts(p)) nuts.push({ d, delay: bi * 0.25 + t * 1.3 + 0.4 });
    }
  });
  return { stems, leaves, nuts };
}

const shape = build();

export function EucalyptusBorder({
  side = "left",
  className = "",
}: {
  side?: "left" | "right";
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.grown = "false";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // next frame, so the ungrown state paints first
          requestAnimationFrame(() => {
            el.dataset.grown = "true";
          });
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMinYMin meet"
      data-grown="true"
      className={`euc pointer-events-none ${side === "right" ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {shape.stems.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            strokeWidth={i === 0 ? 2.2 : 1.6}
            className="euc-stem"
            style={{ transitionDelay: `${i * 0.25}s` }}
          />
        ))}
        {shape.nuts.map((n, i) => (
          <path key={`n${i}`} d={n.d} pathLength={1} strokeWidth={1.2} className="euc-stem" style={{ transitionDelay: `${n.delay}s` }} />
        ))}
        {shape.leaves.map((l, i) => (
          <path
            key={i}
            d={l.d}
            pathLength={1}
            strokeWidth={1.3}
            fill="currentColor"
            className="euc-leaf"
            style={{ transitionDelay: `${l.delay}s, ${l.delay + 0.6}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
