"use client";

import { useEffect, useRef } from "react";

/**
 * Schematic route map, not to scale: the Paraná, the Ruta 9 between Rosario
 * and Buenos Aires, and the dirt stretch to El Paraíso. The route draws itself
 * as the map scrolls through the viewport.
 */
export function RouteMap() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55 + r.height * 0.4)));
      svg.style.setProperty("--p", p.toFixed(3));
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
    <svg
      ref={ref}
      viewBox="0 0 640 480"
      role="img"
      aria-labelledby="mapa-titulo mapa-desc"
      className="f-map h-auto w-full"
    >
      <title id="mapa-titulo">Mapa esquemático de cómo llegar</title>
      <desc id="mapa-desc">
        Por la Ruta 9: a una hora de Rosario y a dos de Buenos Aires. Desde la ruta, los últimos 5
        kilómetros son de tierra hasta El Paraíso, a orillas del Paraná. Esquema sin escala.
      </desc>
      <defs>
        <pattern id="dots-rio" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.25" fill="#0c4a3c" fillOpacity="0.35" />
        </pattern>
      </defs>

      {/* the islands and the river, in green ink */}
      <path d="M-20 40 C 120 70, 200 30, 320 90 S 520 150, 660 250 L 660 120 C 540 40, 420 10, 300 0 L -20 0 Z" fill="url(#dots-rio)" />
      <path
        id="mapa-rio"
        className="f-river-band"
        d="M-20 70 C 120 100, 210 62, 320 118 S 520 182, 660 282"
        fill="none"
        stroke="#0c4a3c"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <text className="f-river" fill="#e9ece4" fontSize="19" dominantBaseline="central" style={{ fontFamily: "var(--font-caprasimo)" }}>
        <textPath href="#mapa-rio" startOffset="66%" textAnchor="middle">
          Río Paraná
        </textPath>
      </text>

      {/* Ruta 9 */}
      <path id="ruta" d="M40 190 C 160 220, 250 210, 330 262 S 500 360, 610 430" fill="none" stroke="#14211c" strokeOpacity="0.18" strokeWidth="10" strokeLinecap="round" />
      <path
        className="f-route"
        pathLength={1}
        d="M40 190 C 160 220, 250 210, 330 262 S 500 360, 610 430"
        fill="none"
        stroke="#ec5f24"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* dirt stretch to El Paraíso */}
      <path d="M232 214 C 236 190, 240 168, 246 140" fill="none" stroke="#ec5f24" strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />

      {/* route shield */}
      <g transform="translate(372 300)">
        <path d="M0 0 h40 v26 c0 10 -10 16 -20 20 c-10 -4 -20 -10 -20 -20 Z" fill="#fbfbf7" stroke="#14211c" strokeWidth="2.5" />
        <text x="20" y="27" textAnchor="middle" fontSize="20" fontWeight="800" fill="#14211c" style={{ fontFamily: "var(--font-archivo)" }}>
          9
        </text>
      </g>

      {/* places */}
      <g style={{ fontFamily: "var(--font-archivo)" }}>
        <circle cx="40" cy="190" r="9" fill="#14211c" />
        <text x="26" y="232" fontSize="22" fontWeight="800" fill="#14211c" className="f-big">Rosario</text>
        <text className="f-sm" x="26" y="256" fontSize="18" fill="#14211c">1 h en auto</text>

        <circle cx="610" cy="430" r="9" fill="#14211c" />
        <text x="590" y="380" textAnchor="end" fontSize="22" fontWeight="800" fill="#14211c" className="f-big">Buenos Aires</text>
        <text className="f-sm" x="590" y="404" textAnchor="end" fontSize="18" fill="#14211c">2 h en auto</text>

        <text className="f-sm" x="262" y="200" fontSize="17" fontWeight="700" fill="#ec5f24">5 km de tierra</text>
      </g>

      {/* the pin: Refugio MBH */}
      <g transform="translate(246 132)">
        <circle r="22" fill="#ec5f24" />
        <circle r="8" fill="#fbfbf7" />
        <text x="-32" y="4" textAnchor="end" fontSize="26" fill="#14211c" className="f-big f-pin" style={{ fontFamily: "var(--font-caprasimo)" }}>
          Refugio MBH
        </text>
        <text className="f-sm" x="-32" y="28" textAnchor="end" fontSize="15" fontWeight="700" fill="#14211c" style={{ fontFamily: "var(--font-archivo)" }}>
          EL PARAÍSO · RAMALLO
        </text>
      </g>
    </svg>
  );
}
