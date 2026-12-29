"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { whatsappHref } from "@/lib/refugio";
import { WhatsappIcon } from "@/components/whatsapp-icon";

const links = [
  { href: "#casa", label: "La casa" },
  { href: "#lugar", label: "El lugar" },
  { href: "#llegar", label: "Cómo llegar" },
];

/**
 * `whatsapp` adds a round WhatsApp action beside "Reservar", so it is one tap away on phones.
 * `brand` replaces the text wordmark.
 */
export function SiteNav({ whatsapp = false, brand }: { whatsapp?: boolean; brand?: ReactNode }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
        (solid || open
          ? "bg-bosque-900/85 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "bg-transparent")
      }
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:h-20 sm:px-8"
      >
        <a href="#inicio" className="display whitespace-nowrap text-[1.25rem] leading-none text-crema sm:text-[1.7rem]">
          {brand ?? (
            <>
              Refugio <span className="text-bronce">MBH</span>
            </>
          )}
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
        <div className="flex items-center gap-1.5 sm:gap-2">
          {whatsapp ? (
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener"
              aria-label="Escribir por WhatsApp"
              className="grid size-10 place-items-center rounded-full border border-crema/40 text-crema no-underline transition-colors duration-200 hover:border-bronce hover:text-bronce-claro"
            >
              <WhatsappIcon className="size-[18px]" />
            </a>
          ) : null}
          <a
            href="#reservar"
            className="label rounded-full bg-papel px-3.5 py-2.5 sm:px-5 text-tinta no-underline transition-colors duration-200 hover:bg-bronce-claro"
          >
            Reservar
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 grid size-10 place-items-center text-crema md:hidden"
          >
            {open ? (
              <X className="size-6" strokeWidth={1.5} aria-hidden />
            ) : (
              <Menu className="size-6" strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>
      </nav>
      <ul id="menu-movil" hidden={!open} className="border-t border-crema/15 px-5 pb-4 pt-2 sm:px-8 md:hidden">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setOpen(false)}
              className="display block py-3 text-[1.4rem] leading-tight text-crema no-underline"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
