"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { whatsappHref, type Photo } from "@/lib/refugio";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { Reveal } from "@/components/opciones/reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Reduced-motion preference, read after hydration so server and client HTML agree. */
function useReduced() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduce;
}

/* ---------- header: a running head on a hairline ---------- */

const links = [
  { href: "#casa", label: "La casa" },
  { href: "#lugar", label: "El lugar" },
  { href: "#rio", label: "El río" },
];

export function Op2Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cap = "text-[0.72rem] font-medium uppercase tracking-[0.2em]";
  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 text-niebla transition-[background-color,backdrop-filter] duration-500 ease-out-expo " +
        (solid ? "bg-abeto-900/92 backdrop-blur-md" : "bg-transparent")
      }
    >
      <nav
        aria-label="Principal"
        className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 border-b border-niebla/25 px-5 sm:h-[72px] sm:px-8 lg:grid-cols-[1fr_auto_1fr]"
      >
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`${cap} text-niebla/80 no-underline transition-colors duration-200 hover:text-niebla`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#inicio" className={`${cap} justify-self-start text-niebla no-underline lg:justify-self-center`}>
          (Refugio MBH)
        </a>
        <div className="flex items-center justify-self-end gap-2">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener"
            aria-label="Escribile a Santiago por WhatsApp"
            className="grid size-10 place-items-center rounded-full border border-niebla/40 no-underline transition-colors duration-200 hover:border-oro hover:text-oro"
          >
            <WhatsappIcon className="size-[17px]" />
          </a>
          <a
            href="#reservar"
            className={`${cap} rounded-full border border-niebla/60 px-5 py-2.5 text-niebla no-underline transition-colors duration-300 hover:bg-niebla hover:text-abeto-900`}
          >
            Reservar
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ---------- the gold line: one loose stroke per spread, drawn as it scrolls ---------- */

