/**
 * The brochure's own pictograms: solid, chunky shapes on a 48 grid with 4.5
 * rounded strokes where a line is needed, like the signs on a tourist map.
 * They take the ink of their disc through currentColor.
 */

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 4.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const glyphs = {
  /** a tree on its ground: the hectárea */
  arbol: (
    <>
      <circle cx="24" cy="16" r="11" />
      <circle cx="14.5" cy="23.5" r="7.5" />
      <circle cx="33.5" cy="23.5" r="7.5" />
      <rect x="21.5" y="22" width="5" height="19" rx="2" />
      <rect x="9" y="39" width="30" height="4" rx="2" />
    </>
  ),
  /** a swimmer over the water */
  pileta: (
    <>
      <circle cx="32" cy="12" r="4.75" />
      <path d="M11 24 L21 18.5 L29.5 24.5" {...line} />
      <path d="M6 32 q4.5 -4.5 9 0 t9 0 t9 0 t9 0" {...line} />
      <path d="M6 40.5 q4.5 -4.5 9 0 t9 0 t9 0 t9 0" {...line} />
    </>
  ),
  /** a flame with its hot core cut out */
  fuego: (
    <path
      fillRule="evenodd"
      d="M24 4 C 27.5 12, 36.5 16.5, 36.5 28.5 C 36.5 36, 31 42.5, 24 42.5 C 17 42.5, 11.5 36, 11.5 28.5 C 11.5 22.5, 14.5 18.5, 18 15.5 C 18 20.5, 20 23.5, 23 24.5 C 21 17.5, 21 10.5, 24 4 Z M24 27 C 26.2 30.4, 29 32.4, 29 35.2 C 29 37.9, 26.8 39.5, 24 39.5 C 21.2 39.5, 19 37.9, 19 35.2 C 19 32.2, 21.9 30.2, 24 27 Z"
    />
  ),
  /** a paw: one pad, four toes */
  pata: (
    <>
      <path d="M24 24.5 C 30.5 24.5, 35.5 31, 35.5 35.5 C 35.5 39.8, 31.8 41.4, 28.6 40.3 C 26.6 39.6, 25.6 39, 24 39 C 22.4 39, 21.4 39.6, 19.4 40.3 C 16.2 41.4, 12.5 39.8, 12.5 35.5 C 12.5 31, 17.5 24.5, 24 24.5 Z" />
      <ellipse cx="11.5" cy="21.5" rx="3.8" ry="4.8" transform="rotate(-22 11.5 21.5)" />
      <ellipse cx="19" cy="12.5" rx="4.1" ry="5.2" transform="rotate(-6 19 12.5)" />
      <ellipse cx="29" cy="12.5" rx="4.1" ry="5.2" transform="rotate(6 29 12.5)" />
      <ellipse cx="36.5" cy="21.5" rx="3.8" ry="4.8" transform="rotate(22 36.5 21.5)" />
    </>
  ),
  /** two people */
  personas: (
    <>
      <circle cx="14" cy="12" r="5.5" />
      <circle cx="34" cy="12" r="5.5" />
      <path d="M6 41 V31 a8 8 0 0 1 16 0 V41 Z" />
      <path d="M26 41 V31 a8 8 0 0 1 16 0 V41 Z" />
    </>
  ),
  /** the signal: a dot and three arcs */
  senal: (
    <>
      <circle cx="24" cy="37.5" r="3.75" />
      <path d="M17.6 30.6 A9 9 0 0 1 30.4 30.6" {...line} />
      <path d="M12 25 A17 17 0 0 1 36 25" {...line} />
      <path d="M6.3 19.3 A25 25 0 0 1 41.7 19.3" {...line} />
    </>
  ),
  /** a bed with its pillow */
  cama: (
    <>
      <rect x="5" y="9" width="5.5" height="32" rx="2.5" />
      <rect x="13" y="18.5" width="11" height="6.5" rx="3.25" />
      <rect x="5" y="27" width="38" height="8" rx="2.5" />
      <rect x="37.5" y="33" width="5.5" height="8" rx="2" />
    </>
  ),
  /** a crib: posts, rails and bars */
  cuna: (
    <>
      <rect x="6" y="7" width="4.5" height="35" rx="2.25" />
      <rect x="37.5" y="7" width="4.5" height="35" rx="2.25" />
      <rect x="6" y="11" width="36" height="4.5" rx="2.25" />
      <rect x="6" y="31" width="36" height="4.5" rx="2.25" />
      <rect x="14" y="15" width="3" height="16" />
      <rect x="20.3" y="15" width="3" height="16" />
      <rect x="26.7" y="15" width="3" height="16" />
      <rect x="33" y="15" width="3" height="16" />
    </>
  ),
  /** two beamed notes: the quincho's music */
  musica: (
    <>
      <ellipse cx="14.5" cy="35.5" rx="6.2" ry="4.6" transform="rotate(-20 14.5 35.5)" />
      <ellipse cx="33" cy="31.5" rx="6.2" ry="4.6" transform="rotate(-20 33 31.5)" />
      <rect x="18.2" y="11" width="4.2" height="25" rx="1.5" />
      <rect x="36.7" y="7" width="4.2" height="25" rx="1.5" />
      <path d="M18.2 11 L40.9 7 L40.9 13.5 L18.2 17.5 Z" />
    </>
  ),
  /** a barbell with its plates */
  pesas: (
    <>
      <rect x="6" y="22" width="36" height="4" rx="2" />
      <rect x="10.5" y="12" width="6.5" height="24" rx="2.5" />
      <rect x="31" y="12" width="6.5" height="24" rx="2.5" />
      <rect x="4" y="16.5" width="4.5" height="15" rx="2" />
      <rect x="39.5" y="16.5" width="4.5" height="15" rx="2" />
    </>
  ),
  /** a car seen from the front: the road in */
  auto: (
    <>
      <path
        fillRule="evenodd"
        d="M12.5 21 L16.4 12.2 C 17 10.8, 18.3 10, 19.8 10 H28.2 C 29.7 10, 31 10.8, 31.6 12.2 L35.5 21 H38 C 40.2 21, 42 22.8, 42 25 V33 C 42 34.1, 41.1 35, 40 35 H8 C 6.9 35, 6 34.1, 6 33 V25 C 6 22.8, 7.8 21, 10 21 Z M17.5 20 L20.2 14 H27.8 L30.5 20 Z M14 25.5 a2.75 2.75 0 1 0 0.01 0 Z M34 25.5 a2.75 2.75 0 1 0 0.01 0 Z M20 29 H28 V31.5 H20 Z"
      />
      <rect x="9" y="34" width="7" height="7" rx="2" />
      <rect x="32" y="34" width="7" height="7" rx="2" />
    </>
  ),
  /** a drop of water, with its shine cut out */
  gota: (
    <path
      fillRule="evenodd"
      d="M24 4.5 C 24 4.5, 37.5 19, 37.5 28.5 C 37.5 36, 31.5 42, 24 42 C 16.5 42, 10.5 36, 10.5 28.5 C 10.5 19, 24 4.5, 24 4.5 Z M17 28.5 a2 2 0 0 1 4 0 C 21 31.5, 22.6 33.7, 25 34.6 a2 2 0 0 1 -1.4 3.75 C 19.6 36.9, 17 33.1, 17 28.5 Z"
    />
  ),
  /** a mosquito: body, wings, legs and the sting */
  mosquito: (
    <>
      <ellipse cx="28" cy="27.5" rx="12.5" ry="5.2" transform="rotate(38 28 27.5)" />
      <circle cx="15.5" cy="17" r="5" />
      <ellipse cx="25" cy="13" rx="9.5" ry="4.6" transform="rotate(-48 25 13)" />
      <ellipse cx="34.5" cy="17.5" rx="9.5" ry="4.6" transform="rotate(-16 34.5 17.5)" />
      <path d="M12.5 13.5 L5.5 6.5" {...line} strokeWidth={3.5} />
      <path d="M20 25 L14.5 33 L12.5 41" {...line} strokeWidth={3.5} />
      <path d="M25.5 29.5 L23.5 37 L23 42.5" {...line} strokeWidth={3.5} />
      <path d="M31 33 L32.5 39.5 L35.5 43" {...line} strokeWidth={3.5} />
    </>
  ),
  /** a striped towel with its fringe, hanging from a bar on two brackets */
  toalla: (
    <>
      <rect x="4" y="7.5" width="40" height="3.5" rx="1.75" />
      <circle cx="5.5" cy="9.25" r="3.25" />
      <circle cx="42.5" cy="9.25" r="3.25" />
      <path fillRule="evenodd" d="M12.5 11 H35.5 V36 H12.5 Z M12.5 27 H35.5 V29.5 H12.5 Z" />
      <rect x="13" y="37.5" width="3" height="5.5" rx="1.5" />
      <rect x="17.75" y="37.5" width="3" height="5.5" rx="1.5" />
      <rect x="22.5" y="37.5" width="3" height="5.5" rx="1.5" />
      <rect x="27.25" y="37.5" width="3" height="5.5" rx="1.5" />
      <rect x="32" y="37.5" width="3" height="5.5" rx="1.5" />
    </>
  ),
  /** a leaf with its vein: the biodigesters */
  hoja: (
    <path
      fillRule="evenodd"
      d="M39 7 C 21 7, 9 16.5, 9 30 C 9 34, 10.2 37.2, 12.2 39.3 C 14.3 41.4, 17.4 42, 21 42 C 33.5 42, 41.5 28.5, 39 7 Z M13.4 38.6 L31 19.6 L32.8 21.3 L15.2 40.3 Z"
    />
  ),
} as const;

export type PictoName = keyof typeof glyphs;

export function PictoGlyph({ name, className = "" }: { name: PictoName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden focusable="false">
      {glyphs[name]}
    </svg>
  );
}
