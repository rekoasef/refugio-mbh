import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Baby,
  Bath,
  BedDouble,
  Bug,
  Car,
  Droplets,
  Dumbbell,
  Flame,
  Leaf,
  PawPrint,
  Star,
  Trees,
  Users,
  Waves,
  Wifi,
  Music,
  type LucideIcon,
  ShieldCheck,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { AmbientVideo } from "@/components/hero-video";
import { BookingForm, LISTING_URL } from "@/components/booking-form";
import { RiverLine } from "@/components/river-line";
import { EucalyptusBorder } from "@/components/eucalyptus-border";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { RadevMark } from "@/components/radev-mark";
import { WHATSAPP_DISPLAY, airbnb, whatsappHref } from "@/lib/refugio";

/* ---------- small building blocks ---------- */

function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] bg-bosque-800 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

function Fact({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <li className="flex flex-col items-center gap-2.5 px-3 text-center sm:px-5">
      <Icon className="size-6 text-bronce-claro" strokeWidth={1.25} aria-hidden />
      <span className="label leading-snug text-crema/85">{children}</span>
    </li>
  );
}

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

/* ---------- page ---------- */

export default function Home() {
  return (
    <>
      <SiteNav whatsapp />
      <main className="overflow-x-clip">
        {/* ===== Hero: the drone arrives ===== */}
        <section id="inicio" className="relative overflow-hidden">
          {/* Phones: a sharp vertical photo; the landscape drone video only loads on wide screens */}
          <div className="absolute inset-x-0 top-0 h-[64svh] min-h-[480px] lg:hidden">
            <Image
              src="/img/hero-noche-vertical.webp"
              alt="La casita entre eucaliptos a la hora azul, con guirnaldas de luces encendidas"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_70%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_20_15/0.7)_0%,rgb(11_20_15/0.35)_45%,transparent_62%,var(--color-bosque-900)_100%)]" />
          </div>
          <div className="absolute inset-0 hidden lg:block">
            <AmbientVideo
              src="/video/llegada.mp4"
              media="(min-width: 1024px)"
              poster="/img/llegada-poster.webp"
              label="Vuelo de dron entre los eucaliptos hasta la casita de madera"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_20_15/0.88)_0%,rgb(11_20_15/0.55)_38%,rgb(11_20_15/0.1)_70%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_20_15/0.55)_0%,transparent_22%,transparent_55%,var(--color-bosque-900)_100%)]" />
          </div>

          {/* the eucalyptus grows in from the margins; a soft shade lets the right one read over the sunlit trees */}
          <div className="absolute right-0 top-0 hidden h-[75svh] w-[34vw] bg-[radial-gradient(ellipse_75%_70%_at_100%_25%,rgb(11_20_15/0.78),rgb(11_20_15/0.35)_55%,transparent_80%)] lg:block" />
          <EucalyptusBorder side="right" className="absolute right-0 top-14 h-[26svh] w-auto text-bronce-claro/80 lg:top-16 lg:h-[46svh] lg:text-bronce-claro/90" />
          <EucalyptusBorder side="left" className="absolute left-0 top-16 hidden h-[30svh] w-auto text-bronce-claro/80 lg:block" />

          <div
            className={`${shell} relative grid content-end gap-5 pb-10 pt-20 sm:gap-7 lg:min-h-[100svh] lg:pt-32 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-14 lg:pb-14`}
          >
            <div className="contents lg:flex lg:flex-col lg:gap-7">
              {/* on phones this block reserves the photo's height so the house shows below the text */}
              <div className="order-1 flex min-h-[47svh] flex-col gap-5 sm:min-h-[52svh] lg:min-h-0 lg:gap-7">
                <h1 className="display max-w-[13ch] text-[clamp(2.45rem,6.4vw,5.6rem)] leading-[1.02] text-crema">
                  Una casita de madera a unos 200&nbsp;metros del Paraná
                </h1>
                <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-crema/90 sm:text-[1.2rem]">
                  Una hectárea privada entre eucaliptos, con pileta, quincho y fogón. En Estrella
                  Federal, un barrio cerrado con guardia en El Paraíso, Ramallo.
                </p>
              </div>
              <div className="order-4">
                <a
                  href="#casa"
                  className="group inline-flex items-center gap-3 rounded-full border border-crema/50 py-2 pl-6 pr-2 text-[0.95rem] font-medium text-crema no-underline transition-colors duration-200 hover:border-bronce hover:text-bronce-claro"
                >
                  Recorrer la casa
                  <span className="grid size-9 place-items-center rounded-full bg-bronce text-bosque-950 transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5">
                    <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden />
                  </span>
                </a>
              </div>
              <ul className="order-5 mt-2 grid max-w-[640px] lg:mt-4 grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-crema/20">
                <Fact icon={Trees}>1 hectárea privada</Fact>
                <Fact icon={Waves}>Pileta entre eucaliptos</Fact>
                <Fact icon={Flame}>Quincho y fogones</Fact>
                <Fact icon={PawPrint}>Hasta 3 mascotas</Fact>
              </ul>
            </div>

            {/* Booking card: the working action, in the first viewport */}
            <aside
              aria-labelledby="reserva-hero"
              className="order-3 rounded-[22px] border border-crema/15 bg-bosque-900/75 p-4 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)] backdrop-blur-md sm:p-5"
            >
              <div className="mb-4 flex items-center gap-4">
                <div className="relative hidden size-[68px] shrink-0 overflow-hidden rounded-[14px] sm:block">
                  <Image
                    src="/img/casa-noche.webp"
                    alt=""
                    fill
                    sizes="68px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 id="reserva-hero" className="display text-[1.5rem] leading-tight text-crema">
                    Elijan sus fechas
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[0.9rem] text-crema/80">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Star className="size-3.5 fill-bronce text-bronce" aria-hidden />
                      <span className="tabular font-medium text-crema">{airbnb.rating}</span> · {airbnb.reviews} reseñas
                    </span>
                    <span className="whitespace-nowrap">· Favorito entre huéspedes</span>
                  </p>
                </div>
              </div>
              <BookingForm whatsapp />
              <p className="text-[0.8rem] leading-snug text-crema/60">
                Los llevamos al anuncio de Airbnb con sus fechas para ver el precio, o nos escriben por
                WhatsApp.
              </p>
            </aside>
          </div>
        </section>

        {/* ===== The walk to the river threads the house and the land ===== */}
          {/* Intro */}
          <section className={`${shell} py-24 sm:py-32`}>
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-crema/15">
              <div className="flex flex-col gap-6 lg:pr-16">
                <h2 className="display text-[clamp(2.2rem,3.6vw,3.25rem)] leading-[1.08] text-crema">
                  Hecha a mano, con madera recuperada.
                </h2>
                <p className="prose-measure text-[1.075rem] leading-[1.7] text-crema/80">
                  Tabla por tabla. Y nada se comparte: la casa, la galería, el quincho, la pileta y la
                  hectárea entera quedan para ustedes solos.
                </p>
              </div>
              <div className="flex flex-col gap-6 lg:pl-16">
                <h2 className="display text-[clamp(2.2rem,3.6vw,3.25rem)] leading-[1.08] text-crema">
                  Para cuatro, y para el perro.
                </h2>
                <p className="prose-measure text-[1.075rem] leading-[1.7] text-crema/80">
                  Unos 60 m² de casa más una galería grande. Dos dormitorios, tres camas y baño y
                  medio. Las mascotas son bienvenidas, hasta tres por estadía.
                </p>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                  {[
                    { icon: Users, t: "4 huéspedes" },
                    { icon: BedDouble, t: "2 dormitorios" },
                    { icon: Bath, t: "1,5 baños" },
                    { icon: PawPrint, t: "3 mascotas" },
                  ].map(({ icon: Icon, t }) => (
                    <li key={t} className="flex items-center gap-2.5 text-[0.95rem] text-crema/90">
                      <Icon className="size-5 text-bronce" strokeWidth={1.25} aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

        <RiverLine>
          {/* The house, room by room */}
          <section id="casa" aria-labelledby="casa-titulo" className={`${shell} relative pb-24 sm:pb-36`}>
            <EucalyptusBorder side="right" className="absolute right-[calc(50%-50vw)] top-[-40px] hidden h-[560px] w-auto text-bronce/60 md:block" />
            <h2
              id="casa-titulo"
              data-river="f:0.82"
              className="display mb-16 max-w-[16ch] text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.02] text-crema sm:mb-24"
            >
              Adentro, madera y ventanales.
            </h2>

            <div className="flex flex-col gap-24 sm:gap-36">
              <article data-river="gap" className="grid items-center gap-8 md:grid-cols-12 md:gap-0">
                <Photo
                  src="/img/living.webp"
                  alt="Living con sillón blanco en L, salamandra, estantería de madera y ventanales hacia la galería"
                  className="aspect-[4/3] md:col-span-7"
                  sizes="(min-width: 768px) 58vw, 100vw"
                />
                <div className="md:col-span-4 md:col-start-9">
                  <h3 className="display text-[2.1rem] leading-tight text-crema">El living mira al parque</h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.7] text-crema/80">
                    Sillón grande, salamandra a leña y ventanales que se abren a la galería. Y para
                    el verano, aire split.
                  </p>
                </div>
              </article>

              <article data-river="gap" className="grid items-center gap-8 md:grid-cols-12 md:gap-0">
                <div className="order-2 md:order-1 md:col-span-4">
                  <h3 className="display text-[2.1rem] leading-tight text-crema">Cocina para cuatro</h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.7] text-crema/80">
                    Equipada completa, con café, té, azúcar, sal y aceite de oliva esperándolos. La
                    comida la traen ustedes; el asado, mejor hacerlo afuera.
                  </p>
                </div>
                <Photo
                  src="/img/cocina.webp"
                  alt="Cocina con mesada gris, heladera de acero y ventana grande hacia los árboles"
                  className="order-1 aspect-[4/3] md:order-2 md:col-span-7 md:col-start-6"
                  sizes="(min-width: 768px) 58vw, 100vw"
                />
              </article>

              <article data-river="gap" className="grid items-end gap-8 md:grid-cols-12 md:gap-0">
                <Photo
                  src="/img/dormitorio-1.webp"
                  alt="Dormitorio principal con cama queen y ventana con cortinas de lino"
                  className="aspect-[4/5] md:col-span-4"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <Photo
                  src="/img/dormitorio-2.webp"
                  alt="Dormitorio chico con dos camas de una plaza"
                  className="hidden aspect-[4/5] md:col-span-3 md:col-start-6 md:mb-20 md:block"
                  sizes="25vw"
                />
                <div className="md:col-span-3 md:col-start-10 md:mb-6">
                  <h3 className="display text-[2.1rem] leading-tight text-crema">Dos dormitorios</h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.7] text-crema/80">
                    Uno con cama queen. El otro es chiquito y sin placard, con dos camas de una plaza:
                    pensado para dormir, ideal para chicos.
                  </p>
                </div>
              </article>

              <article data-river="gap" className="grid items-center gap-8 md:grid-cols-12 md:gap-0">
                <div className="order-2 md:order-1 md:col-span-4">
                  <h3 className="display text-[2.1rem] leading-tight text-crema">La galería</h3>
                  <p className="mt-4 text-[1.05rem] leading-[1.7] text-crema/80">
                    El lugar de los mates, la picada y la siesta. Mesa para comer afuera y vista
                    directa al parque y a los eucaliptos.
                  </p>
                </div>
                <Photo
                  src="/img/galeria-vista.webp"
                  alt="Vista desde adentro hacia la galería de madera, con mesa y el parque verde atrás"
                  className="order-1 aspect-[4/3] md:order-2 md:col-span-7 md:col-start-6"
                  sizes="(min-width: 768px) 58vw, 100vw"
                />
              </article>
            </div>
          </section>

          {/* The land */}
          <section id="lugar" data-river="margin" aria-labelledby="lugar-titulo" className={`${shell} pb-24 sm:pb-32`}>
            <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[22px] bg-papel p-8 text-tinta sm:p-12">
                <h2 id="lugar-titulo" className="display text-[clamp(2.2rem,3.6vw,3.1rem)] leading-[1.06]">
                  Una hectárea, solo para ustedes.
                </h2>
                <ul className="mt-9 divide-y divide-tinta/15">
                  {[
                    {
                      icon: ShieldCheck,
                      t: "Barrio cerrado con guardia",
                      d: "El Refugio está dentro de Estrella Federal, con seguridad privada.",
                    },
                    {
                      icon: Waves,
                      t: "Pileta entre eucaliptos",
                      d: "Grande, con una playita húmeda poco profunda para los más chicos.",
                    },
                    {
                      icon: Music,
                      t: "Quincho",
                      d: "Con baño propio y equipo de música, para que el asado se estire.",
                    },
                    {
                      icon: Flame,
                      t: "Fogoneros",
                      d: "Dos carretillas de leña incluidas todo el año, para la parrilla y el fogón.",
                    },
                    {
                      icon: Dumbbell,
                      t: "Gimnasio completo",
                      d: "Techado y abierto al parque, con barra, discos y anillas.",
                    },
                  ].map(({ icon: Icon, t, d }) => (
                    <li key={t} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-papel-2">
                        <Icon className="size-5 text-tinta" strokeWidth={1.4} aria-hidden />
                      </span>
                      <div>
                        <h3 className="display text-[1.4rem] leading-tight">{t}</h3>
                        <p className="mt-1 text-[1rem] leading-relaxed text-tinta-2">{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Photo
                src="/img/pileta-deck.webp"
                alt="Pileta rectangular con deck de madera y reposeras, rodeada de eucaliptos altos"
                className="min-h-[420px] lg:min-h-0"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-[1.5fr_0.8fr_0.8fr]">
              <Photo
                src="/img/gimnasio.webp"
                alt="Gimnasio bajo techo con piso verde, rack de discos y anillas"
                className="col-span-2 aspect-[4/3] md:col-span-1 md:aspect-auto"
                sizes="(min-width: 768px) 48vw, 100vw"
              />
              <Photo
                src="/img/perros.webp"
                alt="Un perro de pelo rojizo parado en el pasto y otro blanco echado al sol"
                className="aspect-[3/4]"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
              <Photo
                src="/img/hamacas.webp"
                alt="Dos hamacas paraguayas naranjas colgadas entre eucaliptos"
                className="aspect-[3/4]"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </div>
          </section>
        {/* ===== From above: the river is close ===== */}
        <section aria-labelledby="arriba-titulo" className="relative overflow-hidden">
          <div className="relative lg:h-[78svh] lg:min-h-[520px]">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto">
              <AmbientVideo
                src="/video/cenital.mp4"
                poster="/img/cenital-poster.webp"
                label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-bosque-900)_0%,rgb(11_20_15/0.1)_22%,rgb(11_20_15/0.25)_55%,var(--color-bosque-900)_93%)] -bottom-px" />
              <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(11_20_15/0.75)_0%,transparent_60%)] lg:block" />
            </div>
            <div className={`${shell} relative -mt-14 flex flex-col gap-10 pb-14 lg:mt-0 lg:h-full lg:flex-row lg:items-end lg:justify-between`}>
              <div className="max-w-[34rem]">
                <h2 id="arriba-titulo" data-river="end" className="display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.02] text-crema">
                  El río está a unos 200&nbsp;metros.
                </h2>
                <p className="mt-5 max-w-[44ch] text-[1.1rem] leading-[1.7] text-crema/90">
                  Se llega caminando, con acceso libre a la costa del Paraná. La posada del barrio
                  también queda a unos 200 metros, y abre según la temporada.
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-x-10 gap-y-5 rounded-[20px] border border-crema/15 bg-bosque-950/55 p-6 backdrop-blur-sm sm:grid-cols-4 lg:grid-cols-2">
                {[
                  ["Río Paraná", "Unos 200 m a pie"],
                  ["Posada del barrio", "Unos 200 m"],
                  ["Rosario", "1 h en auto"],
                  ["CABA", "2 h a 2 h 30 en auto"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-crema/65">{k}</dt>
                    <dd className="display tabular mt-1 text-[1.45rem] text-crema">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        </RiverLine>

        {/* ===== A day, from mate to fire: the ground cools into blue hour ===== */}
        <section
          aria-labelledby="dia-titulo"
          className="bg-[linear-gradient(180deg,var(--color-bosque-900)_0%,var(--color-bosque-900)_20%,var(--color-noche-800)_75%,var(--color-noche-900)_100%)] pb-28 pt-24 sm:pt-32"
        >
          <div className={`${shell} relative`}>
            <EucalyptusBorder side="right" className="absolute -top-48 right-[calc(50%-50vw)] hidden h-[360px] w-auto text-bronce/60 md:block" />
            <div className="relative grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <h2 id="dia-titulo" className="display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.02] text-crema">
                Un día en el Refugio
              </h2>
              <p className="prose-measure text-[1.075rem] leading-[1.7] text-crema/80 lg:justify-self-end">
                No hay agenda. Pero si hubiera una, sería más o menos así: del mate en la galería al
                fogón, sin salir de la hectárea, salvo para ir al río.
              </p>
            </div>

            <ol className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 sm:mt-20 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
              {[
                { src: "/img/perro-ventana.webp", m: "Mañana", d: "Mate mirando el parque, con compañía.", alt: "Un perro mira el parque por el ventanal", off: "lg:mt-0" },
                { src: "/img/pileta-larga.webp", m: "Mediodía", d: "Pileta, sol y sombra de eucalipto.", alt: "Pileta larga y angosta bajo un cielo azul", off: "lg:mt-16" },
                { src: "/img/sendero-sol.webp", m: "Tarde", d: "Caminata entre los árboles hasta el Paraná.", alt: "Sendero entre árboles con el sol filtrándose", off: "lg:mt-6" },
                { src: "/img/asado-cruz.webp", m: "Atardecer", d: "Asado a la cruz, sin apuro.", alt: "Carne asándose a la cruz sobre el fuego", off: "lg:mt-24" },
                { src: "/img/fogon.webp", m: "Noche", d: "Fogón, guirnaldas y cielo de campo.", alt: "Fogón encendido de troncos en el parque de noche", off: "lg:mt-10" },
              ].map((s) => (
                <li key={s.m} className={`w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto ${s.off}`}>
                  <Photo src={s.src} alt={s.alt} className="aspect-[3/4]" sizes="(min-width: 1024px) 20vw, 72vw" />
                  <h3 className={`display mt-5 text-[1.75rem] leading-none ${s.m === "Noche" ? "text-brasa" : "text-crema"}`}>{s.m}</h3>
                  <p className="mt-2 text-[1rem] leading-relaxed text-crema/75">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Night ===== */}
        <section aria-labelledby="noche-titulo" className="relative overflow-hidden bg-noche-900 pb-28 sm:pb-36">
          {/* at night the branch takes the ember light */}
          <EucalyptusBorder side="right" className="absolute bottom-6 right-0 hidden h-[40%] w-auto text-brasa/60 lg:block" />
          <div className={`${shell} relative grid gap-5 lg:grid-cols-12`}>
            <Photo
              src="/img/casa-hora-azul.webp"
              alt="La casita iluminada por dentro al anochecer, bajo un cielo violeta"
              className="aspect-[3/4] lg:col-span-4"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
            <Photo
              src="/img/pileta-noche.webp"
              alt="La pileta de noche reflejando las guirnaldas de luces y los árboles"
              className="aspect-[3/4] lg:col-span-4 lg:mt-20"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
            <Photo
              src="/img/salamandra.webp"
              alt="Salamandra encendida, con una copa de vino y una caja de bombones"
              className="hidden aspect-[3/4] lg:col-span-4 lg:mt-8 lg:block"
              sizes="33vw"
            />
            <div className="lg:col-span-7 lg:mt-14">
              <h2 id="noche-titulo" className="display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.02] text-crema">
                Cuando baja el sol, <span className="text-brasa">se prende todo.</span>
              </h2>
            </div>
            <p className="prose-measure text-[1.075rem] leading-[1.7] text-crema/80 lg:col-span-4 lg:col-start-9 lg:mt-16">
              Las guirnaldas de la galería, la salamandra y los fogoneros. La pileta queda
              iluminada entre los árboles, y adentro la casa entibia con leña.
            </p>
          </div>
        </section>

        {/* ===== Good to know ===== */}
        <section id="llegar" aria-labelledby="llegar-titulo" className="bg-noche-900 pb-24 sm:pb-32">
          <div className={`${shell} grid gap-5 lg:grid-cols-[0.8fr_1.2fr]`}>
            <div className="flex flex-col gap-5">
              <Photo
                src="/img/cartel-paraiso.webp"
                alt="Cartel verde de ruta que indica El Paraíso, al atardecer"
                className="aspect-[4/5]"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
            <div className="rounded-[22px] bg-papel p-8 text-tinta sm:p-12">
              <h2 id="llegar-titulo" className="display text-[clamp(2.2rem,3.6vw,3.1rem)] leading-[1.06]">
                Bueno saber antes de venir
              </h2>
              <p className="prose-measure mt-5 text-[1.05rem] leading-[1.7] text-tinta-2">
                El Refugio está en Estrella Federal, un barrio cerrado con guardia en El Paraíso,
                partido de Ramallo: a entre 2 h y 2 h 30 de CABA y a 1 hora de Rosario. Es campo de verdad, y conviene llegar sabiendo cómo es.
              </p>
              <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {[
                  { icon: Car, k: "El camino", v: "Los últimos 5 km son de tierra. Con lluvia fuerte puede costar entrar: consulten antes." },
                  { icon: PawPrint, k: "Mascotas", v: "Hasta tres por estadía." },
                  { icon: Baby, k: "Con bebés", v: "Cuna, silla alta y bañerita, avisando al reservar." },
                  { icon: Wifi, k: "Conexión", v: "Wifi Starlink, rápido para trabajar o ver una película." },
                  { icon: Droplets, k: "Agua", v: "De pozo, potable, con ablandador." },
                  { icon: Bug, k: "Mosquitos", v: "Es zona de río: traigan repelente, sobre todo en verano." },
                  { icon: Waves, k: "Toallas", v: "Hay para el baño. Para la pileta, traigan las suyas." },
                  { icon: Leaf, k: "Biodigestores", v: "No hay cloacas: el papel va al cesto, no al inodoro." },
                ].map(({ icon: Icon, k, v }) => (
                  <div key={k} className="flex gap-4">
                    <Icon className="mt-1 size-5 shrink-0 text-tinta" strokeWidth={1.4} aria-hidden />
                    <div>
                      <dt className="text-[1rem] font-semibold">{k}</dt>
                      <dd className="mt-1 text-[0.98rem] leading-relaxed text-tinta-2">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ===== Host and rating ===== */}
        <section aria-labelledby="anfitrion-titulo" className="bg-noche-900 pb-28 sm:pb-36">
          <div className={`${shell} grid gap-12 border-t border-crema/15 pt-20 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
            <div className="flex gap-6">
              <div className="relative hidden size-36 shrink-0 overflow-hidden rounded-[20px] sm:block">
                <Image
                  src="/img/cartel-mbh.webp"
                  alt="Cartel de madera con las letras MBH en la entrada, entre los árboles"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 id="anfitrion-titulo" className="display text-[clamp(2.2rem,3.6vw,3.1rem)] leading-[1.06] text-crema">
                  Los recibimos
                </h2>
                <p className="prose-measure mt-5 text-[1.075rem] leading-[1.7] text-crema/80">
                  Santiago es Superanfitrión y recibe huéspedes hace cuatro años. Respondemos todos los
                  mensajes, casi siempre en menos de una hora, y en estadías largas coordinamos con
                  ustedes el mantenimiento de la pileta y el parque.
                </p>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-crema/40 py-2.5 pl-4 pr-5 text-[0.95rem] font-medium text-crema no-underline transition-colors duration-200 hover:border-bronce hover:text-bronce-claro"
                >
                  <WhatsappIcon className="size-[18px] text-bronce" />
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>

            <div>
              <div className="flex items-end gap-5">
                <p className="display tabular text-[5rem] leading-[0.85] text-crema">{airbnb.rating}</p>
                <p className="pb-1 text-[1rem] leading-snug text-crema/80">
                  {airbnb.reviews} reseñas, todas de 5 estrellas.
                  <br />
                  Favorito entre huéspedes,
                  <br />
                  entre el 10% mejor calificado.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 border-t border-crema/15 sm:grid-cols-3">
                {airbnb.categories.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 border-b border-crema/15 py-3.5 pr-6">
                    <dt className="text-[0.95rem] text-crema/75">{k}</dt>
                    <dd className="tabular text-[0.95rem] font-medium text-crema">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[0.85rem] text-crema/55">Calificaciones de Airbnb, a {airbnb.asOf}.</p>
            </div>
          </div>

          <ul aria-label="Reseñas de huéspedes" className={`${shell} mt-16 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-crema/15`}>
            {airbnb.quotes.map((q) => (
              <li key={q.name} className="md:px-8">
                <blockquote className="display text-[1.55rem] leading-[1.3] text-crema">“{q.text}”</blockquote>
                <p className="mt-4 text-[0.95rem] text-crema/70">{q.name}, en Airbnb</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Close: book ===== */}
        <section id="reservar" aria-labelledby="reservar-titulo" className="relative overflow-hidden">
          <Image
            src="/img/deck-luces.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_58%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-noche-900)_0%,rgb(11_17_28/0.55)_35%,rgb(11_17_28/0.85)_100%)]" />
          <EucalyptusBorder side="left" className="absolute left-0 top-10 hidden h-[60%] w-auto text-brasa/60 md:block" />
          <div className={`${shell} relative flex min-h-[86svh] flex-col justify-end gap-10 pb-16 pt-40`}>
            <h2 id="reservar-titulo" className="display max-w-[12ch] text-[clamp(3rem,7vw,6rem)] leading-[0.98] text-crema">
              Prendan el <span className="text-brasa">fogón.</span>
            </h2>
            <div className="rounded-[22px] bg-papel p-5 text-tinta sm:p-7">
              <BookingForm tone="paper" layout="row" whatsapp />
              <p className="text-[0.85rem] text-tinta-2">
                El precio y la reserva se confirman en{" "}
                <a href={LISTING_URL} target="_blank" rel="noopener" className="font-medium text-tinta underline">
                  el anuncio de Airbnb
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-noche-900">
        <div className={`${shell} flex flex-col gap-6 border-t border-crema/15 py-10 sm:flex-row sm:items-end sm:justify-between`}>
          <div>
            <p className="display text-[1.6rem] leading-none text-crema">
              Refugio <span className="text-bronce">MBH</span>
            </p>
            <p className="mt-3 text-[0.95rem] text-crema/70">Barrio cerrado Estrella Federal, El Paraíso, Ramallo, Provincia de Buenos Aires</p>
          </div>
          <div className="flex flex-col gap-2 text-[0.85rem] text-crema/60 sm:items-end">
            <a
              href={LISTING_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-[0.95rem] text-crema no-underline hover:text-bronce-claro"
            >
              Ver el anuncio en Airbnb <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
            </a>
          </div>
        </div>
        <div className={`${shell} flex justify-center pb-8`}>
          <a
            href="https://www.radev.tech"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2.5 py-2 text-[0.85rem] text-crema/60 no-underline transition-colors hover:text-crema"
          >
            Página desarrollada por RAdev <RadevMark />
          </a>
        </div>
      </footer>
    </>
  );
}
