import Link from "next/link";

const items = [
  { href: "/", key: "O", label: "Original", name: "La original, con las ramas" },
  { href: "/opcion-1", key: "1", label: "1", name: "Opción 1: claro entre los eucaliptos" },
  { href: "/opcion-2", key: "2", label: "2", name: "Opción 2: cuaderno de campo" },
];

/**
 * Small floating control to jump between the original and the two new
 * options while they are compared. Not part of any design: it goes away
 * when one is chosen.
 */
export function OptionSwitcher({ current }: { current: "O" | "1" | "2" }) {
  const here = items.find((i) => i.key === current)!;
  return (
    <nav
      aria-label="Opciones de diseño"
      className="fixed bottom-3 right-3 z-[70] flex items-center gap-1 rounded-full bg-[#111]/85 p-1 pl-3 text-[12px] leading-none text-white shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md [font-family:system-ui,sans-serif] sm:bottom-4 sm:right-4"
    >
      <span className="mr-1 hidden text-white/70 sm:inline">{here.name}</span>
      <span className="mr-1 text-white/70 sm:hidden">Opciones</span>
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          aria-current={i.key === current ? "page" : undefined}
          aria-label={i.name}
          className={
            "grid h-8 min-w-8 place-items-center rounded-full px-2.5 font-semibold no-underline transition-colors " +
            (i.key === current ? "bg-white text-black" : "text-white hover:bg-white/15")
          }
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
