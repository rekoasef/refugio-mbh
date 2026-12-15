/**
 * Everything the three proposals share: listing facts, contact channels and
 * the photo slots. When the new photos arrive, change `src` here and every
 * proposal picks them up.
 */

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

export type Photo = { src: string; alt: string };

export const photos = {
  casaNoche: {
    src: "/img/casa-noche.webp",
    alt: "La casita de madera iluminada de noche, con la galería y el sendero de entrada",
  },
  casaHoraAzul: {
    src: "/img/casa-hora-azul.webp",
    alt: "La casita iluminada por dentro al anochecer, bajo un cielo violeta",
  },
  heroVertical: {
    src: "/img/hero-noche-vertical.webp",
    alt: "La casita entre eucaliptos a la hora azul, con guirnaldas de luces encendidas",
  },
  parque: {
    src: "/img/parque.webp",
    alt: "El parque: pasto abierto entre eucaliptos, con la casita al fondo y el cartel de El Refugio",
  },
  llegada: {
    src: "/img/llegada-poster.webp",
    alt: "El parque verde con la casita al fondo, rodeada de árboles",
  },
  cenital: {
    src: "/img/cenital-poster.webp",
    alt: "Vista cenital de dron: la casa, el parque y el monte de eucaliptos",
  },
  living: {
    src: "/img/living.webp",
    alt: "Living con sillón blanco en L, salamandra, estantería de madera y ventanales hacia la galería",
  },
  cocina: {
    src: "/img/cocina.webp",
    alt: "Cocina con mesada gris, heladera de acero y ventana grande hacia los árboles",
  },
  dormitorio1: {
    src: "/img/dormitorio-1.webp",
    alt: "Dormitorio principal con cama queen y ventana con cortinas de lino",
  },
  dormitorio2: {
    src: "/img/dormitorio-2.webp",
    alt: "Dormitorio chico con dos camas de una plaza",
  },
  galeria: {
    src: "/img/galeria-vista.webp",
    alt: "Vista desde adentro hacia la galería de madera, con mesa y el parque verde atrás",
  },
  piletaDeck: {
    src: "/img/pileta-deck.webp",
    alt: "Pileta rectangular con deck de madera y reposeras, rodeada de eucaliptos altos",
  },
  piletaLarga: {
    src: "/img/pileta-larga.webp",
    alt: "Pileta larga y angosta bajo un cielo azul",
  },
  piletaNoche: {
    src: "/img/pileta-noche.webp",
    alt: "La pileta de noche reflejando las guirnaldas de luces y los árboles",
  },
  gimnasio: {
    src: "/img/gimnasio.webp",
    alt: "Gimnasio bajo techo con piso verde, rack de discos y anillas",
  },
  perros: {
    src: "/img/perros.webp",
    alt: "Un perro de pelo rojizo parado en el pasto y otro blanco echado al sol",
  },
  perroVentana: {
    src: "/img/perro-ventana.webp",
    alt: "Un perro mira el parque por el ventanal",
  },
  hamacas: {
    src: "/img/hamacas.webp",
    alt: "Dos hamacas paraguayas naranjas colgadas entre eucaliptos",
  },
  sendero: {
    src: "/img/sendero-sol.webp",
    alt: "Sendero entre árboles con el sol filtrándose",
  },
  asado: {
    src: "/img/asado-cruz.webp",
    alt: "Carne asándose a la cruz sobre el fuego",
  },
  fogon: {
    src: "/img/fogon.webp",
    alt: "Fogón encendido de troncos en el parque de noche",
  },
  salamandra: {
    src: "/img/salamandra.webp",
    alt: "Salamandra encendida, con una copa de vino y una caja de bombones",
  },
  deckLuces: {
    src: "/img/deck-luces.webp",
    alt: "El deck con guirnaldas de luces y el fogonero encendido entre los árboles",
  },
  cartelMbh: {
    src: "/img/cartel-mbh.webp",
    alt: "Cartel de madera con las letras MBH en la entrada, entre los árboles",
  },
  cartelParaiso: {
    src: "/img/cartel-paraiso.webp",
    alt: "Cartel verde de ruta que indica El Paraíso, al atardecer",
  },
} satisfies Record<string, Photo>;

export const videos = {
  llegada: { src: "/video/llegada.mp4", poster: "/img/llegada-poster.webp" },
  cenital: { src: "/video/cenital.mp4", poster: "/img/cenital-poster.webp" },
};

/** Rural truths, from the listing. */
export const practicalities = [
  { key: "camino", k: "El camino", v: "Los últimos 5 km son de tierra. Con lluvia fuerte puede costar entrar: consultá antes." },
  { key: "mascotas", k: "Mascotas", v: "Hasta tres por estadía." },
  { key: "bebes", k: "Con bebés", v: "Cuna, silla alta y bañerita, avisando al reservar." },
  { key: "wifi", k: "Conexión", v: "Wifi Starlink, rápido para trabajar o ver una película." },
  { key: "agua", k: "Agua", v: "De pozo, potable, con ablandador." },
  { key: "mosquitos", k: "Mosquitos", v: "Es zona de río: traé repelente, sobre todo en verano." },
  { key: "toallas", k: "Toallas", v: "Hay para el baño. Para la pileta, traé las tuyas." },
  { key: "biodigestores", k: "Biodigestores", v: "No hay cloacas: el papel va al cesto, no al inodoro." },
] as const;

export const ratingCategories = [
  "Limpieza",
  "Veracidad",
  "Llegada",
  "Comunicación",
  "Ubicación",
  "Calidad-precio",
] as const;
