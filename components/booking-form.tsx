"use client";

import { useId, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/use-booking";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export { LISTING_URL } from "@/lib/refugio";

type Props = {
  /** "glass" sits on the hero video; "paper" sits on cream panels */
  tone?: "glass" | "paper";
  layout?: "stack" | "row";
  /** adds a "Consultar por WhatsApp" action with the same dates and guests */
  whatsapp?: boolean;
};

export function BookingForm({ tone = "glass", layout = "stack", whatsapp = false }: Props) {
  const uid = useId();
  const b = useBooking();
  const { checkIn, checkOut, adults, pets, error, today } = b;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    b.openAirbnb();
  }

  const paper = tone === "paper";
  const field =
    "h-12 w-full min-w-0 rounded-xl border px-3.5 text-[0.95rem] outline-none transition-colors duration-200 " +
    (paper
      ? "border-tinta/20 bg-crema text-tinta hover:border-tinta/40 focus:border-tinta/70"
      : "border-crema/20 bg-bosque-950/40 text-crema hover:border-crema/40 focus:border-bronce");
  const lab = paper ? "label text-tinta-2" : "label text-crema/70";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={paper ? "on-paper" : undefined}
      aria-label="Consultar disponibilidad"
    >
      <div
        className={
          layout === "row"
            ? "grid grid-cols-2 gap-3 lg:items-end " +
              (whatsapp
                ? "lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto_auto]"
                : "lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto]")
            : "grid grid-cols-2 gap-3"
        }
      >
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-in`} className={lab}>
            Llegada
          </label>
          <input
            id={`${uid}-in`}
            type="date"
            min={today}
            value={checkIn}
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
            value={checkOut}
            onChange={(e) => b.setCheckOut(e.target.value)}
            className={field}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-ad`} className={lab}>
            Huéspedes
          </label>
          <select
            id={`${uid}-ad`}
            value={adults}
            onChange={(e) => b.setAdults(e.target.value)}
            className={field}
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "persona" : "personas"}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${uid}-pets`} className={lab}>
            Mascotas
          </label>
          <select
            id={`${uid}-pets`}
            value={pets}
            onChange={(e) => b.setPets(e.target.value)}
            className={field}
          >
            <option value="0">Sin mascotas</option>
            <option value="1">1 mascota</option>
            <option value="2">2 mascotas</option>
            <option value="3">3 mascotas</option>
          </select>
        </div>

        <button
          type="submit"
          className={
            "group inline-flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 text-[0.95rem] font-medium transition-[background-color,transform] duration-200 ease-out active:scale-[0.98] " +
            (layout === "row" ? "col-span-2 lg:col-span-1" : "col-span-2 mt-1") +
            (paper
              ? " bg-tinta text-crema hover:bg-bosque-700"
              : " bg-bronce text-bosque-950 hover:bg-bronce-claro")
          }
        >
          Ver disponibilidad
          <span
            className={
              "grid size-9 place-items-center rounded-full transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 " +
              (paper ? "bg-bronce text-tinta" : "bg-bosque-950 text-bronce")
            }
            aria-hidden
          >
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </span>
        </button>
        {whatsapp ? (
          <button
            type="button"
            onClick={b.openWhatsapp}
            className={
              "inline-flex items-center justify-center gap-2.5 rounded-full border py-2 px-5 text-[0.95rem] font-medium transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.98] min-h-[52px] " +
              (layout === "row" ? "col-span-2 lg:col-span-1" : "col-span-2") +
              (paper
                ? " border-tinta/30 text-tinta hover:border-tinta/60 hover:bg-tinta/5"
                : " border-crema/35 text-crema hover:border-bronce hover:text-bronce-claro")
            }
          >
            <WhatsappIcon className="size-[18px]" />
            Consultar por WhatsApp
          </button>
        ) : null}
      </div>
      <p
        role="status"
        aria-live="polite"
        className={
          "mt-2.5 min-h-[1.25rem] text-[0.85rem] leading-snug " +
          (paper ? "text-[#8a3b12]" : "text-bronce-claro")
        }
      >
        {error ?? ""}
      </p>
    </form>
  );
}
