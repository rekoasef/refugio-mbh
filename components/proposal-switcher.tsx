import Link from "next/link";

const items = [
  { href: "/propuesta-a", key: "A", name: "Folleto de turismo" },
  { href: "/propuesta-b", key: "B", name: "Ruta 9 → El Paraíso" },
  { href: "/propuesta-c", key: "C", name: "La demo, una vuelta más" },
];

/**
 * Small floating control to jump between the three proposals while Santiago
 * compares them. Not part of any design: it goes away when one is chosen.
 */
export function ProposalSwitcher({ current }: { current: "A" | "B" | "C" }) {
  const here = items.find((i) => i.key === current)!;
  return (
    <nav
      aria-label="Propuestas"
      className="fixed bottom-3 right-3 z-[70] flex items-center gap-1 rounded-full bg-[#111]/85 p-1 pl-3 text-[12px] leading-none text-white shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md [font-family:system-ui,sans-serif] sm:bottom-4 sm:right-4"
    >
      <Link href="/propuestas" className="mr-1 hidden text-white/70 no-underline hover:text-white sm:inline">
        Propuesta {current} · {here.name}
      </Link>
      <Link href="/propuestas" className="mr-1 text-white/70 no-underline hover:text-white sm:hidden">
        Propuestas
      </Link>
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          aria-current={i.key === current ? "page" : undefined}
          aria-label={`Propuesta ${i.key}: ${i.name}`}
          className={
            "grid size-8 place-items-center rounded-full font-semibold no-underline transition-colors " +
            (i.key === current ? "bg-white text-black" : "text-white hover:bg-white/15")
          }
        >
          {i.key}
        </Link>
      ))}
    </nav>
  );
}
