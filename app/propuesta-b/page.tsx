import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Baby,
  Bug,
  Car,
  Droplets,
  Dumbbell,
  Flame,
  Leaf,
  Music,
  PawPrint,
  Star,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AmbientVideo } from "@/components/hero-video";
import { BookingSign } from "@/components/ruta/booking-sign";
import { Odometer } from "@/components/ruta/odometer";
import { Pass } from "@/components/ruta/pass";
import { Lane } from "@/components/ruta/lane";
import { ProposalSwitcher } from "@/components/proposal-switcher";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import {
  DOMAIN,
  LISTING_URL,
  WHATSAPP_DISPLAY,
  photos,
  practicalities,
  ratingCategories,
  videos,
  whatsappHref,
  type Photo,
} from "@/lib/refugio";

const shell = "mx-auto w-full max-w-[1320px] pl-7 pr-4 sm:pl-16 sm:pr-8 lg:pl-24";

/* ---------- sign atoms ---------- */

/** Green guide sign: white inset border, rounded corners. */
function GuideSign({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[16px] bg-vial-verde p-1.5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="h-full rounded-[11px] border-[3px] border-vial-blanco px-4 py-3.5 sm:px-6 sm:py-5">{children}</div>
    </div>
  );
}

/** Yellow diamond warning. */
function Warning({ icon: Icon, label, size = "md" }: { icon: LucideIcon; label: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <div className={`grid place-items-center ${lg ? "size-[150px]" : "size-[104px]"}`} role="img" aria-label={label}>
      <div
        className={`grid rotate-45 place-items-center rounded-[8px] bg-vial-amarillo p-[3px] shadow-[0_14px_24px_-14px_rgb(0_0_0/0.9)] ${lg ? "size-[106px]" : "size-[74px]"}`}
      >
        <div className="grid size-full place-items-center rounded-[6px] border-[2.5px] border-[#111]">
          <Icon className={`-rotate-45 text-[#111] ${lg ? "size-12" : "size-8"}`} strokeWidth={2.4} aria-hidden />
        </div>
      </div>
    </div>
  );
}

/** End-of-road sign: white panel over a striped object marker. */
function EndOfRoad() {
  return (
    <div role="img" aria-label="Fin del camino" className="flex flex-col items-center gap-1.5">
      <div className="rounded-[14px] bg-vial-blanco p-1.5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.95)]">
        <div className="rounded-[10px] border-[4px] border-[#111] px-6 py-3 text-center text-[#111]">
          <span className="r-sign block text-[2rem] leading-[0.95] lg:text-[2.7rem]">Fin del</span>
          <span className="r-sign block text-[2rem] leading-[0.95] lg:text-[2.7rem]">camino</span>
        </div>
      </div>
      <div className="h-11 w-[220px] rounded-[6px] border-[3px] border-[#111] bg-[repeating-linear-gradient(135deg,#111_0_14px,#f7f7f2_14px_28px)] shadow-[0_16px_30px_-18px_rgb(0_0_0/0.9)] lg:h-12 lg:w-[260px]" />
    </div>
  );
}

/** Small white plate naming a place, like a street sign. */
function Plate({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`r-plate inline-block rounded-[5px] border-2 border-[#111] bg-vial-blanco px-2.5 py-1 text-[#111] ${className}`}>
      {children}
    </span>
  );
}

