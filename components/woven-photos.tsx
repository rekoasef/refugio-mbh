"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/*
 * Two overlapping photos that travel at different speeds, tied together by one
 * organic line that draws itself on scroll. The line is cut in three strands so
 * it can weave: behind the first photo, over the second, behind it again. The
 * cuts sit in open space, where the photos never reach while they move.
 */
const STRANDS = {
  behindFirst: "M40 40C150 -50 350 -70 384 40C394 74 386 100 366 124",
  overSecond: "M366 124C318 182 236 232 176 306C126 368 34 372 24 446C20 476 30 498 50 512",
  behindSecond: "M50 512C110 552 190 470 270 500C340 526 380 560 470 540C640 500 820 560 1100 520",
};

function Strand({ d, progress, className }: { d: string; progress: MotionValue<number>; className: string }) {
  // a round cap would leave a dot before the strand starts
  const opacity = useTransform(progress, (v) => (v > 0.002 ? 1 : 0));
  return (
    <svg viewBox="0 0 400 540" className={`pointer-events-none absolute inset-0 size-full overflow-visible ${className}`} fill="none" aria-hidden>
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        style={{ pathLength: progress, opacity }}
      />
    </svg>
  );
}

export function WovenPhotos({ first, second, className = "" }: { first: ReactNode; second: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const slow = useTransform(p, [0, 1], still ? ["0%", "0%"] : ["7%", "-7%"]);
  const fast = useTransform(p, [0, 1], still ? ["0%", "0%"] : ["20%", "-20%"]);
  const a = useTransform(p, still ? [0, 0.001] : [0.16, 0.34], still ? [1, 1] : [0, 1]);
  const b = useTransform(p, still ? [0, 0.001] : [0.34, 0.54], still ? [1, 1] : [0, 1]);
  const c = useTransform(p, still ? [0, 0.001] : [0.54, 0.72], still ? [1, 1] : [0, 1]);

  return (
    <div ref={ref} className={`relative isolate aspect-[400/540] ${className}`}>
      <Strand d={STRANDS.behindFirst} progress={a} className="z-0" />
      <Strand d={STRANDS.behindSecond} progress={c} className="z-0" />
      <motion.div style={{ y: slow }} className="absolute left-0 top-0 z-10 w-[58%]">
        {first}
      </motion.div>
      <motion.div style={{ y: fast }} className="absolute right-0 top-[37%] z-20 w-[58%] transition-shadow duration-1000 has-[[data-photo=waiting]]:shadow-none shadow-[0_18px_50px_-18px_rgb(46_30_14/0.55)]">
        {second}
      </motion.div>
      <Strand d={STRANDS.overSecond} progress={b} className="z-30" />
    </div>
  );
}
