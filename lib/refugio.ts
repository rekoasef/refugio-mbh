/** Shared listing facts and contact channels. */

export const LISTING_URL = "https://www.airbnb.com.ar/rooms/1793018851901863839";

/** WhatsApp in international format, digits only (Argentine mobile: 54 9 + area + number). */
export const WHATSAPP_NUMBER = "5491168086819";
export const WHATSAPP_DISPLAY = "+54 9 11 6808-6819";

export const DOMAIN = "refugiombh.com";

/** Plain WhatsApp link with a short greeting, for buttons outside a booking form. */
export function whatsappHref(
  text = "Hola Santiago, vi la web del Refugio MBH y quería hacerte una consulta.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
