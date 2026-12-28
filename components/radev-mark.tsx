/** RAdev isotype in its official light-on-dark colors (brand file: RAdev-Isotipo-Oscuro.svg), without the background. */
export function RadevMark({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="14 12 202 110" className={className} fill="none" strokeLinejoin="round" aria-hidden>
      <path
        d="M22 24H91C116 24 124 57 102 70C96 74 88 76 78 76H42M78 76L112 116"
        stroke="#F4F4F1"
        strokeWidth="13"
      />
      <path d="M112 116L153 24" stroke="#F4F4F1" strokeWidth="5" />
      <path d="M153 24L205 116" stroke="#F05A3A" strokeWidth="13" />
    </svg>
  );
}
