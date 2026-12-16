"use client";

import { useId, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/use-booking";
import { WhatsappIcon } from "@/components/whatsapp-icon";

/* Opción 1: the "plan your stay" card, white fields and an olive action. */
export function CardBooking() {
  const uid = useId();
  const b = useBooking();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    b.openAirbnb();
  }

  const field =
    "h-12 w-full min-w-0 rounded-[12px] border border-tinta/15 bg-white px-3.5 text-[0.95rem] text-tinta outline-none transition-colors duration-200 hover:border-tinta/35 focus:border-musgo";
  const lab = "text-[0.78rem] font-medium text-tinta-2";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Consultar disponibilidad">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-in`} className={lab}>
            Llegada
          </label>
          <input
            id={`${uid}-in`}
            type="date"
            min={b.today}
            value={b.checkIn}
            onChange={(e) => b.setCheckIn(e.target.value)}
            className={field}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-out`} className={lab}>
            Salida
          </label>
          <input
            id={`${uid}-out`}
            type="date"
            min={b.minCheckOut}
            value={b.checkOut}
            onChange={(e) => b.setCheckOut(e.target.value)}
            className={field}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-ad`} className={lab}>
            Huéspedes
          </label>
          <select id={`${uid}-ad`} value={b.adults} onChange={(e) => b.setAdults(e.target.value)} className={field}>
            <option value="1">1 persona</option>
            <option value="2">2 personas</option>
            <option value="3">3 personas</option>
            <option value="4">4 personas</option>
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-pets`} className={lab}>
            Mascotas
          </label>
          <select id={`${uid}-pets`} value={b.pets} onChange={(e) => b.setPets(e.target.value)} className={field}>
            <option value="0">Sin mascotas</option>
            <option value="1">1 mascota</option>
            <option value="2">2 mascotas</option>
            <option value="3">3 mascotas</option>
          </select>
        </div>

        <button
          type="submit"
          className="group col-span-2 mt-1 inline-flex items-center justify-between gap-3 rounded-full bg-musgo py-2 pl-5 pr-2 text-[0.95rem] font-medium text-lino transition-[background-color,transform] duration-200 ease-out hover:bg-musgo-claro active:scale-[0.98]"
        >
          Ver disponibilidad
          <span
            className="grid size-9 place-items-center rounded-full bg-lino text-musgo transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
            aria-hidden
          >
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </span>
        </button>
        <button
          type="button"
          onClick={b.openWhatsapp}
          className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-tinta/25 px-5 text-[0.95rem] font-medium text-tinta transition-[border-color,background-color,transform] duration-200 ease-out hover:border-musgo hover:bg-musgo/5 active:scale-[0.98]"
        >
          <WhatsappIcon className="size-[18px] text-musgo" />
          Consultar por WhatsApp
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2.5 min-h-[1.25rem] text-[0.85rem] leading-snug text-[#8a3b12]">
        {b.error ?? ""}
      </p>
    </form>
  );
}

/*
 * Opción 2: a single line of underlined fields, as on a printed form.
 * tone "night" sits on the hero video, "fir" on the green close.
 */
export function LineBooking({ tone = "night", compact = false }: { tone?: "night" | "fir"; compact?: boolean }) {
  const uid = useId();
  const b = useBooking();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    b.openAirbnb();
  }

  const field =
    "h-11 w-full min-w-0 appearance-none rounded-none border-0 border-b border-niebla/45 bg-transparent px-0 text-[1rem] text-niebla outline-none transition-colors duration-200 hover:border-niebla/80 focus:border-oro [&>option]:text-tinta";
  const lab = "text-[0.7rem] font-medium uppercase tracking-[0.18em] text-niebla/75";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Consultar disponibilidad" className={tone === "fir" ? "on-fir" : undefined}>
      <div className={"grid grid-cols-2 gap-x-6 gap-y-5 " + (compact ? "" : "lg:grid-cols-[1fr_1fr_0.9fr_0.9fr_auto] lg:items-end")}>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={`${uid}-in`} className={lab}>
            Llegada
          </label>
          <input
            id={`${uid}-in`}
            type="date"
            min={b.today}
            value={b.checkIn}
            onChange={(e) => b.setCheckIn(e.target.value)}
            className={field + " line-date"}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={`${uid}-out`} className={lab}>
            Salida
          </label>
          <input
            id={`${uid}-out`}
            type="date"
            min={b.minCheckOut}
            value={b.checkOut}
            onChange={(e) => b.setCheckOut(e.target.value)}
            className={field + " line-date"}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={`${uid}-ad`} className={lab}>
            Huéspedes
          </label>
          <select id={`${uid}-ad`} value={b.adults} onChange={(e) => b.setAdults(e.target.value)} className={field}>
            <option value="1">1 persona</option>
            <option value="2">2 personas</option>
            <option value="3">3 personas</option>
            <option value="4">4 personas</option>
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <label htmlFor={`${uid}-pets`} className={lab}>
            Mascotas
          </label>
          <select id={`${uid}-pets`} value={b.pets} onChange={(e) => b.setPets(e.target.value)} className={field}>
            <option value="0">Sin mascotas</option>
            <option value="1">1 mascota</option>
            <option value="2">2 mascotas</option>
            <option value="3">3 mascotas</option>
          </select>
        </div>
        <button
          type="submit"
          className={"group col-span-2 inline-flex h-11 items-center justify-center gap-3 rounded-full border border-niebla/70 px-6 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-niebla transition-[background-color,color,border-color] duration-300 ease-out-expo hover:border-niebla hover:bg-niebla hover:text-abeto-900 " + (compact ? "mt-1" : "lg:col-span-1")}
        >
          Ver disponibilidad
          <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <button
          type="button"
          onClick={b.openWhatsapp}
          className="inline-flex items-center gap-2 text-[0.9rem] text-niebla/90 underline decoration-niebla/40 underline-offset-[0.3em] transition-colors duration-200 hover:text-niebla hover:decoration-oro"
        >
          <WhatsappIcon className="size-4 text-oro" />
          O consultá estas fechas por WhatsApp
        </button>
        <p role="status" aria-live="polite" className="min-h-[1.25rem] text-[0.85rem] leading-snug text-[#f0c58f]">
          {b.error ?? ""}
        </p>
      </div>
    </form>
  );
}
