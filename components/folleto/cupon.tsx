"use client";

import { useId } from "react";
import { ArrowUpRight, Scissors } from "lucide-react";
import { useBooking } from "@/lib/use-booking";
import { WhatsappIcon } from "@/components/whatsapp-icon";

type Props = {
  /** ink of the panel the coupon is printed on */
  ink?: "rio" | "sol";
  layout?: "stack" | "wide";
  headingId?: string;
  heading?: string;
};

export function Cupon({ ink = "rio", layout = "stack", headingId, heading = "Cupón de reserva" }: Props) {
  const uid = useId();
  const b = useBooking();
  const wide = layout === "wide";

  const field =
    "h-12 w-full min-w-0 rounded-lg border-2 border-transparent bg-hoja px-3 text-[1rem] text-tinta-f outline-none transition-colors duration-200 hover:border-tinta-f/25 focus:border-tinta-f";
  // on orange the ink is dark: paper on sol is under 3:1
  const ink_ = ink === "rio" ? "text-hoja" : "text-tinta-f";
  const lab = `f-label ${ink === "rio" ? "text-hoja/85" : "text-tinta-f/85"}`;

  return (
    <div className={`relative rounded-[14px] border-2 border-dashed p-4 sm:p-5 ${ink === "rio" ? "border-hoja/55" : "border-tinta-f/45"}`}>
      <Scissors
        className={`absolute -top-3 left-6 size-6 -rotate-90 px-0.5 ${ink_}`}
        strokeWidth={2}
        style={{ background: ink === "rio" ? "var(--color-rio)" : "var(--color-sol)" }}
        aria-hidden
      />
      <p id={headingId} className={`f-display text-[1.65rem] ${ink_}`}>
        {heading}
      </p>
      <p className={`mt-1 text-[0.95rem] leading-snug ${ink === "rio" ? "text-hoja/85" : "text-tinta-f/85"}`}>
        Elegí fechas y te llevamos al anuncio con el precio. O escribile directo a Santiago.
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          b.openAirbnb();
        }}
        className="mt-4"
        aria-label="Consultar disponibilidad"
      >
        <div className={wide ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid grid-cols-2 gap-3"}>
          <div className="flex min-w-0 flex-col gap-1">
            <label htmlFor={`${uid}-in`} className={lab}>
              Llegada
            </label>
            <input id={`${uid}-in`} type="date" min={b.today} value={b.checkIn} onChange={(e) => b.setCheckIn(e.target.value)} className={field} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <label htmlFor={`${uid}-out`} className={lab}>
              Salida
            </label>
            <input id={`${uid}-out`} type="date" min={b.minCheckOut} value={b.checkOut} onChange={(e) => b.setCheckOut(e.target.value)} className={field} />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <label htmlFor={`${uid}-ad`} className={lab}>
              Huéspedes
            </label>
            <select id={`${uid}-ad`} value={b.adults} onChange={(e) => b.setAdults(e.target.value)} className={field}>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "persona" : "personas"}
                </option>
              ))}
            </select>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <label htmlFor={`${uid}-pets`} className={lab}>
              Mascotas
            </label>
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
            className={
              "group inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-5 text-[1rem] font-bold transition-[background-color,transform] duration-200 active:scale-[0.98] " +
              (ink === "rio" ? "bg-sol text-tinta-f hover:bg-[#f27440]" : "bg-rio text-hoja hover:bg-rio-2")
            }
          >
            Ver precio en Airbnb
            <ArrowUpRight className="size-5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.25} aria-hidden />
          </button>
          <button
            type="button"
            onClick={b.openWhatsapp}
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-hoja px-5 text-[1rem] font-bold text-tinta-f transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.98]"
          >
            <WhatsappIcon className="size-5 text-[#128c4a]" />
            Consultar por WhatsApp
          </button>
        </div>
        <p role="status" aria-live="polite" className={`text-[0.9rem] font-semibold leading-snug empty:hidden ${b.error ? "mt-2" : ""} ${ink_}`}>
          {b.error}
        </p>
      </form>
    </div>
  );
}
