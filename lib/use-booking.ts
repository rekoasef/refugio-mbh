"use client";

import { useState } from "react";
import { LISTING_URL, WHATSAPP_NUMBER } from "./refugio";

function isoToday(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

function humanDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-AR", { day: "numeric", month: "long" });
}

/**
 * Shared booking state for every proposal: the same dates, guests and pets
 * open the Airbnb listing or a pre-written WhatsApp message to Santiago.
 * Each proposal draws its own fields; the logic lives here.
 */
export function useBooking() {
  const [checkIn, setCheckInRaw] = useState("");
  const [checkOut, setCheckOutRaw] = useState("");
  const [adults, setAdults] = useState("2");
  const [pets, setPets] = useState("0");
  const [error, setError] = useState<string | null>(null);

  const today = isoToday();
  const minCheckOut = checkIn || isoToday(1);

  function setCheckIn(v: string) {
    setCheckInRaw(v);
    setError(null);
  }
  function setCheckOut(v: string) {
    setCheckOutRaw(v);
    setError(null);
  }

  function validate() {
    if ((checkIn && !checkOut) || (!checkIn && checkOut)) {
      setError("Elijan la llegada y la salida, o dejen las dos vacías.");
      return false;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("La salida tiene que ser al menos un día después de la llegada.");
      return false;
    }
    setError(null);
    return true;
  }

  function airbnbUrl() {
    const params = new URLSearchParams({ adults });
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    if (pets !== "0") params.set("pets", pets);
    return `${LISTING_URL}?${params.toString()}`;
  }

  function whatsappUrl() {
    const n = Number(adults);
    const p = Number(pets);
    let text = "Hola Santiago, vi la web del Refugio MBH y quería consultar";
    if (checkIn && checkOut && checkOut > checkIn) {
      text += ` del ${humanDate(checkIn)} al ${humanDate(checkOut)}`;
    }
    text += `, para ${n} ${n === 1 ? "persona" : "personas"}`;
    if (p > 0) text += ` y ${p} ${p === 1 ? "mascota" : "mascotas"}`;
    text += ".";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function openAirbnb() {
    if (!validate()) return;
    window.open(airbnbUrl(), "_blank", "noopener");
  }

  function openWhatsapp() {
    if (!validate()) return;
    window.open(whatsappUrl(), "_blank", "noopener");
  }

  return {
    checkIn,
    checkOut,
    adults,
    pets,
    error,
    today,
    minCheckOut,
    setCheckIn,
    setCheckOut,
    setAdults,
    setPets,
    openAirbnb,
    openWhatsapp,
  };
}
