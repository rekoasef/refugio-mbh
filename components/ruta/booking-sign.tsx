"use client";

import { useId } from "react";
import { ArrowUpRight, BedDouble } from "lucide-react";
import { useBooking } from "@/lib/use-booking";
import { WhatsappIcon } from "@/components/whatsapp-icon";

/** The booking form as a blue service sign. */
export function BookingSign({
  layout = "stack",
  headingId,
  heading = "Reservá tu fecha",
}: {
  layout?: "stack" | "wide";
  headingId?: string;
  heading?: string;
}) {
  const uid = useId();
  const b = useBooking();
  const wide = layout === "wide";
  const field =
    "h-12 w-full min-w-0 rounded-[8px] border-2 border-transparent bg-vial-blanco px-3 text-[1rem] font-semibold text-asfalto outline-none transition-colors hover:border-black/20 focus:border-vial-amarillo";
  const lab = "r-plate text-white/85";

  return (
    <div className="rounded-[16px] bg-vial-azul p-1.5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]">
      <div className="rounded-[11px] border-[3px] border-vial-blanco p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-vial-blanco text-vial-azul">
            <BedDouble className="size-7" strokeWidth={2.25} aria-hidden />
          </span>
          <p id={headingId} className="r-sign text-[1.6rem] text-vial-blanco">
            {heading}
          </p>
        </div>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            b.openAirbnb();
          }}
          aria-label="Consultar disponibilidad"
          className="mt-4"
        >
          <div className={wide ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid grid-cols-2 gap-3"}>
            <div className="flex min-w-0 flex-col gap-1">
              <label htmlFor={`${uid}-in`} className={lab}>Llegada</label>
              <input id={`${uid}-in`} type="date" min={b.today} value={b.checkIn} onChange={(e) => b.setCheckIn(e.target.value)} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <label htmlFor={`${uid}-out`} className={lab}>Salida</label>
              <input id={`${uid}-out`} type="date" min={b.minCheckOut} value={b.checkOut} onChange={(e) => b.setCheckOut(e.target.value)} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <label htmlFor={`${uid}-ad`} className={lab}>Huéspedes</label>
              <select id={`${uid}-ad`} value={b.adults} onChange={(e) => b.setAdults(e.target.value)} className={field}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "persona" : "personas"}</option>
                ))}
              </select>
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <label htmlFor={`${uid}-pets`} className={lab}>Mascotas</label>
              <select id={`${uid}-pets`} value={b.pets} onChange={(e) => b.setPets(e.target.value)} className={field}>
                <option value="0">Ninguna</option>
                <option value="1">1 mascota</option>
                <option value="2">2 mascotas</option>
                <option value="3">3 mascotas</option>
              </select>
            </div>
          </div>
          <div className={"mt-4 grid gap-2.5 " + (wide ? "sm:grid-cols-2" : "")}>
            <button
              type="submit"
              className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-[8px] bg-vial-blanco px-4 text-[1.02rem] font-extrabold text-vial-azul transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.98]"
            >
              Ver precio en Airbnb
              <ArrowUpRight className="size-5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden />
            </button>
            <button
              type="button"
              onClick={b.openWhatsapp}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[8px] border-2 border-vial-blanco px-4 text-[1.02rem] font-extrabold text-vial-blanco transition-[background-color,transform] duration-200 hover:bg-white/10 active:scale-[0.98]"
            >
              <WhatsappIcon className="size-5" />
              Consultar por WhatsApp
            </button>
          </div>
          <p role="status" aria-live="polite" className={`text-[0.92rem] font-bold leading-snug text-vial-amarillo empty:hidden ${b.error ? "mt-2" : ""}`}>
            {b.error}
          </p>
        </form>
      </div>
    </div>
  );
}
