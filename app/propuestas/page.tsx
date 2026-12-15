import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Refugio MBH · Tres propuestas",
  robots: { index: false },
};

const proposals = [
  {
    href: "/propuesta-a",
    key: "A",
    name: "Folleto de turismo",
    idea: "La web como un folleto impreso del litoral: dos tintas, pictogramas, estampillas, un mapa de ruta y un cupón de reserva para recortar. Es la más gráfica y la que más se distingue de otros Airbnb.",
    swatches: ["#ec5f24", "#0c4a3c", "#e9ece4"],
  },
  {
    href: "/propuesta-b",
    key: "B",
    name: "Ruta 9 → El Paraíso",
    idea: "La web es el viaje: carteles viales verdes, azules y amarillos, un cuentakilómetros que baja mientras bajás la página (5 km de tierra, 200 m al río) y la casa al final del camino.",
    swatches: ["#0b6b45", "#12509a", "#f3c11b", "#1d1f1e"],
  },
  {
    href: "/propuesta-c",
    key: "C",
    name: "La demo, una vuelta más",
    idea: "La demo que ya viste, llevada más lejos: el bosque de eucaliptos crece desde los bordes y deja un claro para el texto, fotos a todo el ancho y luciérnagas cuando cae la noche.",
    swatches: ["#0f1a14", "#d5a464", "#efe6d4", "#e58a3c"],
  },
];

export default function Propuestas() {
  return (
    <main className="min-h-screen bg-[#f4f3ef] px-5 py-16 text-[#191a18] [font-family:system-ui,sans-serif] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[980px]">
        <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
          Refugio MBH: tres direcciones para elegir
        </h1>
        <p className="mt-4 max-w-[62ch] text-[1.08rem] leading-relaxed text-[#191a18]/75">
          Las tres usan las fotos y videos que ya tenemos; cuando hagamos las fotos nuevas, se cambian
          sin tocar el diseño. Todas tienen la reserva con fechas que lleva a Airbnb y el botón de
          WhatsApp. Miralas en el celular también: así las va a ver la mayoría.
        </p>

        <ol className="mt-12 grid gap-4">
          {proposals.map((p) => (
            <li key={p.key}>
              <Link
                href={p.href}
                className="group grid gap-5 rounded-2xl border border-black/10 bg-white p-5 no-underline transition-[border-color,box-shadow] duration-200 hover:border-black/25 hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.35)] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7"
              >
                <span className="grid size-14 place-items-center rounded-full bg-[#191a18] text-[1.4rem] font-semibold text-white">
                  {p.key}
                </span>
                <span>
                  <span className="block text-[1.4rem] font-semibold tracking-[-0.01em]">{p.name}</span>
                  <span className="mt-1.5 block max-w-[60ch] leading-relaxed text-[#191a18]/75">{p.idea}</span>
                  <span className="mt-4 flex gap-1.5" aria-hidden>
                    {p.swatches.map((c) => (
                      <span key={c} className="size-6 rounded-full border border-black/10" style={{ background: c }} />
                    ))}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#191a18] group-hover:underline">
                  Ver propuesta {p.key}
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-[0.95rem] text-[#191a18]/60">
          La demo original sigue en{" "}
          <Link href="/" className="text-[#191a18] underline">
            la página de inicio
          </Link>
          , para comparar.
        </p>
      </div>
    </main>
  );
}
