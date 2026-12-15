"use client";

import { useEffect, useState } from "react";

type Reading = { value: string; unit: "km" | "m"; label: string };

function Drum({ ch }: { ch: string }) {
  if (!/\d/.test(ch)) return <span className="inline-block w-[0.32em] text-center">{ch}</span>;
  const d = Number(ch);
  return (
    <span className="r-drum w-[0.62em]" aria-hidden>
      <span style={{ transform: `translateY(-${d}em)` }}>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * The page's dashboard: counts the real distance left as the visitor scrolls,
 * 5 km of dirt road down to the gate, then 200 m on foot to the river.
 * Markers are the sections with ids "tierra", "tranquera" and "rio".
 */
export function Odometer() {
  const [r, setR] = useState<Reading>({ value: "5,0", unit: "km", label: "Camino de tierra" });
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const a = document.getElementById("tierra");
    const b = document.getElementById("tranquera");
    const c = document.getElementById("rio");
    if (!a || !b || !c) return;
    let raf = 0;
    const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.55;
      const A = top(a), B = top(b), C = top(c);
      const riverEnd = C + c.offsetHeight;
      // on the road from the hero to the river; parked after that
      setShown(window.scrollY > window.innerHeight * 0.45 && probe < riverEnd);
      if (probe < A) {
        setR({ value: "5,0", unit: "km", label: "Salida a El Paraíso" });
      } else if (probe < B) {
        const km = 5 * (1 - (probe - A) / (B - A));
        setR({ value: Math.max(0, km).toFixed(1).replace(".", ","), unit: "km", label: "Camino de tierra" });
      } else if (probe < C) {
        const m = 200 * (1 - (probe - B) / (C - B));
        const v = Math.max(0, Math.round(m / 10) * 10);
        setR({ value: String(v).padStart(3, "0"), unit: "m", label: "A pie hasta el Paraná" });
      } else {
        setR({ value: "000", unit: "m", label: "Llegaste al río" });
      }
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

  return (
    <div
      className={
        "fixed bottom-[60px] left-3 z-[60] flex items-center gap-3 rounded-[12px] border border-white/10 bg-[#0e0f0f]/92 py-2 pl-2 pr-3.5 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur transition-[opacity,transform] duration-500 ease-out-expo sm:bottom-4 sm:left-4 " +
        (shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")
      }
      aria-hidden={!shown}
    >
      <div className="flex items-baseline rounded-[7px] bg-black px-2.5 py-1.5 font-[800] text-[1.55rem] leading-none text-vial-blanco shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
        {r.value.split("").map((ch, i) => (
          <Drum key={i} ch={ch} />
        ))}
        <span className="ml-1.5 text-[0.85rem] font-bold text-vial-amarillo">{r.unit}</span>
      </div>
      <p className="r-plate max-w-[13ch] leading-tight text-white/75" aria-live="off">
        {r.label}
      </p>
      <span className="sr-only">
        {r.value} {r.unit}. {r.label}
      </span>
    </div>
  );
}
