import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { AmbientVideo } from "@/components/hero-video";
import { EucalyptusBorder } from "@/components/eucalyptus-border";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { OptionSwitcher } from "@/components/option-switcher";
import { Reveal } from "@/components/opciones/reveal";
import { LineBooking } from "@/components/opciones/booking";
import { CasaCarousel, Op2Header, PhotoCycler, SplitWords, Thread, type Slide } from "@/components/opciones/op2";
import { LISTING_URL, WHATSAPP_DISPLAY, photos, practicalities, ratingCategories, whatsappHref } from "@/lib/refugio";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const cap = "text-[0.72rem] font-medium uppercase tracking-[0.2em]";

/** The folio along the top edge of each spread: place on the left, credit on the right. */
function Folio({ credit, tone = "ink" }: { credit: string; tone?: "ink" | "mist" }) {
  const c = tone === "ink" ? "border-tinta/20 text-tinta-2" : "border-niebla/20 text-niebla/70";
  return (
    <div className={`${shell} relative z-10`}>
      <div className={`flex items-center justify-between gap-6 border-b py-4 ${cap} ${c}`}>
        <span>Refugio MBH · El Paraíso</span>
        <span className="hidden text-right sm:inline">{credit}</span>
      </div>
    </div>
  );
}

function Outline({
  href,
  children,
  tone = "ink",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "ink" | "mist";
  external?: boolean;
}) {
  const c =
    tone === "ink"
      ? "border-tinta/40 text-tinta hover:bg-tinta hover:text-niebla"
      : "border-niebla/60 text-niebla hover:bg-niebla hover:text-abeto-900";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`inline-flex items-center gap-2.5 rounded-full border px-6 py-3 no-underline transition-colors duration-300 ${cap} ${c}`}
    >
      {children}
    </a>
  );
}

const casa: Slide[] = [
  { title: "Living", photo: photos.living, text: "Sillón grande, salamandra a leña y ventanales que se abren a la galería. Para el invierno vienen dos cargas de leña incluidas; para el verano, aire split." },
  { title: "Cocina", photo: photos.cocina, text: "Equipada completa, con café, té, azúcar, sal y aceite de oliva esperándote. La comida la traés vos; el asado, mejor hacerlo afuera." },
  { title: "Dormitorios", photo: photos.dormitorio1, text: "Uno con cama queen. El otro es chiquito y sin placard, con dos camas de una plaza: pensado para dormir, ideal para chicos." },
  { title: "Galería", photo: photos.galeria, text: "El lugar de los mates, la picada y la siesta. Mesa para comer afuera y vista directa al parque y a los eucaliptos." },
];

const day = [
  { m: "Mañana", d: "Mate mirando el parque, con compañía.", photo: photos.perroVentana, off: "lg:mt-0" },
  { m: "Mediodía", d: "Pileta, sol y sombra de eucalipto.", photo: photos.piletaLarga, off: "lg:mt-20" },
  { m: "Tarde", d: "Caminata entre los árboles hasta el Paraná.", photo: photos.sendero, off: "lg:mt-8" },
  { m: "Atardecer", d: "Asado a la cruz, sin apuro.", photo: photos.asado, off: "lg:mt-28" },
  { m: "Noche", d: "Fogón, guirnaldas y cielo de campo.", photo: photos.fogon, off: "lg:mt-12" },
];