function Shot({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  plate,
  priority,
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  plate?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`relative overflow-hidden rounded-[10px] bg-asfalto-2 ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {plate ? <Plate className="absolute left-3 top-3">{plate}</Plate> : null}
    </figure>
  );
}

const warnIcons: Record<string, LucideIcon> = {
  camino: Car,
  mascotas: PawPrint,
  bebes: Baby,
  wifi: Wifi,
  agua: Droplets,
  mosquitos: Bug,
  toallas: Waves,
  biodigestores: Leaf,
};

/* ---------- page ---------- */

export default function PropuestaB() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-asfalto/92 backdrop-blur-md">
        <nav aria-label="Principal" className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-8">
          <a href="#inicio" className="rounded-[8px] bg-vial-verde p-[3px] no-underline">
            <span className="r-sign block rounded-[6px] border-2 border-vial-blanco px-2.5 py-1.5 text-[1.05rem] text-vial-blanco">
              Refugio MBH
            </span>
          </a>
          <ul className="hidden items-center gap-7 md:flex">
            {[
              ["#tranquera", "La casa"],
              ["#hectarea", "La hectárea"],
              ["#salida", "Cómo llegar"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="r-plate text-white/80 no-underline hover:text-vial-amarillo">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reservar"
            className="rounded-[8px] bg-vial-azul px-4 py-2.5 text-[0.95rem] font-extrabold text-vial-blanco no-underline transition-colors hover:bg-[#1762b8]"
          >
            Reservar
          </a>
        </nav>
      </header>

      <main className="relative overflow-x-clip">
        {/* the road's center line runs the whole trip */}
        <Lane className="pointer-events-none absolute bottom-0 left-3 top-0 z-[5] w-[5px] opacity-85 sm:left-8 lg:left-12" />

        {/* ===== Hero: the overhead sign over the arrival ===== */}
        <section id="inicio" aria-labelledby="inicio-titulo" className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[70svh] min-h-[520px] lg:hidden">
            <Image src={photos.heroVertical.src} alt={photos.heroVertical.alt} fill priority sizes="100vw" className="object-cover object-[50%_70%]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_31_30/0.55)_0%,transparent_40%,transparent_60%,var(--color-asfalto)_100%)]" />
          </div>
          <div className="absolute inset-0 hidden lg:block">
            <AmbientVideo
              src={videos.llegada.src}
              poster={videos.llegada.poster}
              media="(min-width: 1024px)"
              label="Vuelo de dron entre los eucaliptos hasta la casita de madera"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(29_31_30/0.6)_0%,transparent_30%,transparent_50%,rgb(29_31_30/0.85)_85%,var(--color-asfalto)_100%)]" />
          </div>

          {/* the gantry: a lattice truss across the road */}
          <div
            className="absolute inset-x-0 top-2 hidden h-9 border-y-[5px] border-[#848985] shadow-[0_10px_18px_-10px_rgb(0_0_0/0.9)] lg:block"
            style={{
              background:
                "repeating-linear-gradient(60deg, transparent 0 15px, #6d726e 15px 18px, transparent 18px 30px), repeating-linear-gradient(-60deg, transparent 0 15px, #5d625e 15px 18px, transparent 18px 30px)",
            }}
            aria-hidden
          />

          <div className={`${shell} relative flex flex-col gap-6 pb-10 pt-6 lg:min-h-[calc(100svh-4rem)] lg:justify-between lg:pb-20 lg:pt-14`}>
            <div className="relative">
              {/* hangers */}
              <div className="absolute -top-6 left-[18%] hidden h-7 w-3 rounded-b-[3px] bg-[#7a7f7b] lg:block" aria-hidden />
              <div className="absolute -top-6 right-[18%] hidden h-7 w-3 rounded-b-[3px] bg-[#7a7f7b] lg:block" aria-hidden />
              <GuideSign className="mx-auto max-w-[1080px]">
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
                  <div className="flex items-start gap-3 sm:gap-5">
                    <ArrowUp className="mt-1 size-10 shrink-0 text-vial-blanco sm:size-16" strokeWidth={3} aria-hidden />
                    <h1 id="inicio-titulo">
                      <span className="r-sign block text-[clamp(2.4rem,6vw,5rem)]">Refugio MBH</span>
                      <span className="r-plate mt-2 inline-block rounded-[4px] bg-vial-blanco px-2 py-1 text-[0.8rem] text-vial-verde sm:text-[0.9rem]">
                        El Paraíso · Ramallo
                      </span>
                      <span className="mt-2 block text-[clamp(1.1rem,2vw,1.6rem)] font-bold leading-snug text-white/95">
                        Una casita de madera a 200 metros del Paraná
                      </span>
                    </h1>

                  </div>
                  <div className="flex items-center justify-between gap-4 border-t-[3px] border-vial-blanco pt-3 md:flex-col md:items-end md:border-l-[3px] md:border-t-0 md:pl-8 md:pt-0">
                    <div className="flex items-center gap-2.5 md:flex-row-reverse">
                      <ArrowUpRight className="size-9 shrink-0 sm:size-11" strokeWidth={3} aria-hidden />
                      <span className="r-sign text-[1.5rem] sm:text-[1.9rem]">Río Paraná</span>
                    </div>
                    <span className="r-sign rounded-[6px] bg-vial-blanco px-2.5 py-1.5 text-[1.4rem] text-vial-verde sm:text-[1.7rem]">200 m</span>
                  </div>
                </div>
              </GuideSign>
              {/* the services plate hangs under the main sign */}
              <div className="relative mx-auto max-w-[1080px]">
                <div className="ml-auto mr-[8%] w-fit pt-3">
                  <div className="absolute top-0 hidden h-3 w-1.5 bg-[#7a7f7b] sm:block" style={{ right: "calc(8% + 22px)" }} aria-hidden />
                  <ul
                    aria-label="Servicios: pileta, quincho y fogones, hasta 3 mascotas, wifi Starlink, gimnasio"
                    className="flex gap-1.5 rounded-[10px] bg-vial-azul p-1.5 shadow-[0_14px_30px_-16px_rgb(0_0_0/0.9)]"
                  >
                    {[Waves, Flame, PawPrint, Wifi, Dumbbell].map((Icon, i) => (
                      <li key={i} className="grid size-11 place-items-center rounded-[6px] border-2 border-vial-blanco sm:size-12" aria-hidden>
                        <Icon className="size-6 text-vial-blanco sm:size-7" strokeWidth={2.25} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* phones: let the photo show between the sign and the form */}
            <div className="h-[12svh] lg:hidden" aria-hidden />

            <div className="grid gap-6 lg:grid-cols-[1fr_440px] lg:items-end lg:gap-12">
              <div className="flex flex-col gap-5">
                <p className="max-w-[44ch] text-[1.1rem] font-semibold leading-snug text-white sm:text-[1.25rem] [text-shadow:0_1px_12px_rgb(0_0_0/0.6)]">
                  Una hectárea privada entre eucaliptos, con pileta, quincho y fogones, y lugar para hasta tres
                  mascotas. A 2 horas de Buenos Aires y a 1 de Rosario.
                </p>
                <p className="text-[0.95rem] font-semibold text-white/85 [text-shadow:0_1px_10px_rgb(0_0_0/0.6)]">
                  <Star className="mr-1 inline size-4 -translate-y-px fill-vial-amarillo text-vial-amarillo" aria-hidden />
                  <span className="text-vial-amarillo">5,0</span> en Airbnb · Favorito entre huéspedes
                </p>
              </div>
              <aside aria-labelledby="reserva-hero">
                <BookingSign headingId="reserva-hero" />
              </aside>
            </div>
          </div>
        </section>

        {/* ===== Salida: getting there ===== */}
        <section id="salida" aria-labelledby="salida-titulo" className="py-20 sm:py-28">
          <div className={`${shell} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
            <div className="lg:col-span-6">
              <Pass>
                <div className="inline-block rounded-[12px] bg-vial-verde p-1">
                  <div className="flex items-center gap-4 rounded-[9px] border-[3px] border-vial-blanco px-4 py-2.5">
                    <span className="r-plate rounded-[4px] bg-vial-amarillo px-2 py-1 text-[#111]">Salida</span>
                    <span className="r-sign text-[1.6rem]">El Paraíso</span>
                    <ArrowUpRight className="size-8" strokeWidth={3} aria-hidden />
                  </div>
                </div>
              </Pass>
              <h2 id="salida-titulo" className="r-head mt-8 text-[clamp(2.3rem,4.6vw,4rem)]">
                A 2 horas de Buenos Aires, a 1 de Rosario.
              </h2>
              <p className="mt-5 max-w-[52ch] text-white/85">
                El Refugio está en El Paraíso, partido de Ramallo, a orillas del Paraná. Se llega en auto, y
                el camino tiene su parte de campo: mejor saberlo antes.
              </p>

              {/* confirmation sign: places and distances */}
              <Pass className="mt-10 max-w-[480px]">
                <GuideSign>
                  <dl className="divide-y-2 divide-vial-blanco/80">
                    {[
                      ["Río Paraná", "200 m"],
                      ["Posada del pueblo", "150 m"],
                      ["Rosario", "1 h"],
                      ["Buenos Aires", "2 h"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-6 py-2.5 first:pt-0 last:pb-0">
                        <dt className="r-sign text-[1.35rem] sm:text-[1.6rem]">{k}</dt>
                        <dd className="r-sign text-[1.35rem] sm:text-[1.6rem]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </GuideSign>
              </Pass>
            </div>
            <div className="lg:col-span-6">
              <Shot photo={photos.cartelParaiso} className="aspect-[3/4] w-full lg:aspect-[4/5]" sizes="(min-width: 1024px) 45vw, 100vw" />
              <p className="mt-3 text-[0.92rem] text-white/60">El cartel de El Paraíso, al atardecer.</p>
            </div>
          </div>
        </section>

        {/* ===== Tierra: the honest 5 km, seen through the windshield ===== */}
        <section id="tierra" aria-labelledby="tierra-titulo" className="relative overflow-hidden">
          <Image src={photos.sendero.src} alt={photos.sendero.alt} fill sizes="100vw" className="object-cover object-[50%_62%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-asfalto)_0%,rgb(29_31_30/0.15)_22%,rgb(29_31_30/0.3)_55%,var(--color-asfalto)_100%)]" />
          {/* the warning, mounted on its post by the roadside */}
          <Pass className="absolute bottom-[26%] right-[8%] hidden flex-col items-center md:flex">
            <Warning icon={Car} label="Atención: camino de tierra" size="lg" />
            <div className="-mt-3 h-40 w-2.5 bg-[linear-gradient(90deg,#5b605c,#9aa09b,#5b605c)]" aria-hidden />
          </Pass>
          <div className={`${shell} relative flex min-h-[92svh] flex-col justify-end gap-5 pb-14 pt-28`}>
            <div className="md:hidden">
              <Warning icon={Car} label="Atención: camino de tierra" />
            </div>
            <h2 id="tierra-titulo" className="r-head max-w-[14ch] text-[clamp(2.4rem,5vw,4.4rem)] [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
              Los últimos 5&nbsp;km son de tierra.
            </h2>
            <p className="max-w-[46ch] font-semibold text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
              Con lluvia fuerte puede costar entrar, así que si viene tormenta, consultá antes de salir. Es
              parte de estar en el campo de verdad.
            </p>
          </div>
        </section>

        {/* ===== Tranquera: arrival and the house ===== */}
        <section id="tranquera" aria-labelledby="tranquera-titulo" className="pb-20 sm:pb-28">
          <div className="relative min-h-[88svh] overflow-hidden">
            <Image src={photos.cartelMbh.src} alt={photos.cartelMbh.alt} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-asfalto)_0%,rgb(29_31_30/0.1)_22%,rgb(29_31_30/0.35)_60%,var(--color-asfalto)_100%)]" />
            <div className={`${shell} relative flex min-h-[88svh] flex-col justify-end pb-10`}>
              <h2 id="tranquera-titulo" className="r-head max-w-[16ch] text-[clamp(2.6rem,6vw,5.2rem)] [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
                Llegaste. <span className="text-vial-amarillo">Es todo para ustedes.</span>
              </h2>
              <p className="mt-5 max-w-[54ch] font-semibold text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
                La casa se levantó a mano, tabla por tabla, con madera recuperada. Y nada se comparte con
                otros huéspedes: ni la galería, ni el quincho, ni la pileta, ni la hectárea.
              </p>
            </div>
          </div>
          <div className={shell}>
            {/* capacity plate: a white regulatory sign */}
            <div className="mt-14 inline-flex flex-wrap rounded-[12px] border-[3px] border-[#111] bg-vial-blanco p-1 text-[#111] shadow-[0_18px_40px_-22px_rgb(0_0_0/0.9)]">
              {[
                ["4", "huéspedes"],
                ["2", "dormitorios"],
                ["3", "camas"],
                ["1,5", "baños"],
                ["3", "mascotas"],
              ].map(([n, l]) => (
                <div key={l} className="flex flex-col items-center px-4 py-2 sm:px-6">
                  <span className="r-sign text-[2rem] sm:text-[2.4rem]">{n}</span>
                  <span className="r-plate text-[0.7rem] text-[#111]/75">{l}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[0.95rem] text-white/70">Unos 60 m² de casa, más una galería grande.</p>

            <div className="mt-12 grid gap-4 lg:grid-cols-12">
              <Shot photo={photos.living} plate="Living" className="aspect-[16/10] lg:col-span-8" sizes="(min-width: 1024px) 62vw, 100vw" />
              <div className="flex flex-col justify-end gap-3 lg:col-span-4 lg:pb-2">
                <h3 className="r-head text-[1.8rem]">El living mira al parque</h3>
                <p className="text-white/80">
                  Sillón grande, salamandra a leña y ventanales que se abren a la galería. Para el invierno
                  vienen dos cargas de leña incluidas; para el verano, aire split.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                <Shot photo={photos.cocina} plate="Cocina" className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
                <p className="text-white/80">
                  <strong className="font-extrabold text-white">Para cuatro, equipada completa.</strong> Café, té,
                  azúcar, sal y aceite esperándote; la comida la traés vos.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <div className="grid grid-cols-2 gap-4">
                  <Shot photo={photos.dormitorio1} plate="Queen" className="aspect-[3/4]" sizes="(min-width: 1024px) 15vw, 50vw" />
                  <Shot photo={photos.dormitorio2} plate="Chicos" className="aspect-[3/4]" sizes="(min-width: 1024px) 15vw, 50vw" />
                </div>
                <p className="text-white/80">
                  <strong className="font-extrabold text-white">Dos dormitorios.</strong> Uno con cama queen; el otro,
                  chiquito y sin placard, con dos camas de una plaza.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <Shot photo={photos.galeria} plate="Galería" className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
                <p className="text-white/80">
                  <strong className="font-extrabold text-white">La galería.</strong> Mates, picada y siesta, con mesa
                  para comer afuera mirando los eucaliptos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== La hectárea: one service sign, then the places ===== */}
        <section id="hectarea" aria-labelledby="hectarea-titulo" className="bg-asfalto-2/60 py-20 sm:py-28">
          <div className={shell}>
            <h2 id="hectarea-titulo" className="r-head max-w-[16ch] text-[clamp(2.3rem,4.6vw,4rem)]">
              Una hectárea, solo para ustedes.
            </h2>
            <Pass className="mt-10 w-fit max-w-full">
              <div className="rounded-[16px] bg-vial-azul p-1.5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]">
                <ul className="grid grid-cols-3 gap-x-3 gap-y-4 rounded-[11px] border-[3px] border-vial-blanco p-4 sm:flex sm:gap-5 sm:p-5">
                  {[
                    { icon: Waves, t: "Pileta" },
                    { icon: Music, t: "Quincho" },
                    { icon: Flame, t: "Fogoneros" },
                    { icon: Dumbbell, t: "Gimnasio" },
                    { icon: PawPrint, t: "Mascotas" },
                    { icon: Wifi, t: "Starlink" },
                  ].map(({ icon: Icon, t }) => (
                    <li key={t} className="flex flex-col items-center gap-2">
                      <span className="grid size-16 place-items-center rounded-[8px] bg-vial-blanco text-vial-azul sm:size-20">
                        <Icon className="size-9 sm:size-11" strokeWidth={2.25} aria-hidden />
                      </span>
                      <span className="r-sign text-[1rem] text-vial-blanco sm:text-[1.1rem]">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Pass>
            <p className="mt-6 max-w-[60ch] text-white/80">
              El quincho tiene baño propio y equipo de música, para que el asado se estire. Los fogoneros, para
              terminar el día alrededor del fuego.
            </p>

            <div className="mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-12">
              <figure className="sm:col-span-2 lg:col-span-7 lg:row-span-2">
                <Shot photo={photos.piletaDeck} plate="Pileta" className="aspect-[4/3] lg:aspect-[5/4]" sizes="(min-width: 1024px) 55vw, 100vw" />
                <figcaption className="mt-3 max-w-[52ch] text-white/80">
                  <strong className="font-extrabold text-white">Pileta entre eucaliptos.</strong> Grande, con una playita
                  de arena poco profunda para los más chicos.
                </figcaption>
              </figure>
              <figure className="lg:col-span-5">
                <Shot photo={photos.gimnasio} plate="Gimnasio" className="aspect-[4/3]" sizes="(min-width: 1024px) 38vw, 50vw" />
                <figcaption className="mt-3 text-white/80">
                  <strong className="font-extrabold text-white">Gimnasio completo.</strong> Techado y abierto al parque, con
                  barra, discos y anillas.
                </figcaption>
              </figure>
              <figure className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-4">
                  <Shot photo={photos.perros} className="aspect-square" sizes="(min-width: 1024px) 18vw, 25vw" />
                  <Shot photo={photos.hamacas} className="aspect-square" sizes="(min-width: 1024px) 18vw, 25vw" />
                </div>
                <figcaption className="mt-3 text-white/80">
                  <strong className="font-extrabold text-white">Hasta tres mascotas,</strong> y hamacas paraguayas entre los
                  árboles.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ===== Río: from above ===== */}
        <section id="rio" aria-labelledby="rio-titulo" className="relative overflow-hidden">
          <div className="relative h-[70svh] min-h-[460px] lg:h-[88svh]">
            <AmbientVideo
              src={videos.cenital.src}
              poster={videos.cenital.poster}
              label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-asfalto)_0%,transparent_22%,transparent_55%,var(--color-asfalto)_100%)]" />
            <div className={`${shell} relative flex h-full flex-col justify-end pb-10`}>
              <Pass className="max-w-[560px]">
                <GuideSign>
                  <div className="flex items-center justify-between gap-4">
                    <h2 id="rio-titulo" className="r-sign text-[clamp(1.9rem,4vw,3rem)]">
                      Río Paraná
                    </h2>
                    <ArrowUpRight className="size-12 shrink-0" strokeWidth={3} aria-hidden />
                  </div>
                  <p className="r-sign mt-2 text-[clamp(1.4rem,2.6vw,2rem)] text-vial-blanco">200 m a pie</p>
                </GuideSign>
              </Pass>
              <p className="mt-5 max-w-[48ch] font-semibold text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
                Se llega caminando, con acceso libre a la costa. La posada del pueblo queda a una cuadra y media,
                y abre según la temporada.
              </p>
            </div>
          </div>
        </section>

        {/* ===== Un día ===== */}
        <section aria-labelledby="dia-titulo" className="py-20 sm:py-28">
          <div className={shell}>
            <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
              <h2 id="dia-titulo" className="r-head text-[clamp(2.3rem,4.6vw,4rem)]">Un día en el Refugio</h2>
              <p className="max-w-[50ch] text-white/80">
                No hay agenda. Pero si hubiera una, sería más o menos así: del mate en la galería al fogón, sin
                salir de la hectárea, salvo para ir al río.
              </p>
            </div>
            <ol className="-mr-4 mt-12 flex snap-x gap-4 overflow-x-auto pb-4 pr-4 lg:mr-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pr-0">
              {[
                { p: photos.perroVentana, m: "Mañana", d: "Mate mirando el parque, con compañía." },
                { p: photos.piletaLarga, m: "Mediodía", d: "Pileta, sol y sombra de eucalipto." },
                { p: photos.sendero, m: "Tarde", d: "Caminata entre los árboles hasta el Paraná." },
                { p: photos.asado, m: "Atardecer", d: "Asado a la cruz, sin apuro." },
                { p: photos.fogon, m: "Noche", d: "Fogón, guirnaldas y cielo de campo." },
              ].map((s) => (
                <li key={s.m} className="w-[64vw] shrink-0 snap-start sm:w-[38vw] lg:w-auto">
                  <Shot photo={s.p} className="aspect-[3/4]" sizes="(min-width: 1024px) 20vw, 64vw" />
                  <Plate className="mt-4">{s.m}</Plate>
                  <p className="mt-2.5 text-[0.98rem] leading-snug text-white/80">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Noche: headlights off, lights on ===== */}
        <section aria-labelledby="noche-titulo" className="bg-[#121413] pb-20 sm:pb-28">
          <div className="relative min-h-[88svh] overflow-hidden">
            <Image src={photos.casaNoche.src} alt={photos.casaNoche.alt} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-asfalto)_0%,transparent_25%,rgb(18_20_19/0.35)_60%,#121413_100%)]" />
            <div className={`${shell} relative flex min-h-[88svh] flex-col justify-end pb-8`}>
              <h2 id="noche-titulo" className="r-head max-w-[14ch] text-[clamp(2.4rem,5vw,4.4rem)] [text-shadow:0_2px_20px_rgb(0_0_0/0.6)]">
                Cuando baja el sol, <span className="text-vial-amarillo">se prende todo.</span>
              </h2>
            </div>
          </div>
          <div className={`${shell} mt-8 grid gap-4 lg:grid-cols-12`}>
            <p className="text-white/80 lg:col-span-4 lg:pr-6">
              Las guirnaldas de la galería, la salamandra y los fogoneros. La pileta queda iluminada entre los
              árboles, y adentro la casa entibia con leña.
            </p>
            <Shot photo={photos.piletaNoche} className="aspect-[4/3] lg:col-span-4" sizes="(min-width: 1024px) 32vw, 100vw" />
            <Shot photo={photos.salamandra} className="aspect-[4/3] lg:col-span-4" sizes="(min-width: 1024px) 32vw, 100vw" />
          </div>
        </section>

        {/* ===== Precaución: rural truths as warning signs ===== */}
        <section id="saber" aria-labelledby="saber-titulo" className="py-20 sm:py-28">
          <div className={shell}>
            <h2 id="saber-titulo" className="r-head max-w-[18ch] text-[clamp(2.3rem,4.6vw,4rem)]">
              Bueno saber antes de venir
            </h2>
            <p className="mt-4 max-w-[52ch] text-white/80">Es campo de verdad, y conviene llegar sabiendo cómo es.</p>
            <dl className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
              {practicalities.map(({ key, k, v }) => (
                <div key={key} className="flex flex-col items-start gap-2">
                  <Warning icon={warnIcons[key]} label={k} />
                  <dt className="r-sign mt-1 text-[1.35rem]">{k}</dt>
                  <dd className="text-[0.98rem] leading-snug text-white/80">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== Santiago + rating ===== */}
        <section aria-labelledby="anfitrion-titulo" className="bg-asfalto-2/60 py-20 sm:py-28">
          <div className={`${shell} grid gap-14 lg:grid-cols-2 lg:items-center`}>
            <div>
              <h2 id="anfitrion-titulo" className="r-head text-[clamp(2.2rem,4vw,3.4rem)]">Te recibe Santiago</h2>
              <p className="mt-4 max-w-[48ch] text-white/85">
                Es Superanfitrión y recibe huéspedes hace cuatro años. Responde todos los mensajes, casi siempre en menos
                de una hora, y en estadías largas coordina con vos el mantenimiento de la pileta y el parque.
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex items-center gap-2.5 rounded-[8px] bg-vial-verde px-5 py-3 font-extrabold text-vial-blanco no-underline transition-colors hover:bg-[#0d7d51]"
              >
                <WhatsappIcon className="size-5" />
                {WHATSAPP_DISPLAY}
              </a>
            </div>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
              {/* the top limit */}
              <div
                className="grid size-44 shrink-0 place-items-center rounded-full border-[16px] border-vial-rojo bg-vial-blanco text-[#111] shadow-[0_18px_40px_-20px_rgb(0_0_0/0.9)]"
                role="img"
                aria-label="Calificación 5,0 de 5"
              >
                <span className="r-sign text-[3.4rem]">5,0</span>
              </div>
              <div className="flex-1">
                <p className="text-[1.08rem] font-bold leading-snug">
                  5 reseñas, todas de 5 estrellas. Favorito entre huéspedes, entre el 10% mejor calificado.
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 border-t border-white/15">
                  {ratingCategories.map((k) => (
                    <div key={k} className="flex items-baseline justify-between border-b border-white/15 py-2.5">
                      <dt className="text-[0.95rem] text-white/80">{k}</dt>
                      <dd className="font-extrabold">5,0</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[0.85rem] text-white/55">Calificaciones de Airbnb, a diciembre de 2026.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Reservar ===== */}
        <section id="reservar" aria-labelledby="reservar-titulo" className="relative overflow-hidden">
          <Image src={photos.deckLuces.src} alt="" fill sizes="100vw" className="object-cover object-[50%_58%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-asfalto)_0%,rgb(29_31_30/0.6)_35%,rgb(29_31_30/0.9)_100%)]" />
          {/* the road ends here: a standing end-of-road sign, on its posts */}
          <Pass className="absolute right-[6%] top-[12%] hidden flex-col items-center lg:flex">
            <EndOfRoad />
            <div className="flex w-[260px] justify-between px-10" aria-hidden>
              <span className="h-[34svh] w-3 bg-[linear-gradient(90deg,#5b605c,#9aa09b,#5b605c)]" />
              <span className="h-[34svh] w-3 bg-[linear-gradient(90deg,#5b605c,#9aa09b,#5b605c)]" />
            </div>
          </Pass>
          <div className={`${shell} relative flex min-h-[88svh] flex-col justify-end gap-8 pb-24 pt-40`}>
            <h2 id="reservar-titulo" className="r-head max-w-[14ch] text-[clamp(2.8rem,7vw,6rem)]">
              Elegí la fecha. <span className="text-vial-amarillo">El fogón lo prendés vos.</span>
            </h2>
            <BookingSign layout="wide" heading="Reservá tu fin de semana" />
            <p className="text-[0.95rem] text-white/80">
              El precio y la reserva se confirman en{" "}
              <a href={LISTING_URL} target="_blank" rel="noopener" className="font-bold text-white underline">
                el anuncio de Airbnb
              </a>
              .
            </p>
            {/* phones: the sign stands at the very end of the road */}
            <Pass className="mt-6 flex flex-col items-center self-center lg:hidden">
              <EndOfRoad />
              <div className="flex w-[220px] justify-between px-8" aria-hidden>
                <span className="h-16 w-2.5 bg-[linear-gradient(90deg,#5b605c,#9aa09b,#5b605c)]" />
                <span className="h-16 w-2.5 bg-[linear-gradient(90deg,#5b605c,#9aa09b,#5b605c)]" />
              </div>
            </Pass>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#141615]">
        <div className={`${shell} flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between`}>
          <div>
            <p className="r-sign text-[1.5rem]">Refugio MBH</p>
            <p className="mt-2 text-[0.95rem] text-white/70">El Paraíso, Ramallo, Provincia de Buenos Aires</p>
          </div>
          <p className="r-plate text-white/70">{DOMAIN}</p>
        </div>
      </footer>

      <Odometer />
      <ProposalSwitcher current="B" />
    </>
  );
}
