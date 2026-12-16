import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bath,
  BedDouble,
  Bug,
  Car,
  Droplets,
  Dumbbell,
  Flame,
  Hammer,
  Leaf,
  Music,
  PawPrint,
  Star,
  Trees,
  Users,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AmbientVideo } from "@/components/hero-video";
import { EucalyptusBorder } from "@/components/eucalyptus-border";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { OptionSwitcher } from "@/components/option-switcher";
import { Reveal } from "@/components/opciones/reveal";
import { CardBooking } from "@/components/opciones/booking";
import { AerialButton, Op1Nav } from "@/components/opciones/op1";
import { LISTING_URL, WHATSAPP_DISPLAY, photos, practicalities, ratingCategories, whatsappHref } from "@/lib/refugio";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

/** A photograph in a rounded frame that opens as it enters the view. */
function Framed({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  radius = 22,
  position,
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  radius?: number;
  position?: string;
  delay?: number;
}) {
  return (
    <Reveal
      kind="frame"
      delay={delay}
      className={`relative overflow-hidden bg-lino-2 ${className}`}
      style={{ borderRadius: radius, ["--rv-radius" as string]: `${radius}px` }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
    </Reveal>
  );
}

function Pill({
  href,
  children,
  tone = "olive",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "olive" | "outline" | "outline-light";
  external?: boolean;
}) {
  const cls =
    tone === "olive"
      ? "bg-musgo text-lino hover:bg-musgo-claro"
      : tone === "outline"
        ? "border border-tinta/30 text-tinta hover:border-musgo hover:text-musgo"
        : "border border-lino/60 text-lino hover:border-lino hover:bg-lino/10";
  const disc = tone === "olive" ? "bg-lino text-musgo" : tone === "outline" ? "bg-musgo text-lino" : "bg-lino text-musgo-900";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-medium no-underline transition-colors duration-300 ${cls}`}
    >
      {children}
      <span className={`grid size-9 place-items-center rounded-full transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 ${disc}`}>
        <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
      </span>
    </a>
  );
}

const doors = [
  { href: "#casa", t: "La casa", photo: photos.living, pos: "50% 55%" },
  { href: "#lugar", t: "La pileta", photo: photos.piletaDeck, pos: "50% 60%" },
  { href: "#noche", t: "El fogón", photo: photos.fogon, pos: "50% 50%" },
];

const rooms = [
  { photo: photos.living, k: "Living", v: "Salamandra a leña y ventanales a la galería." },
  { photo: photos.cocina, k: "Cocina", v: "Equipada para cuatro, con café, té y aceite." },
  { photo: photos.dormitorio1, k: "2 dormitorios", v: "Uno con queen; otro con dos camas de una plaza." },
  { photo: photos.galeria, k: "Galería", v: "Mesa afuera y vista directa al parque." },
  { photo: photos.perroVentana, k: "Mascotas", v: "Bienvenidas, hasta tres por estadía." },
];

const land: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: Waves, t: "Pileta entre eucaliptos", d: "Grande, con una playita de arena poco profunda para los más chicos." },
  { icon: Music, t: "Quincho", d: "Con baño propio y equipo de música, para que el asado se estire." },
  { icon: Flame, t: "Fogoneros", d: "Para terminar el día alrededor del fuego." },
  { icon: Dumbbell, t: "Gimnasio completo", d: "Techado y abierto al parque, con barra, discos y anillas." },
];

const practicalIcons: Record<string, LucideIcon> = {
  camino: Car,
  mascotas: PawPrint,
  bebes: Baby,
  wifi: Wifi,
  agua: Droplets,
  mosquitos: Bug,
  toallas: Waves,
  biodigestores: Leaf,
};

export default function Opcion1() {
  return (
    <>
      <Op1Nav />
      <main>
        {/* ===== Hero: the arrival inside a rounded frame ===== */}
        <section id="inicio" aria-labelledby="titulo" className="p-2 sm:p-3">
          <div className="relative min-h-[88svh] overflow-hidden rounded-[28px] bg-musgo-900 lg:min-h-[max(640px,calc(100svh-112px))]">
            <div className="absolute inset-0 lg:hidden">
              <Image
                src={photos.heroVertical.src}
                alt={photos.heroVertical.alt}
                fill
                priority
                sizes="100vw"
                className="slow-zoom object-cover object-[50%_72%]"
              />
            </div>
            <div className="absolute inset-0 hidden lg:block">
              <AmbientVideo
                src="/video/llegada.mp4"
                media="(min-width: 1024px)"
                poster="/img/llegada-poster.webp"
                label="Vuelo de dron entre los eucaliptos hasta la casita de madera"
                className="slow-zoom size-full object-cover"
              />
            </div>
            {/* scrims: left for the title, top for the nav, bottom for the doors */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_30_20/0.55)_0%,transparent_26%,transparent_52%,rgb(23_30_20/0.7)_100%)] lg:bg-[linear-gradient(90deg,rgb(23_30_20/0.72)_0%,rgb(23_30_20/0.35)_42%,transparent_68%),linear-gradient(180deg,rgb(23_30_20/0.5)_0%,transparent_22%,transparent_70%,rgb(23_30_20/0.55)_100%)]" />

            <div className={`${shell} relative flex min-h-[88svh] flex-col justify-end gap-8 pb-36 pt-28 lg:min-h-[max(640px,calc(100svh-112px))] lg:pb-48`}>
              <h1 id="titulo" className="display text-[clamp(3.4rem,8.2vw,6rem)] leading-[0.98] text-lino">
                <span className="line-mask" style={{ ["--d" as string]: "0.15s" }}>
                  <span>Madera.</span>
                </span>
                <span className="line-mask" style={{ ["--d" as string]: "0.3s" }}>
                  <span>Monte.</span>
                </span>
                <span className="line-mask" style={{ ["--d" as string]: "0.45s" }}>
                  <span>Río.</span>
                </span>
              </h1>
              <p className="soft-in max-w-[38ch] text-[1.05rem] leading-relaxed text-lino/90 sm:text-[1.15rem]" style={{ ["--d" as string]: "0.7s" }}>
                Una casita de madera recuperada en una hectárea privada de eucaliptos, a 200 metros del
                Paraná.
              </p>
              <div className="soft-in flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "0.85s" }}>
                <Pill href="#reservar">Ver disponibilidad</Pill>
                <AerialButton className="lg:hidden !size-[104px] [&_svg]:!opacity-90" />
              </div>
            </div>

            <div className="soft-in absolute right-[14%] top-[40%] hidden lg:block" style={{ ["--d" as string]: "1.1s" }}>
              <AerialButton />
            </div>

            <ul className="soft-in absolute bottom-44 right-10 hidden items-center gap-4 text-[0.9rem] text-lino lg:flex" style={{ ["--d" as string]: "1s" }}>
              {[
                { icon: Trees, t: "Privado" },
                { icon: Hammer, t: "Hecho a mano" },
                { icon: Waves, t: "Junto al río" },
              ].map(({ icon: Icon, t }, i) => (
                <li key={t} className="flex items-center gap-4">
                  {i > 0 ? <span className="h-px w-8 bg-lino/50" aria-hidden /> : null}
                  <span className="flex items-center gap-2">
                    <Icon className="size-[18px]" strokeWidth={1.3} aria-hidden />
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* three doors break over the frame's lower edge */}
          <div className={`${shell} relative z-10 -mt-28 grid gap-8 lg:-mt-36 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,0.95fr)] lg:items-start lg:gap-5`}>
            <ul className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-2 lg:contents">
              {doors.map((d, i) => (
                <li key={d.t} className="w-[70vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto">
                  <Reveal delay={0.08 * i}>
                    <a
                      href={d.href}
                      className="group relative block aspect-[4/3.3] overflow-hidden rounded-[22px] border-[5px] border-lino bg-lino-2 no-underline shadow-[0_18px_40px_-22px_rgb(23_35_27/0.55)]"
                    >
                      <Image
                        src={d.photo.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 24vw, 70vw"
                        className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                        style={{ objectPosition: d.pos }}
                      />
                      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(23_30_20/0.72)_100%)]" aria-hidden />
                      <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                        <span className="display text-[1.55rem] leading-none text-lino">{d.t}</span>
                        <span className="grid size-9 place-items-center rounded-full border border-lino/60 text-lino transition-colors duration-300 group-hover:bg-lino group-hover:text-musgo-900">
                          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
                        </span>
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={0.24} className="lg:self-start lg:pl-4 lg:pt-[176px]">
              <h2 className="display text-[1.55rem] leading-tight">Todo, para ustedes solos</h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-tinta-2">
                La casa, la galería, el quincho, la pileta y la hectárea entera. Nada se comparte.
              </p>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9rem] text-tinta-2">
                <span className="inline-flex items-center gap-0.5" aria-label="5 de 5 estrellas">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-3.5 fill-oro text-oro" aria-hidden />
                  ))}
                </span>
                <span className="tabular font-medium text-tinta">5,0</span>
                <span>· 5 reseñas</span>
              </p>
              <p className="mt-1 text-[0.9rem] text-tinta-2">Superanfitrión · Favorito entre huéspedes</p>
            </Reveal>
          </div>
        </section>

        {/* ===== Plan the stay: the booking card on a photograph ===== */}
        <section id="reservar" aria-labelledby="plan-titulo" className={`${shell} relative scroll-mt-24 py-24 sm:py-32`}>
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.5fr] lg:items-center lg:gap-16">
            <Reveal className="flex flex-col gap-6">
              <h2 id="plan-titulo" className="display text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[1.04]">
                Hecha a mano, con madera recuperada.
              </h2>
              <p className="prose-measure text-[1.075rem] leading-[1.7] text-tinta-2">
                Tabla por tabla. Unos 60 m² de casa más una galería grande, en una hectárea de eucaliptos a
                dos horas de Buenos Aires y a una de Rosario.
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-tinta/15 pt-6 text-[0.95rem]">
                {[
                  { icon: Users, t: "4 huéspedes" },
                  { icon: BedDouble, t: "2 dormitorios, 3 camas" },
                  { icon: Bath, t: "1,5 baños" },
                  { icon: PawPrint, t: "Hasta 3 mascotas" },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Icon className="size-[18px] text-musgo" strokeWidth={1.3} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <div>
                <Pill href="#casa" tone="outline">
                  Recorrer la casa
                </Pill>
              </div>
            </Reveal>

            <div className="relative">
              <Framed
                src={photos.galeria.src}
                alt={photos.galeria.alt}
                className="aspect-[4/3] lg:ml-[150px] lg:aspect-[16/11]"
                sizes="(min-width: 1024px) 48vw, 100vw"
                radius={28}
              />
              <Reveal
                delay={0.15}
                className="relative z-10 mx-3 -mt-20 rounded-[22px] bg-white p-5 shadow-[0_24px_50px_-26px_rgb(23_35_27/0.5)] sm:mx-auto sm:max-w-[420px] lg:absolute lg:left-0 lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[360px] lg:-translate-y-1/2"
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-[12px]">
                    <Image src={photos.casaNoche.src} alt="" fill sizes="56px" className="object-cover" />
                  </div>
                  <h3 className="display text-[1.5rem] leading-[1.05]">Planeá tu escapada</h3>
                </div>
                <CardBooking />
                <p className="text-[0.8rem] leading-snug text-tinta-2">
                  Te llevamos al anuncio de Airbnb con tus fechas para ver el precio, o le escribís a Santiago.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===== The house, room by room: a strip of photographs on the olive band ===== */}
        <section id="casa" aria-labelledby="casa-titulo" className="scroll-mt-20 px-2 sm:px-3">
          <div className="relative overflow-hidden rounded-[28px] bg-musgo-900 py-20 text-lino sm:py-28">
            <div className={shell}>
              <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                <Reveal as="h2" className="display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02]">
                  <span id="casa-titulo">Adentro, madera y ventanales.</span>
                </Reveal>
                <Reveal delay={0.1} className="prose-measure text-[1.05rem] leading-[1.7] text-lino/80 lg:justify-self-end">
                  Living con salamandra, cocina equipada, dos dormitorios y una galería grande para los mates y la
                  siesta. Para el invierno, dos cargas de leña incluidas; para el verano, aire split.
                </Reveal>
              </div>

              <ul className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-2 sm:mt-20 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
                {rooms.map((r, i) => (
                  <li key={r.k} className="w-[62vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto">
                    <Framed src={r.photo.src} alt={r.photo.alt} className="aspect-[4/5]" sizes="(min-width: 1024px) 19vw, 62vw" radius={18} delay={0.07 * i} />
                    <h3 className="mt-4 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-lino">{r.k}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-snug text-lino/75">{r.v}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===== The land ===== */}
        <section id="lugar" aria-labelledby="lugar-titulo" className={`${shell} scroll-mt-20 py-24 sm:py-32`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <Reveal as="h2" className="display max-w-[14ch] text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02]">
              <span id="lugar-titulo">Una hectárea, solo para ustedes.</span>
            </Reveal>
            <Reveal delay={0.1} className="prose-measure text-[1.05rem] leading-[1.7] text-tinta-2 lg:justify-self-end">
              Entre eucaliptos altos, con la pileta, el quincho y los fogones a pocos pasos de la galería. Todo lo
              que hay en el terreno es para los huéspedes.
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-12 md:grid-rows-[auto_auto] lg:gap-5">
            <Framed
              src={photos.piletaDeck.src}
              alt={photos.piletaDeck.alt}
              className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto md:min-h-[560px]"
              sizes="(min-width: 768px) 58vw, 100vw"
              radius={28}
            />
            <Framed
              src={photos.gimnasio.src}
              alt={photos.gimnasio.alt}
              className="aspect-[16/10] md:col-span-5"
              sizes="(min-width: 768px) 40vw, 100vw"
              delay={0.08}
            />
            <div className="grid grid-cols-2 gap-4 md:col-span-5 lg:gap-5">
              <Framed src={photos.perros.src} alt={photos.perros.alt} className="aspect-square" sizes="(min-width: 768px) 20vw, 50vw" delay={0.14} />
              <Framed src={photos.hamacas.src} alt={photos.hamacas.alt} className="aspect-square" sizes="(min-width: 768px) 20vw, 50vw" delay={0.2} />
            </div>
          </div>

          <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-tinta/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {land.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={0.06 * i} className="flex gap-4">
                <Icon className="mt-1 size-[22px] shrink-0 text-musgo" strokeWidth={1.25} aria-hidden />
                <div>
                  <dt className="display text-[1.3rem] leading-tight">{t}</dt>
                  <dd className="mt-1.5 text-[0.97rem] leading-relaxed text-tinta-2">{d}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ===== At night: the photograph with a sage card ===== */}
        <section id="noche" aria-labelledby="noche-titulo" className="scroll-mt-20 px-2 sm:px-3">
          <div className="relative overflow-hidden rounded-[28px] bg-musgo-900">
            <Framed
              src={photos.deckLuces.src}
              alt={photos.deckLuces.alt}
              className="!absolute inset-0"
              sizes="100vw"
              radius={28}
              position="50% 58%"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_35%,rgb(23_30_20/0.45)_100%)]" aria-hidden />
            <div className={`${shell} relative flex min-h-[78svh] items-end py-10 sm:items-center sm:py-16 lg:justify-end`}>
              <Reveal className="w-full max-w-[460px] rounded-[22px] bg-salvia p-7 text-tinta sm:p-9">
                <h2 id="noche-titulo" className="display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.04]">
                  Cuando baja el sol, se prende todo.
                </h2>
                <p className="mt-4 text-[1.02rem] leading-[1.7] text-tinta/80">
                  Las guirnaldas de la galería, la salamandra y los fogoneros. La pileta queda iluminada entre los
                  árboles, y adentro la casa entibia con leña.
                </p>
                <p className="mt-5 flex items-center gap-2.5 border-t border-tinta/15 pt-5 text-[0.95rem] text-tinta/85">
                  <Flame className="size-[18px] text-musgo" strokeWidth={1.3} aria-hidden />
                  Dos cargas de leña incluidas en invierno.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===== The river, from above ===== */}
        <section id="rio" aria-labelledby="rio-titulo" className={`${shell} scroll-mt-20 py-24 sm:py-32`}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
            <Reveal className="order-2 lg:order-1">
              <h2 id="rio-titulo" className="display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02]">
                El río está a 200 metros.
              </h2>
              <p className="prose-measure mt-6 text-[1.075rem] leading-[1.7] text-tinta-2">
                Se llega caminando, con acceso libre a la costa del Paraná. La posada del pueblo queda a una
                cuadra y media, y abre según la temporada.
              </p>
              <dl className="mt-10 grid grid-cols-2 border-t border-tinta/15">
                {[
                  ["Río Paraná", "200 m a pie"],
                  ["Posada", "150 m"],
                  ["Rosario", "1 h en auto"],
                  ["CABA", "2 h en auto"],
                ].map(([k, v], i) => (
                  <div key={k} className={`border-b border-tinta/15 py-5 ${i % 2 === 0 ? "pr-6" : "border-l pl-6"}`}>
                    <dt className="text-[0.85rem] text-tinta-2">{k}</dt>
                    <dd className="display tabular mt-1 text-[1.7rem] leading-none">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal kind="frame" className="relative order-1 aspect-[4/5] overflow-hidden rounded-[28px] bg-musgo-900 lg:order-2" style={{ ["--rv-radius" as string]: "28px" }}>
              <AmbientVideo
                src="/video/cenital.mp4"
                poster="/img/cenital-poster.webp"
                label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
                className="absolute inset-0 size-full object-cover"
              />
            </Reveal>
          </div>
        </section>

        {/* ===== Good to know ===== */}
        <section id="llegar" aria-labelledby="llegar-titulo" className="scroll-mt-20 bg-lino-2/60 py-24 sm:py-32">
          <div className={shell}>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <Reveal as="h2" className="display text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[1.04]">
                <span id="llegar-titulo">Bueno saber antes de venir</span>
              </Reveal>
              <Reveal delay={0.1} className="prose-measure text-[1.05rem] leading-[1.7] text-tinta-2 lg:justify-self-end">
                El Refugio está en El Paraíso, partido de Ramallo. Es campo de verdad, y conviene llegar sabiendo
                cómo es.
              </Reveal>
            </div>
            <dl className="mt-14 grid gap-x-10 border-t border-tinta/15 sm:grid-cols-2 lg:grid-cols-4">
              {practicalities.map(({ key, k, v }) => {
                const Icon = practicalIcons[key];
                return (
                  <div key={key} className="flex gap-4 border-b border-tinta/15 py-6">
                    <Icon className="mt-0.5 size-5 shrink-0 text-musgo" strokeWidth={1.3} aria-hidden />
                    <div>
                      <dt className="text-[1rem] font-semibold">{k}</dt>
                      <dd className="mt-1 text-[0.96rem] leading-relaxed text-tinta-2">{v}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* ===== Host and rating ===== */}
        <section aria-labelledby="anfitrion-titulo" className={`${shell} py-24 sm:py-32`}>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="flex flex-col gap-7 sm:flex-row">
              <div className="relative aspect-[4/5] w-full max-w-[220px] shrink-0 overflow-hidden rounded-[22px]">
                <Image src={photos.cartelMbh.src} alt={photos.cartelMbh.alt} fill sizes="220px" className="object-cover" />
              </div>
              <div>
                <h2 id="anfitrion-titulo" className="display text-[clamp(2.2rem,3.6vw,3.1rem)] leading-[1.06]">
                  Te recibe Santiago
                </h2>
                <p className="prose-measure mt-5 text-[1.05rem] leading-[1.7] text-tinta-2">
                  Es Superanfitrión y recibe huéspedes hace cuatro años. Responde todos los mensajes, casi
                  siempre en menos de una hora.
                </p>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-tinta/25 py-2.5 pl-4 pr-5 text-[0.95rem] font-medium no-underline transition-colors duration-200 hover:border-musgo hover:text-musgo"
                >
                  <WhatsappIcon className="size-[18px] text-musgo" />
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex items-end gap-5">
                <p className="display tabular text-[5rem] leading-[0.85]">5,0</p>
                <p className="pb-1 text-[1rem] leading-snug text-tinta-2">
                  5 reseñas, todas de 5 estrellas.
                  <br />
                  Favorito entre huéspedes, entre el 10% mejor calificado.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 border-t border-tinta/15 sm:grid-cols-3">
                {ratingCategories.map((k) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 border-b border-tinta/15 py-3.5 pr-6">
                    <dt className="text-[0.95rem] text-tinta-2">{k}</dt>
                    <dd className="tabular text-[0.95rem] font-medium">5,0</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[0.85rem] text-tinta-2/80">Calificaciones de Airbnb, a diciembre de 2026.</p>
            </Reveal>
          </div>
        </section>

        {/* ===== How to book: two ways, on the house at night ===== */}
        <section aria-labelledby="como-titulo" className="px-2 sm:px-3">
          <div className="relative overflow-hidden rounded-[28px] bg-musgo-900">
            <Image src={photos.casaHoraAzul.src} alt="" fill sizes="100vw" className="object-cover object-[50%_55%]" />
            <div className="absolute inset-0 bg-musgo-900/55" aria-hidden />
            <div className={`${shell} relative py-20 sm:py-28`}>
              <Reveal as="h2" className="display text-center text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02] text-lino">
                <span id="como-titulo">¿Cómo reservar?</span>
              </Reveal>
              <div className="mx-auto mt-12 grid max-w-[880px] gap-5 sm:grid-cols-2">
                <Reveal className="flex flex-col rounded-[22px] bg-salvia p-7 text-tinta sm:p-8">
                  <h3 className="display text-[1.9rem] leading-tight">Por Airbnb</h3>
                  <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-tinta/80">
                    Elegís las fechas en el anuncio, ves el precio y confirmás la reserva ahí mismo.
                  </p>
                  <div className="mt-7">
                    <Pill href={LISTING_URL} external>
                      Ir al anuncio
                    </Pill>
                  </div>
                </Reveal>
                <Reveal delay={0.1} className="flex flex-col rounded-[22px] bg-salvia p-7 text-tinta sm:p-8">
                  <h3 className="display text-[1.9rem] leading-tight">Por WhatsApp</h3>
                  <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-tinta/80">
                    Le escribís a Santiago con tus fechas y lo que quieras saber. Suele responder en menos de una
                    hora.
                  </p>
                  <div className="mt-7">
                    <Pill href={whatsappHref()} external>
                      Escribir a Santiago
                    </Pill>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Long stays, with the eucalyptus branch ===== */}
        <section aria-labelledby="largas-titulo" className={`${shell} py-24 sm:py-32`}>
          <div className="relative grid overflow-hidden rounded-[28px] bg-musgo p-3 text-lino md:grid-cols-[1fr_1.1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] md:aspect-auto md:min-h-[360px]">
              <Image src={photos.piletaNoche.src} alt={photos.piletaNoche.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative flex flex-col justify-center px-6 py-10 sm:px-12">
              <EucalyptusBorder side="right" className="absolute -right-3 top-0 h-full w-auto text-lino/35" />
              <h2 id="largas-titulo" className="display relative max-w-[14ch] text-[clamp(2.2rem,3.6vw,3rem)] leading-[1.04]">
                Quedate más tiempo.
              </h2>
              <p className="relative mt-4 max-w-[38ch] text-[1.02rem] leading-[1.7] text-lino/85">
                En estadías largas, Santiago coordina con vos el mantenimiento de la pileta y del parque.
              </p>
              <div className="relative mt-7">
                <Pill href={whatsappHref("Hola Santiago, vi la web del Refugio MBH y quería consultar por una estadía larga.")} tone="outline-light" external>
                  Consultar una estadía larga
                </Pill>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-tinta/15">
        <div className={`${shell} flex flex-col gap-6 py-10 pb-20 sm:flex-row sm:items-end sm:justify-between sm:pb-10`}>
          <div>
            <p className="display text-[1.6rem] leading-none">Refugio MBH</p>
            <p className="mt-3 text-[0.95rem] text-tinta-2">El Paraíso, Ramallo, Provincia de Buenos Aires</p>
          </div>
          <div className="flex flex-col gap-2 text-[0.85rem] text-tinta-2 sm:items-end">
            <a
              href={LISTING_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-[0.95rem] text-tinta no-underline hover:text-musgo"
            >
              Ver el anuncio en Airbnb <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
            </a>
            <p>Fotos del anuncio de Airbnb · Videos con dron de Renzo</p>
            <p>Propuesta de sitio, opción 1 · diciembre de 2026</p>
          </div>
        </div>
      </footer>
      <OptionSwitcher current="1" />
    </>
  );
}