export default function Opcion2() {
  return (
    <>
      <Op2Header />
      <main>
        {/* ===== Hero: the name over the drone arrival, booking on one line ===== */}
        <section id="inicio" aria-labelledby="titulo" className="relative overflow-hidden bg-abeto-900 text-niebla">
          <div className="absolute inset-0 lg:hidden">
            <Image src={photos.heroVertical.src} alt={photos.heroVertical.alt} fill priority sizes="100vw" className="slow-zoom object-cover object-[50%_70%]" />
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
          {/* mist: a cool veil over the footage, deeper at top and bottom */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(30_38_29/0.62)_0%,rgb(30_38_29/0.38)_35%,rgb(30_38_29/0.45)_62%,rgb(30_38_29/0.92)_100%)]" />

          <div className={`${shell} relative flex min-h-[100svh] flex-col justify-between gap-10 pb-10 pt-28 sm:pt-32`}>
            <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
              <h1 id="titulo" className="nouveau text-[clamp(5rem,14vw,13rem)] text-niebla">
                <span className="line-mask" style={{ ["--d" as string]: "0.2s" }}>
                  <span>Refugio MBH</span>
                </span>
              </h1>
              <div className="soft-in w-full max-w-[1040px] text-left" style={{ ["--d" as string]: "0.7s" }}>
                <LineBooking />
              </div>
            </div>
            <div className="soft-in flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" style={{ ["--d" as string]: "0.9s" }}>
              <p className="max-w-[44ch] text-[1rem] leading-relaxed text-niebla/90">
                Una casita de madera recuperada en una hectárea privada de eucaliptos, a 200 metros del río Paraná.
                El Paraíso, Ramallo.
              </p>
              <p className={`${cap} flex items-center gap-2 text-niebla/85`}>
                <Star className="size-3.5 fill-oro text-oro" aria-hidden />
                <span className="tabular">5,0</span> · Superanfitrión
              </p>
            </div>
          </div>
        </section>

        {/* ===== LA CASA ===== */}
        <section id="casa" aria-labelledby="casa-titulo" className="relative scroll-mt-16 overflow-hidden bg-niebla pb-24 pt-20 sm:pb-32 sm:pt-24">
          <Thread d="M 6 0 C 4 14, 20 30, 36 28 S 64 30, 86 40 S 78 70, 62 78 S 72 96, 78 100" />
          <EucalyptusBorder side="right" className="absolute right-0 top-10 hidden h-[420px] w-auto text-abeto/50 lg:block" />
          <Folio credit="Fotos: anuncio de Airbnb" />
          <div className={`${shell} relative z-10 mt-14 grid gap-6 sm:mt-20 lg:grid-cols-2 lg:items-end`}>
            <Reveal as="h2" className="nouveau text-[clamp(3.6rem,8vw,7rem)]">
              <span id="casa-titulo">La casa</span>
            </Reveal>
            <Reveal delay={0.1} className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-tinta-2 lg:justify-self-end">
              Hecha a mano, tabla por tabla, con madera recuperada. Unos 60 m² más una galería grande: dos
              dormitorios, tres camas y baño y medio, para cuatro personas y hasta tres mascotas.
            </Reveal>
          </div>
          <div className="relative z-10 mt-16 sm:mt-20">
            <CasaCarousel slides={casa} />
          </div>
        </section>

        {/* ===== UNA HECTÁREA ===== */}
        <section id="lugar" aria-labelledby="lugar-titulo" className="relative scroll-mt-16 overflow-hidden bg-abeto pb-28 pt-20 text-niebla sm:pb-36 sm:pt-24">
          <Thread d="M 78 0 C 82 14, 96 24, 90 44 S 52 58, 40 50 S 10 40, 8 62 S 22 92, 14 100" />
          <Folio credit="Fotos: anuncio de Airbnb" tone="mist" />
          <div className={`${shell} relative z-10 mt-16 grid gap-x-10 gap-y-12 sm:mt-24 lg:grid-cols-12`}>
            <PhotoCycler photos={[photos.parque, photos.gimnasio, photos.hamacas, photos.perros]} className="aspect-[4/3.4] lg:col-span-6 lg:row-span-2" />
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
              <h2 id="lugar-titulo" className="nouveau relative z-10 text-[clamp(3.4rem,7vw,6.5rem)] lg:-ml-[22%]">
                <span className="block">Una hectárea</span>
                <span className="block text-niebla/70 lg:ml-[22%]">solo para ustedes</span>
              </h2>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="text-[1.02rem] leading-[1.7] text-niebla/85">
                Entre eucaliptos altos, con la pileta, el quincho y los fogones a pocos pasos de la galería. Todo lo
                que hay en el terreno es para los huéspedes.
              </p>
              <ul className={`flex flex-col gap-2.5 ${cap} text-niebla`}>
                <li>Pileta con playita de arena</li>
                <li>Quincho con baño y música</li>
                <li>Fogoneros</li>
                <li>Gimnasio techado</li>
                <li>Wifi Starlink</li>
                <li>Estacionamiento</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===== PILETA | FOGÓN ===== */}
        <section aria-label="La pileta y el fogón" className="relative overflow-hidden bg-niebla pb-24 pt-20 sm:pb-32 sm:pt-24">
          <Thread d="M 14 0 C 10 20, 30 30, 50 20 S 92 16, 94 42 S 60 78, 72 88 S 90 94, 88 100" />
          <Folio credit="Fotos: anuncio de Airbnb" />
          <div className="relative z-10 mt-12 sm:mt-16">
            <SplitWords
              items={[
                {
                  key: "pileta",
                  word: "Pileta",
                  photo: photos.piletaDeck,
                  text: "Grande, entre eucaliptos, con deck de madera, reposeras y una playita de arena poco profunda para los más chicos.",
                },
                {
                  key: "fogon",
                  word: "Fogón",
                  photo: photos.fogon,
                  text: "Fogoneros en el parque para terminar el día alrededor del fuego, y el quincho con baño y música para que el asado se estire.",
                },
              ]}
            />
          </div>
        </section>

        {/* ===== EL RÍO ===== */}
        <section id="rio" aria-labelledby="rio-titulo" className="relative scroll-mt-16 overflow-hidden bg-abeto pb-28 pt-20 text-niebla sm:pb-36 sm:pt-24">
          <Thread d="M 88 0 C 92 18, 70 30, 56 28 S 28 16, 18 34 S 40 74, 30 84 S 20 96, 24 100" />
          <Folio credit="Video: dron de Renzo" tone="mist" />
          <div className={`${shell} relative z-10 mt-16 grid gap-14 sm:mt-24 lg:grid-cols-2 lg:items-center lg:gap-20`}>
            <div>
              <Reveal as="h2" className="nouveau text-[clamp(4.5rem,11vw,10rem)]">
                <span id="rio-titulo" className="block">El río</span>
                <span className="block text-[0.42em] text-niebla/70">a 200 metros</span>
              </Reveal>
              <Reveal delay={0.1} className="mt-8 max-w-[44ch] text-[1.05rem] leading-[1.7] text-niebla/85">
                Se llega caminando, con acceso libre a la costa del Paraná. La posada del pueblo queda a una cuadra y
                media, y abre según la temporada.
              </Reveal>
              <dl className="mt-10 border-t border-niebla/25">
                {[
                  ["Río Paraná", "200 m a pie"],
                  ["Posada del pueblo", "150 m"],
                  ["Rosario", "1 h en auto"],
                  ["CABA", "2 h en auto"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 border-b border-niebla/25 py-4">
                    <dt className={`${cap} text-niebla/75`}>{k}</dt>
                    <dd className="tabular text-[1.1rem] text-niebla">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal kind="frame" className="relative aspect-[4/5] overflow-hidden bg-abeto-900" style={{ ["--rv-radius" as string]: "0px" }}>
              <AmbientVideo
                src="/video/cenital.mp4"
                poster="/img/cenital-poster.webp"
                label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
                className="absolute inset-0 size-full object-cover"
              />
            </Reveal>
          </div>
        </section>

        {/* ===== UN DÍA ===== */}
        <section aria-labelledby="dia-titulo" className="relative overflow-hidden bg-niebla pb-24 pt-20 sm:pb-32 sm:pt-24">
          <Thread d="M 24 0 C 26 14, 8 20, 10 36 S 48 46, 66 40 S 96 58, 82 76 S 66 94, 70 100" />
          <Folio credit="Fotos: anuncio de Airbnb" />
          <div className={`${shell} relative z-10 mt-14 sm:mt-20`}>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <Reveal as="h2" className="nouveau text-[clamp(3.6rem,8vw,7rem)]">
                <span id="dia-titulo">Un día</span>
              </Reveal>
              <Reveal delay={0.1} className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-tinta-2 lg:justify-self-end">
                No hay agenda. Pero si hubiera una, sería más o menos así: del mate en la galería al fogón, sin
                salir de la hectárea, salvo para ir al río.
              </Reveal>
            </div>
            <ol className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 sm:mt-20 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0">
              {day.map((s, i) => (
                <li key={s.m} className={`w-[66vw] shrink-0 snap-start sm:w-[40vw] lg:w-auto ${s.off}`}>
                  <Reveal kind="frame" delay={0.07 * i} className="relative aspect-[3/4] overflow-hidden bg-abeto-900" style={{ ["--rv-radius" as string]: "0px" }}>
                    <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 19vw, 66vw" className="object-cover" />
                  </Reveal>
                  <h3 className="nouveau mt-5 text-[2.4rem]">{s.m}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-tinta-2">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== BUENO SABER ===== */}
        <section id="llegar" aria-labelledby="llegar-titulo" className="relative scroll-mt-16 overflow-hidden bg-abeto pb-28 pt-20 text-niebla sm:pb-36 sm:pt-24">
          <Thread d="M 70 0 C 74 18, 92 28, 84 48 S 40 52, 30 66 S 36 92, 30 100" />
          <Folio credit="Datos del anuncio de Airbnb" tone="mist" />
          <div className={`${shell} relative z-10 mt-14 grid gap-12 sm:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div>
              <Reveal as="h2" className="nouveau text-[clamp(3.4rem,7vw,6.5rem)]">
                <span id="llegar-titulo">Bueno saber</span>
              </Reveal>
              <Reveal delay={0.1} className="mt-6 max-w-[40ch] text-[1.05rem] leading-[1.7] text-niebla/85">
                El Refugio está en El Paraíso, partido de Ramallo. Es campo de verdad, y conviene llegar sabiendo cómo
                es.
              </Reveal>
            </div>
            <dl className="grid gap-x-10 border-t border-niebla/25 sm:grid-cols-2">
              {practicalities.map(({ key, k, v }) => (
                <div key={key} className="border-b border-niebla/25 py-5">
                  <dt className={`${cap} text-oro`}>{k}</dt>
                  <dd className="mt-2 text-[0.98rem] leading-relaxed text-niebla/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== TE RECIBE SANTIAGO ===== */}
        <section aria-labelledby="anfitrion-titulo" className="relative overflow-hidden bg-niebla pb-24 pt-20 sm:pb-32 sm:pt-24">
          <Thread d="M 30 0 C 28 20, 52 24, 60 42 S 82 72, 100 62" />
          <Folio credit="Calificaciones de Airbnb, a diciembre de 2026" />
          <div className={`${shell} relative z-10 mt-14 grid gap-14 sm:mt-20 lg:grid-cols-2 lg:gap-20`}>
            <div className="grid gap-8 sm:grid-cols-[200px_1fr]">
              <Reveal kind="frame" className="relative aspect-[3/4] w-full max-w-[240px] overflow-hidden bg-abeto-900" style={{ ["--rv-radius" as string]: "0px" }}>
                <Image src={photos.cartelMbh.src} alt={photos.cartelMbh.alt} fill sizes="240px" className="object-cover" />
              </Reveal>
              <div>
                <h2 id="anfitrion-titulo" className="nouveau text-[clamp(3rem,5.4vw,4.8rem)]">
                  Te recibe Santiago
                </h2>
                <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-[1.7] text-tinta-2">
                  Es Superanfitrión y recibe huéspedes hace cuatro años. Responde todos los mensajes, casi siempre en
                  menos de una hora, y en estadías largas coordina con vos el mantenimiento de la pileta y el parque.
                </p>
                <div className="mt-7">
                  <Outline href={whatsappHref()} external>
                    <WhatsappIcon className="size-4" />
                    {WHATSAPP_DISPLAY}
                  </Outline>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-end gap-6">
                <p className="nouveau tabular text-[8rem] leading-[0.8]">5,0</p>
                <p className="pb-2 text-[1rem] leading-snug text-tinta-2">
                  5 reseñas, todas de 5 estrellas.
                  <br />
                  Favorito entre huéspedes, entre el 10% mejor calificado.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 border-t border-tinta/20 sm:grid-cols-3">
                {ratingCategories.map((k) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 border-b border-tinta/20 py-3.5 pr-6">
                    <dt className="text-[0.95rem] text-tinta-2">{k}</dt>
                    <dd className="tabular text-[0.95rem] font-medium">5,0</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ===== ¿PREGUNTAS? the close ===== */}
        <section id="reservar" aria-labelledby="reservar-titulo" className="scroll-mt-16 bg-abeto text-niebla">
          <div className="grid lg:min-h-[100svh] lg:grid-cols-2">
            <div className="relative min-h-[60svh] bg-abeto-900 lg:min-h-0">
              <Image src={photos.casaHoraAzul.src} alt={photos.casaHoraAzul.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_55%]" />
            </div>
            <div className="relative flex flex-col justify-between gap-12 overflow-hidden px-5 py-16 sm:px-12 sm:py-20 lg:px-16">
              <EucalyptusBorder side="right" className="absolute right-0 top-0 h-[54%] w-auto text-oro/60" />
              <div className={`relative flex items-center justify-between gap-6 border-b border-niebla/20 pb-4 ${cap} text-niebla/70`}>
                <span>Refugio MBH · El Paraíso</span>
                <span>Reservas</span>
              </div>
              <div className="relative">
                <h2 id="reservar-titulo" className="nouveau text-[clamp(4rem,9vw,8.5rem)]">
                  ¿Preguntas?
                </h2>
                <dl className="mt-8 grid max-w-[520px] gap-4 text-[1rem]">
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className={`${cap} w-28 text-niebla/70`}>WhatsApp</dt>
                    <dd>
                      <a href={whatsappHref()} target="_blank" rel="noopener" className="text-niebla underline decoration-niebla/40 hover:decoration-oro">
                        {WHATSAPP_DISPLAY}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className={`${cap} w-28 text-niebla/70`}>Airbnb</dt>
                    <dd>
                      <a href={LISTING_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-niebla underline decoration-niebla/40 hover:decoration-oro">
                        Ver el anuncio <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className={`${cap} w-28 text-niebla/70`}>Dónde</dt>
                    <dd className="text-niebla/90">El Paraíso, Ramallo, Provincia de Buenos Aires</dd>
                  </div>
                </dl>
              </div>
              <div className="relative">
                <LineBooking tone="fir" compact />
              </div>
              <p className={`relative ${cap} pb-12 text-niebla/55 sm:pb-0`}>
                Fotos del anuncio de Airbnb · Videos con dron de Renzo · Propuesta de sitio, opción 2
              </p>
            </div>
          </div>
        </section>
      </main>
      <OptionSwitcher current="2" />
    </>
  );
}
