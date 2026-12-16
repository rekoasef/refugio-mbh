"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { whatsappHref } from "@/lib/refugio";
import { WhatsappIcon } from "@/components/whatsapp-icon";

const links = [
  { href: "#casa", label: "La casa" },
  { href: "#lugar", label: "El lugar" },
  { href: "#rio", label: "El río" },
  { href: "#llegar", label: "Bueno saber" },
];

/**
 * Sits inside the hero's frame over the video; once the frame scrolls away it
 * settles into a linen bar with ink text.
 */
export function Op1Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed inset-x-2 top-2 z-50 rounded-[22px] transition-[background-color,box-shadow,color,backdrop-filter] duration-500 ease-out-expo sm:inset-x-3 sm:top-3 " +
        (solid
          ? "bg-lino/90 text-tinta shadow-[0_10px_30px_-18px_rgb(23_35_27/0.45)] backdrop-blur-md"
          : "bg-transparent text-lino")
      }
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:h-[72px] sm:px-7">
        <a href="#inicio" className="display text-[1.4rem] leading-none no-underline sm:text-[1.6rem]">
          Refugio MBH
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={
                  "text-[0.92rem] no-underline transition-opacity duration-200 hover:opacity-100 " +
                  (solid ? "opacity-80" : "opacity-90")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener"
            aria-label="Escribile a Santiago por WhatsApp"
            className={
              "grid size-10 place-items-center rounded-full border no-underline transition-colors duration-200 " +
              (solid ? "border-tinta/25 hover:border-musgo hover:text-musgo" : "border-lino/50 hover:border-lino")
            }
          >
            <WhatsappIcon className="size-[18px]" />
          </a>
          <a
            href="#reservar"
            className="rounded-full bg-musgo px-5 py-2.5 text-[0.82rem] font-medium uppercase tracking-[0.12em] text-lino no-underline transition-colors duration-200 hover:bg-musgo-claro"
          >
            Reservar
          </a>
        </div>
      </nav>
    </header>
  );
}

/**
 * A slowly turning circular label over the hero; opens the overhead drone
 * flight in a dialog.
 */
export function AerialButton({ className = "" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function open() {
    dialog.current?.showModal();
    const v = video.current;
    if (v) {
      if (!v.getAttribute("src")) v.src = "/video/cenital.mp4";
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }
  function close() {
    video.current?.pause();
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={"group relative grid size-[132px] place-items-center rounded-full text-lino " + className}
        aria-label="Ver el vuelo de dron sobre el Refugio"
      >
        <span className="absolute inset-[3px] rounded-full bg-musgo-900/25 backdrop-blur-[3px]" aria-hidden />
        <svg viewBox="0 0 132 132" className="ring-turn absolute inset-0 size-full" aria-hidden>
          <defs>
            <path id="ring-path" d="M 66 66 m -50 0 a 50 50 0 1 1 100 0 a 50 50 0 1 1 -100 0" />
          </defs>
          <circle cx="66" cy="66" r="64" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text fontSize="10.5" letterSpacing="3.2" fill="currentColor" style={{ fontFamily: "var(--font-jost)", textTransform: "uppercase" }}>
            <textPath href="#ring-path">Ver desde el aire · Ver desde el aire ·</textPath>
          </text>
        </svg>
        <span className="relative grid size-14 place-items-center rounded-full bg-lino/15 backdrop-blur-sm transition-[background-color,transform] duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-lino/25">
          <Play className="ml-0.5 size-5 fill-current" strokeWidth={1.5} aria-hidden />
        </span>
      </button>

      <dialog
        ref={dialog}
        onClose={() => video.current?.pause()}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="m-auto w-[min(92vw,1100px)] overflow-visible bg-transparent p-0 backdrop:bg-musgo-900/80 backdrop:backdrop-blur-sm"
        aria-label="Vuelo de dron sobre el Refugio"
      >
        <div className="relative overflow-hidden rounded-[22px] bg-musgo-900">
          <video
            ref={video}
            className="aspect-video w-full"
            poster="/img/cenital-poster.webp"
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
          />
        </div>
        <button
          type="button"
          onClick={close}
          className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-lino text-tinta transition-transform duration-200 hover:scale-105"
          aria-label="Cerrar el video"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </dialog>
    </>
  );
}
