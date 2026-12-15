"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/refugio";
import { WhatsappIcon } from "@/components/whatsapp-icon";

const links = [
  { href: "#casa", label: "La casa" },
  { href: "#lugar", label: "El lugar" },
  { href: "#llegar", label: "Cómo llegar" },
];

/** `whatsapp` adds a round WhatsApp action beside "Reservar", so it is one tap away on phones. */
export function SiteNav({ whatsapp = false }: { whatsapp?: boolean }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out-expo " +
        (solid
          ? "bg-bosque-900/85 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "bg-transparent")
      }
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:h-20 sm:px-8"
      >
        <a href="#inicio" className="display text-[1.45rem] leading-none text-crema sm:text-[1.7rem]">
          Refugio <span className="text-bronce">MBH</span>
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="label text-crema/85 no-underline transition-colors duration-200 hover:text-bronce-claro"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {whatsapp ? (
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener"
              aria-label="Escribile a Santiago por WhatsApp"
              className="grid size-10 place-items-center rounded-full border border-crema/40 text-crema no-underline transition-colors duration-200 hover:border-bronce hover:text-bronce-claro"
            >
              <WhatsappIcon className="size-[18px]" />
            </a>
          ) : null}
          <a
            href="#reservar"
            className="label rounded-full bg-papel px-5 py-2.5 text-tinta no-underline transition-colors duration-200 hover:bg-bronce-claro"
          >
            Reservar
          </a>
        </div>
      </nav>
    </header>
  );
}