export function Thread({ d, className = "" }: { d: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.001 });
  const whole = useMotionValue(1);
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 hidden text-oro/80 lg:block ${className}`} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
        <motion.path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.15}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? whole : drawn }}
        />
      </svg>
    </div>
  );
}

/* ---------- LA CASA: a carousel with a giant title across the frame ---------- */

export type Slide = { title: string; photo: Photo; text: string };

function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<number | null>(null);
  return {
    onPointerDown: (e: PointerEvent) => {
      start.current = e.clientX;
    },
    onPointerUp: (e: PointerEvent) => {
      if (start.current === null) return;
      const dx = e.clientX - start.current;
      start.current = null;
      if (Math.abs(dx) > 40) (dx > 0 ? onPrev : onNext)();
    },
  };
}

export function CasaCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const reduce = useReduced();
  // the first title is simply there; later ones rise in when the slide changes
  const [changed, setChanged] = useState(false);
  const n = slides.length;
  const prev = () => {
    setChanged(true);
    setI((v) => (v - 1 + n) % n);
  };
  const next = () => {
    setChanged(true);
    setI((v) => (v + 1) % n);
  };
  const swipe = useSwipe(prev, next);
  const s = slides[i];
  const before = slides[(i - 1 + n) % n];
  const after = slides[(i + 1) % n];

  // the same title, twice: ink on the cream, mist inside the photograph
  const title = (tone: string) => (
    <motion.p
      key={s.title}
      initial={reduce || !changed ? false : { y: "35%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease }}
      className={`nouveau w-[min(94vw,1240px)] text-center text-[clamp(5.5rem,19vw,17rem)] ${tone}`}
    >
      {s.title}
    </motion.p>
  );

  return (
    <div className="relative" aria-roledescription="carrusel" aria-label="La casa, ambiente por ambiente">
      <div className="relative h-[118vw] max-h-[640px] touch-pan-y select-none sm:h-[78vw] lg:h-[600px]" {...swipe}>
        {/* the neighbours peek in from the margins */}
        <button
          type="button"
          onClick={prev}
          aria-label={`Anterior: ${before.title.toLowerCase()}`}
          className="absolute left-0 top-1/2 hidden aspect-[3/4] w-[15vw] max-w-[220px] -translate-x-[35%] -translate-y-1/2 overflow-hidden md:block"
        >
          <Image src={before.photo.src} alt="" fill sizes="15vw" className="object-cover opacity-90 transition-transform duration-700 ease-out-expo hover:scale-105" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label={`Siguiente: ${after.title.toLowerCase()}`}
          className="absolute right-0 top-1/2 hidden aspect-[3/4] w-[15vw] max-w-[220px] -translate-y-1/2 translate-x-[35%] overflow-hidden md:block"
        >
          <Image src={after.photo.src} alt="" fill sizes="15vw" className="object-cover opacity-90 transition-transform duration-700 ease-out-expo hover:scale-105" />
        </button>

        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center" aria-hidden>
          {title("text-tinta")}
        </div>

        <figure className="absolute left-1/2 top-1/2 z-20 m-0 aspect-[4/5] w-[min(62vw,380px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-abeto-900">
          {slides.map((sl, k) => (
            <Image
              key={sl.title}
              src={sl.photo.src}
              alt={sl.photo.alt}
              fill
              sizes="(min-width: 640px) 380px, 62vw"
              aria-hidden={k !== i}
              className={
                "object-cover transition-[opacity,transform] duration-[1100ms] ease-out-expo " +
                (k === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0")
              }
            />
          ))}
          <div className="absolute inset-0 bg-abeto-900/15" aria-hidden />
          <div className="pointer-events-none absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center" aria-hidden>
            {title("text-niebla")}
          </div>
        </figure>
      </div>

      <div className="mx-auto mt-8 grid max-w-[1320px] gap-6 px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <p aria-live="polite" className="max-w-[44ch] text-[1.02rem] leading-[1.7] text-tinta-2">
          <span className="sr-only">{s.title}: </span>
          {s.text}
        </p>
        <p className="tabular text-[0.8rem] font-medium uppercase tracking-[0.2em] text-tinta-2 md:text-center">
          {i + 1} / {n}
        </p>
        <div className="flex gap-2 md:justify-self-end">
          <button
            type="button"
            onClick={prev}
            aria-label="Ambiente anterior"
            className="grid size-12 place-items-center rounded-full border border-tinta/30 text-tinta transition-colors duration-300 hover:border-tinta hover:bg-tinta hover:text-niebla"
          >
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Ambiente siguiente"
            className="grid size-12 place-items-center rounded-full border border-tinta/30 text-tinta transition-colors duration-300 hover:border-tinta hover:bg-tinta hover:text-niebla"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- UNA HECTÁREA: one frame, a round "Siguiente" disc ---------- */

export function PhotoCycler({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  const [i, setI] = useState(0);
  const n = photos.length;
  return (
    <div className={`relative ${className}`}>
      <Reveal kind="frame" className="relative size-full overflow-hidden bg-abeto-900" style={{ ["--rv-radius" as string]: "0px" }}>
        {photos.map((p, k) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            aria-hidden={k !== i}
            className={
              "object-cover transition-[opacity,transform] duration-[1100ms] ease-out-expo " +
              (k === i ? "scale-100 opacity-100" : "scale-[1.05] opacity-0")
            }
          />
        ))}
      </Reveal>
      <button
        type="button"
        onClick={() => setI((v) => (v + 1) % n)}
        className="group absolute -bottom-10 right-6 z-10 grid size-[92px] place-items-center rounded-full border border-niebla/60 bg-abeto text-[0.7rem] font-medium uppercase tracking-[0.2em] text-niebla transition-colors duration-300 hover:bg-niebla hover:text-abeto-900 sm:size-[104px]"
        aria-label={`Ver otra foto del lugar (${i + 1} de ${n})`}
      >
        <span className="flex flex-col items-center gap-1">
          Siguiente
          <span className="tabular text-[0.65rem] tracking-[0.12em] text-current/70">
            {i + 1}/{n}
          </span>
        </span>
      </button>
    </div>
  );
}

/* ---------- PILETA | FOGÓN: the words choose the photograph ---------- */

export type Pair = { key: string; word: string; photo: Photo; text: string };

export function SplitWords({ items }: { items: [Pair, Pair] }) {
  const [active, setActive] = useState(items[0].key);
  const cur = items.find((p) => p.key === active)!;

  const word = (p: Pair, align: string) => (
    <button
      type="button"
      aria-pressed={p.key === active}
      onMouseEnter={() => setActive(p.key)}
      onFocus={() => setActive(p.key)}
      onClick={() => setActive(p.key)}
      className={
        "nouveau text-[clamp(3.4rem,9vw,8.5rem)] text-tinta transition-[opacity,transform] duration-700 ease-out-expo " +
        align +
        (p.key === active ? " opacity-100" : " opacity-30 hover:opacity-60")
      }
    >
      {p.word}
    </button>
  );

  return (
    <div className="relative">
      {/* the mist: the chosen photograph, blurred, as the field behind */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {items.map((p) => (
          <Image
            key={p.key}
            src={p.photo.src}
            alt=""
            fill
            sizes="40vw"
            className={
              "scale-125 object-cover blur-[34px] saturate-[0.7] transition-opacity duration-[1200ms] ease-out-expo " +
              (p.key === active ? "opacity-45" : "opacity-0")
            }
          />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-niebla)_78%)]" />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-2 items-center gap-x-4 gap-y-8 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-10">
        <div className="justify-self-start lg:justify-self-end">{word(items[0], "text-left lg:text-right")}</div>
        <div className="col-span-2 row-start-2 justify-self-center lg:col-span-1 lg:row-start-1 lg:col-start-2">
          <div className="relative aspect-[3/4] w-[min(78vw,400px)] overflow-hidden bg-abeto-900">
            {items.map((p) => (
              <Image
                key={p.key}
                src={p.photo.src}
                alt={p.photo.alt}
                fill
                sizes="(min-width: 640px) 400px, 78vw"
                aria-hidden={p.key !== active}
                className={
                  "object-cover transition-[opacity,transform] duration-[1100ms] ease-out-expo " +
                  (p.key === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0")
                }
              />
            ))}
          </div>
        </div>
        <div className="justify-self-end lg:col-start-3 lg:row-start-1 lg:justify-self-start">{word(items[1], "text-right lg:text-left")}</div>
      </div>

      <p aria-live="polite" className="relative mx-auto mt-4 max-w-[46ch] px-5 text-center text-[1.05rem] leading-[1.7] text-tinta-2">
        {cur.text}
      </p>
    </div>
  );
}
