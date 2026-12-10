"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export const LISTING_URL = "https://www.airbnb.com.ar/rooms/1793018851901863839";

function isoToday(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

type Props = {
  /** "glass" sits on the hero video; "paper" sits on cream panels */
  tone?: "glass" | "paper";
  layout?: "stack" | "row";
};

export function BookingForm({ tone = "glass", layout = "stack" }: Props) {
  const uid = useId();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [pets, setPets] = useState("0");
  const [error, setError] = useState<string | null>(null);

  const today = isoToday();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if ((checkIn && !checkOut) || (!checkIn && checkOut)) {
      setError("Elegí la llegada y la salida, o dejá las dos vacías para ver el calendario.");
      return;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("La salida tiene que ser al menos un día después de la llegada.");
      return;
    }
    setError(null);
    const params = new URLSearchParams({ adults });
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    if (pets !== "0") params.set("pets", pets);
    window.open(`${LISTING_URL}?${params.toString()}`, "_blank", "noopener");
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
            ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto] lg:items-end"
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
            onChange={(e) => {
              setCheckIn(e.target.value);
              setError(null);
            }}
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
            min={checkIn || isoToday(1)}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setError(null);
            }}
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
            onChange={(e) => setAdults(e.target.value)}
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
            onChange={(e) => setPets(e.target.value)}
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
            (layout === "row" ? "sm:col-span-2 lg:col-span-1" : "col-span-2 mt-1") +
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
