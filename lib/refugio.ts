/** Shared listing facts and contact channels. */

export const LISTING_URL = "https://www.airbnb.com.ar/rooms/1793018851901863839";

/** WhatsApp in international format, digits only (Argentine mobile: 54 9 + area + number). */
export const WHATSAPP_NUMBER = "5491168086819";
export const WHATSAPP_DISPLAY = "+54 9 11 6808-6819";

export const DOMAIN = "refugiombh.com";
export const SITE_URL = `https://www.${DOMAIN}`;

/** Plain WhatsApp link with a short greeting, for buttons outside a booking form. */
export function whatsappHref(
  text = "Hola Santiago, vi la web del Refugio MBH y quería hacerte una consulta.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** From the Airbnb listing. Update by hand, here only. */
export const airbnb = {
  rating: "5,0",
  reviews: 7,
  asOf: "diciembre de 2026",
  categories: [
    ["Limpieza", "5,0"],
    ["Veracidad", "5,0"],
    ["Llegada", "5,0"],
    ["Comunicación", "5,0"],
    ["Ubicación", "5,0"],
    ["Calidad-precio", "4,9"],
  ],
  /** Real excerpts from the public reviews; only missing accents were added. */
  quotes: [
    { name: "Franco", text: "La casa es muchísimo más linda en persona que por fotos." },
    { name: "Carla", text: "Volveré como a todos los lugares donde fuimos felices." },
    { name: "Fernando", text: "La casa es bellísima y tiene todo lo que uno puede necesitar." },
  ],
} as const;
