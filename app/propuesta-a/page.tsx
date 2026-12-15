import Image from "next/image";
import { Star } from "lucide-react";
import { PictoGlyph, type PictoName } from "@/components/folleto/pictos";
import { Cupon } from "@/components/folleto/cupon";
import { Unfold } from "@/components/folleto/unfold";
import { RouteMap } from "@/components/folleto/route-map";
import { ProposalSwitcher } from "@/components/proposal-switcher";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import {
  DOMAIN,
  LISTING_URL,
  WHATSAPP_DISPLAY,
  photos,
  practicalities,
  ratingCategories,
  whatsappHref,
  type Photo,
} from "@/lib/refugio";

const shell = "mx-auto w-full max-w-[1320px] px-4 sm:px-8";

/* ---------- brochure atoms ---------- */

/** A photograph printed on the brochure, with its white paper border. */
function Print({
  photo,
  className = "",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  tilt = "",
}: {
  photo: Photo;
  className?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  tilt?: string;
}) {
  return (
    <figure className={`f-print ${tilt} ${className}`}>
      <div className={`relative overflow-hidden bg-hoja-2 ${ratio}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </figure>
  );
}

/** Round ink pictogram, the brochure's icon system. */
function Picto({ icon, ink = "rio", size = "md" }: { icon: PictoName; ink?: "rio" | "sol" | "hoja"; size?: "md" | "lg" }) {
  const bg = ink === "rio" ? "bg-rio text-hoja" : ink === "sol" ? "bg-sol text-tinta-f" : "bg-hoja text-rio";
  const s = size === "lg" ? "size-16" : "size-12";
  const i = size === "lg" ? "size-10" : "size-[30px]";
  return (
    <span className={`grid shrink-0 place-items-center rounded-full ${bg} ${s}`}>
      <PictoGlyph name={icon} className={i} />
    </span>
  );
}

const icons: Record<string, PictoName> = {
  camino: "auto",
  mascotas: "pata",
  bebes: "cuna",
  wifi: "senal",
  agua: "gota",
  mosquitos: "mosquito",
  toallas: "toalla",
  biodigestores: "hoja",
};

/* ---------- page ---------- */

export default function PropuestaA() {
  return (
    <>
      {/* masthead: the top band of the brochure */}
      <header className="bg-rio text-hoja">
        <nav aria-label="Principal" className={`${shell} flex h-16 items-center justify-between gap-4 sm:h-[72px]`}>
          <a href="#tapa" className="f-display text-[1.5rem] leading-none text-hoja no-underline sm:text-[1.75rem]">
            Refugio <span className="text-sol-claro">MBH</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {[
              ["#adentro", "La casa"],
              ["#hectarea", "La hectárea"],
              ["#llegar", "Cómo llegar"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="f-label text-hoja/90 no-underline hover:text-sol-claro">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#cupon-tapa"
            className="rounded-full bg-sol px-5 py-2.5 text-[0.95rem] font-bold text-tinta-f no-underline transition-colors hover:bg-[#d9521b]"
          >
            Reservar
          </a>
        </nav>
      </header>

      <main>
        {/* ===== Tapa: the cover ===== */}
        <section id="tapa" aria-labelledby="tapa-titulo" className="bg-rio pb-6 sm:pb-10">
          <div className={`${shell} grid gap-3 lg:grid-cols-[1fr_400px] lg:gap-0`}>
            <div className="f-fold relative overflow-hidden rounded-t-[18px] bg-sol px-5 pb-8 pt-8 text-tinta-f sm:px-10 sm:pt-12 lg:rounded-l-[18px] lg:rounded-tr-none lg:pb-12">
              <div className="f-halftone-rio pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full opacity-60" aria-hidden />
              <h1 id="tapa-titulo" className="f-display relative z-10 max-w-[12ch] text-[clamp(2.7rem,7vw,6rem)] text-rio mix-blend-multiply">
                Una casita de madera a 200&nbsp;metros del Paraná
              </h1>

              <div className="relative mt-6 grid items-end gap-10 sm:-mt-3 sm:grid-cols-[1.25fr_0.75fr] sm:gap-8">
                <div className="relative">
                  <Print photo={photos.casaNoche} priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 46vw, 92vw" tilt="-rotate-[1.2deg]" />
                  {/* the stamp, over the photo's corner on phones */}
                  <div className="absolute -bottom-8 -right-1 grid size-28 rotate-[8deg] place-items-center rounded-full border-[3px] border-dashed border-hoja bg-rio text-center shadow-[0_10px_20px_-10px_rgb(0_0_0/0.6)] sm:hidden" aria-hidden>
                    <p className="f-display px-3 text-[0.95rem] leading-[1.05] text-hoja">
                      Toda la hectárea
                      <br />
                      <span className="text-sol-claro">para ustedes</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-5">
                  {/* the stamp, beside the photo on wider screens */}
                  <div className="relative z-10 -ml-7 hidden size-40 rotate-[8deg] place-items-center self-start rounded-full border-[3px] border-dashed border-hoja bg-rio text-center mix-blend-multiply sm:grid">
                    <p className="f-display px-3 text-[1.15rem] leading-[1.05] text-hoja">
                      Toda la hectárea
                      <br />
                      <span className="text-sol-claro">para ustedes</span>
                    </p>
                  </div>
                  <p className="hidden max-w-[34ch] text-[1.08rem] font-medium leading-snug text-tinta-f sm:block">
                    En El Paraíso, Ramallo: pileta entre eucaliptos, quincho, fogones y el río a una
                    caminata. A dos horas de Buenos Aires y a una de Rosario.
                  </p>
                </div>
              </div>
            </div>

            <aside
              id="cupon-tapa"
              aria-labelledby="cupon-tapa-titulo"
              className="flex flex-col justify-between gap-6 rounded-b-[18px] bg-rio-2 p-4 sm:p-6 lg:rounded-l-none lg:rounded-r-[18px] lg:p-7"
            >
              <Cupon headingId="cupon-tapa-titulo" heading="Elegí tus fechas" />
              {/* the brochure's timetable: how far, and the honest last stretch */}
              <dl className="hidden grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[0.98rem] text-hoja lg:grid">
                <dt className="f-label pt-0.5 text-hoja/70">Desde CABA</dt>
                <dd className="font-semibold">2 horas en auto</dd>
                <dt className="f-label pt-0.5 text-hoja/70">Desde Rosario</dt>
                <dd className="font-semibold">1 hora en auto</dd>
                <dt className="f-label pt-0.5 text-hoja/70">Al final</dt>
                <dd className="font-semibold">5 km de tierra</dd>
                <dt className="f-label pt-0.5 text-hoja/70">Al río</dt>
                <dd className="font-semibold">200 m a pie</dd>
              </dl>
              <div className="grid gap-3 border-t-2 border-dashed border-hoja/30 pt-5 text-[0.95rem] text-hoja/90">
              <p className="flex items-center gap-2">
                <Star className="size-4 fill-sol-claro text-sol-claro" aria-hidden />
                <span>
                  <strong className="font-bold">5,0</strong> en Airbnb · Favorito entre huéspedes
                </span>
              </p>
              <p className="flex items-center gap-2">
                <WhatsappIcon className="size-4 text-sol-claro" />
                <span>Santiago contesta casi siempre en menos de una hora.</span>
              </p>
              </div>
            </aside>
          </div>

          {/* service legend: the pictogram strip */}
          <ul className={`${shell} mt-6 grid grid-cols-2 gap-x-4 gap-y-5 text-hoja sm:mt-8 sm:grid-cols-3 lg:grid-cols-6`}>
            {([
              { icon: "arbol", t: "1 hectárea privada" },
              { icon: "pileta", t: "Pileta con playita" },
              { icon: "fuego", t: "Quincho y fogones" },
              { icon: "pata", t: "Hasta 3 mascotas" },
              { icon: "personas", t: "Hasta 4 personas" },
              { icon: "senal", t: "Wifi Starlink" },
            ] satisfies { icon: PictoName; t: string }[]).map(({ icon, t }) => (
              <li key={t} className="flex items-center gap-3">
                <Picto icon={icon} ink="hoja" />
                <span className="text-[0.98rem] font-semibold leading-tight">{t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Adentro: the inside spread unfolds ===== */}
        <section id="adentro" aria-labelledby="adentro-titulo" className="py-20 sm:py-28">
          <div className={shell}>
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <h2 id="adentro-titulo" className="f-display text-[clamp(2.4rem,5vw,4.4rem)] text-rio">
                Hecha a mano, con madera recuperada.
              </h2>
              <p className="max-w-[52ch] text-[1.1rem] lg:pb-2">
                Tabla por tabla. Y nada se comparte: la casa, la galería, el quincho, la pileta y la hectárea
                entera quedan para ustedes solos.
              </p>
            </div>

            <Unfold className="mt-12 grid gap-3 [perspective:1800px] lg:grid-cols-3 lg:gap-0">
              {/* left panel */}
              <article className="f-panel f-panel-left f-fold flex flex-col gap-5 rounded-[18px] bg-rio p-5 text-hoja sm:p-7 lg:rounded-r-none">
                <Print photo={photos.living} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 92vw" />
                <div>
                  <h3 className="f-display text-[2rem] text-hoja">El living mira al parque</h3>
                  <p className="mt-2 text-hoja/90">
                    Sillón grande, salamandra a leña y ventanales que se abren a la galería. Para el
                    invierno vienen dos cargas de leña incluidas; para el verano, aire split.
                  </p>
                </div>
                <Print photo={photos.galeria} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 30vw, 92vw" className="mt-auto" />
                <p className="-mt-2 text-[0.95rem] text-hoja/85">
                  <strong className="font-bold text-hoja">La galería:</strong> mates, picada y siesta,
                  con mesa para comer afuera.
                </p>
              </article>

              {/* middle panel */}
              <article className="f-panel f-fold flex flex-col gap-5 rounded-[18px] bg-[#f4f5ef] p-5 sm:p-7 lg:rounded-none">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="f-display text-[2rem] text-rio">Para cuatro, y para el perro</h3>
                  <Picto icon="pata" ink="sol" />
                </div>
                <p>
                  Unos 60 m² de casa más una galería grande. Dos dormitorios, tres camas y baño y medio.
                </p>
                <dl className="grid grid-cols-3 divide-x-2 divide-dashed divide-rio/30 border-y-2 border-dashed border-rio/30 py-4 text-center">
                  {[
                    ["4", "huéspedes"],
                    ["2", "dormitorios"],
                    ["1,5", "baños"],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <dt className="sr-only">{l}</dt>
                      <dd>
                        <span className="f-display block text-[2.6rem] text-sol">{n}</span>
                        <span className="f-label text-tinta-f/75">{l}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
                  <Print photo={photos.dormitorio1} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 17vw, 50vw" />
                  <Print photo={photos.dormitorio2} ratio="aspect-[3/4]" sizes="(min-width: 1024px) 13vw, 40vw" tilt="rotate-[1.5deg] mt-6" />
                </div>
                <p className="text-[0.98rem]">
                  <strong className="font-bold">Dos dormitorios.</strong> Uno con cama queen. El otro es
                  chiquito y sin placard, con dos camas de una plaza: ideal para chicos.
                </p>
              </article>

              {/* right panel */}
              <article className="f-panel f-panel-right flex flex-col gap-5 rounded-[18px] bg-sol p-5 text-tinta-f sm:p-7 lg:rounded-l-none">
                <Print photo={photos.cocina} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 92vw" />
                <div>
                  <h3 className="f-display text-[2rem] text-tinta-f">Cocina para cuatro</h3>
                  <p className="mt-2 text-tinta-f">
                    Equipada completa, con café, té, azúcar, sal y aceite esperándote. La comida
                    la traés vos; el asado, mejor hacerlo afuera.
                  </p>
                </div>
                <ul className="mt-auto grid gap-3 border-t-2 border-dashed border-tinta-f/30 pt-5">
                  {([
                    { icon: "cama", t: "Tres camas, baño y medio" },
                    { icon: "fuego", t: "Salamandra con leña incluida" },
                    { icon: "cuna", t: "Cuna y silla alta, avisando" },
                  ] satisfies { icon: PictoName; t: string }[]).map(({ icon, t }) => (
                    <li key={t} className="flex items-center gap-3 font-semibold">
                      <Picto icon={icon} ink="hoja" />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Unfold>
          </div>
        </section>

        {/* ===== La hectárea ===== */}
        <section id="hectarea" aria-labelledby="hectarea-titulo" className="relative overflow-hidden bg-rio py-20 text-hoja sm:py-28">
          <div className="f-halftone-sol pointer-events-none absolute -left-40 bottom-[-180px] size-[560px] rounded-full opacity-40" aria-hidden />
          <div className={`${shell} relative grid gap-12 lg:grid-cols-12 lg:gap-8`}>
            <div className="lg:col-span-5">
              <h2 id="hectarea-titulo" className="f-display text-[clamp(2.4rem,5vw,4.4rem)] text-hoja">
                Una hectárea, <span className="text-sol-claro">solo para ustedes.</span>
              </h2>
              <ol className="mt-10 grid gap-7">
                {([
                  { icon: "pileta", t: "Pileta entre eucaliptos", d: "Grande, con una playita de arena poco profunda para los más chicos." },
                  { icon: "musica", t: "Quincho", d: "Con baño propio y equipo de música, para que el asado se estire." },
                  { icon: "fuego", t: "Fogoneros", d: "Para terminar el día alrededor del fuego." },
                  { icon: "pesas", t: "Gimnasio completo", d: "Techado y abierto al parque, con barra, discos y anillas." },
                ] satisfies { icon: PictoName; t: string; d: string }[]).map(({ icon, t, d }) => (
                  <li key={t} className="flex gap-4">
                    <Picto icon={icon} ink="sol" size="lg" />
                    <div>
                      <h3 className="f-display text-[1.6rem] text-hoja">{t}</h3>
                      <p className="mt-1 max-w-[40ch] text-hoja/85">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative lg:col-span-7">
              <Print photo={photos.piletaDeck} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 55vw, 92vw" tilt="rotate-[1deg]" />
              <div className="mt-4 grid grid-cols-3 gap-3 sm:-mt-16 sm:ml-[-6%] sm:mr-[8%] sm:gap-4">
                <Print photo={photos.gimnasio} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 30vw" tilt="-rotate-[2deg]" />
                <Print photo={photos.perros} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 30vw" tilt="rotate-[1.5deg] sm:mt-10" />
                <Print photo={photos.hamacas} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 30vw" tilt="-rotate-[1deg]" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== Un día: a sheet of stamps ===== */}
        <section aria-labelledby="dia-titulo" className="py-20 sm:py-28">
          <div className={shell}>
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <h2 id="dia-titulo" className="f-display text-[clamp(2.4rem,5vw,4.4rem)] text-rio">
                Un día en el Refugio
              </h2>
              <p className="max-w-[50ch] text-[1.1rem]">
                No hay agenda. Pero si hubiera una, sería más o menos así: del mate en la galería al
                fogón, sin salir de la hectárea, salvo para ir al río.
              </p>
            </div>
            <ol className="-mx-4 mt-12 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible">
              {[
                { p: photos.perroVentana, m: "Mañana", d: "Mate mirando el parque, con compañía.", r: "-rotate-[1.5deg]" },
                { p: photos.piletaLarga, m: "Mediodía", d: "Pileta, sol y sombra de eucalipto.", r: "rotate-[1deg] lg:mt-10" },
                { p: photos.sendero, m: "Tarde", d: "Caminata entre los árboles hasta el Paraná.", r: "-rotate-[0.5deg]" },
                { p: photos.asado, m: "Atardecer", d: "Asado a la cruz, sin apuro.", r: "rotate-[2deg] lg:mt-14" },
                { p: photos.fogon, m: "Noche", d: "Fogón, guirnaldas y cielo de campo.", r: "-rotate-[1deg] lg:mt-4" },
              ].map((s, i) => (
                <li key={s.m} className={`w-[62vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto ${s.r}`}>
                  <div className="f-stamp drop-shadow-[0_14px_20px_rgb(20_33_28/0.22)]">
                    <div className="relative aspect-[3/4] overflow-hidden bg-hoja-2">
                      <Image src={s.p.src} alt={s.p.alt} fill sizes="(min-width: 1024px) 20vw, 62vw" className="object-cover" />
                    </div>
                    <div className="flex items-baseline justify-between px-1 pt-2.5">
                      <h3 className={`f-display text-[1.5rem] ${i === 4 ? "text-sol" : "text-rio"}`}>{s.m}</h3>
                      <span className="f-label text-tinta-f/60">MBH</span>
                    </div>
                  </div>
                  <p className="mt-3 text-[0.98rem] leading-snug">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Noche: the brochure's night panel ===== */}
        <section aria-labelledby="noche-titulo" className="pb-20 sm:pb-28">
          <div className={`${shell}`}>
            <div className="grid overflow-hidden rounded-[18px] bg-rio text-hoja lg:grid-cols-12">
              <div className="relative min-h-[360px] lg:col-span-7 lg:min-h-[560px]">
                <Image src={photos.casaHoraAzul.src} alt={photos.casaHoraAzul.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-5">
                <h2 id="noche-titulo" className="f-display text-[clamp(2.3rem,4.4vw,3.9rem)]">
                  Cuando baja el sol, <span className="text-sol-claro">se prende todo.</span>
                </h2>
                <p className="max-w-[40ch] text-hoja/85">
                  Las guirnaldas de la galería, la salamandra y los fogoneros. La pileta queda iluminada
                  entre los árboles, y adentro la casa entibia con leña.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Print photo={photos.piletaNoche} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 45vw" tilt="-rotate-[1.5deg]" />
                  <Print photo={photos.salamandra} ratio="aspect-square" sizes="(min-width: 1024px) 18vw, 45vw" tilt="rotate-[2deg]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Cómo llegar: the route map + fine print ===== */}
        <section id="llegar" aria-labelledby="llegar-titulo" className="bg-hoja-2/70 py-20 sm:py-28">
          <div className={`${shell} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
            <div className="lg:col-span-7">
              <h2 id="llegar-titulo" className="f-display text-[clamp(2.4rem,5vw,4.4rem)] text-rio">
                Cómo llegar
              </h2>
              <p className="mt-4 max-w-[52ch] text-[1.1rem]">
                El Refugio está en El Paraíso, partido de Ramallo: a unas 2 horas de CABA y 1 de Rosario.
                El río queda a 200 metros caminando, con acceso libre a la costa, y la posada del pueblo
                (abre según la temporada) a una cuadra y media.
              </p>
              <div className="mt-8 rounded-[18px] bg-hoja p-3 sm:p-5">
                <RouteMap />
                <ul className="mt-3 grid gap-1.5 text-[1rem] sm:hidden">
                  <li><strong className="font-bold">Rosario:</strong> 1 h en auto</li>
                  <li><strong className="font-bold">Buenos Aires:</strong> 2 h en auto</li>
                  <li><strong className="font-bold text-sol">Últimos 5 km de tierra</strong> hasta El Paraíso</li>
                </ul>
                <p className="f-label mt-2 text-right text-tinta-f/55">Esquema sin escala</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[18px] border-[3px] border-rio p-5 sm:p-7">
                <h3 className="f-display text-[1.9rem] text-rio">Bueno saber antes de venir</h3>
                <p className="mt-2 text-[0.98rem]">Es campo de verdad, y conviene llegar sabiendo cómo es.</p>
                <dl className="mt-6 grid gap-5">
                  {practicalities.map(({ key, k, v }) => (
                    <div key={key} className="flex gap-3.5">
                      <Picto icon={icons[key]} ink={key === "camino" || key === "mosquitos" ? "sol" : "rio"} />
                      <div>
                        <dt className="font-bold">{k}</dt>
                        <dd className="text-[0.97rem] leading-snug text-tinta-f/85">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Santiago + rating ===== */}
        <section aria-labelledby="anfitrion-titulo" className="py-20 sm:py-28">
          <div className={`${shell} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <Print photo={photos.cartelMbh} ratio="aspect-[3/4]" sizes="200px" className="w-40 shrink-0 sm:w-48" tilt="-rotate-[2deg]" />
              <div>
                <h2 id="anfitrion-titulo" className="f-display text-[clamp(2.2rem,4vw,3.4rem)] text-rio">
                  Te recibe Santiago
                </h2>
                <p className="mt-3 max-w-[46ch]">
                  Es Superanfitrión y recibe huéspedes hace cuatro años. Responde todos los mensajes, casi siempre
                  en menos de una hora, y en estadías largas coordina con vos el mantenimiento de la
                  pileta y el parque.
                </p>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-rio px-5 py-3 font-bold text-hoja no-underline transition-colors hover:bg-rio-2"
                >
                  <WhatsappIcon className="size-5" />
                  Escribile por WhatsApp
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="flex items-center gap-6">
                <div className="grid size-40 shrink-0 -rotate-[6deg] place-items-center rounded-full border-[3px] border-dashed border-hoja bg-rio text-hoja outline outline-[6px] outline-rio sm:size-48">
                  <p className="f-display text-[4.2rem] leading-none sm:text-[5rem]">5,0</p>
                </div>
                <p className="text-[1.1rem] font-semibold leading-snug">
                  5 reseñas, todas de 5 estrellas. Favorito entre huéspedes, entre el 10% mejor calificado
                  de Airbnb.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-x-8 border-t-2 border-dashed border-rio/30 sm:grid-cols-3">
                {ratingCategories.map((k) => (
                  <div key={k} className="flex items-baseline justify-between border-b-2 border-dashed border-rio/30 py-3">
                    <dt className="text-[0.95rem]">{k}</dt>
                    <dd className="f-display text-[1.25rem] text-rio">5,0</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.85rem] text-tinta-f/60">Calificaciones de Airbnb, a diciembre de 2026.</p>
            </div>
          </div>
        </section>

        {/* ===== Contratapa: the tear-off coupon ===== */}
        <section id="cupon" aria-labelledby="cupon-titulo" className="bg-sol pb-16 pt-16 text-tinta-f sm:pt-24">
          <div className={`${shell} grid gap-10 lg:grid-cols-12 lg:items-center`}>
            <div className="lg:col-span-5">
              <h2 id="cupon-titulo" className="f-display text-[clamp(2.8rem,6vw,5.4rem)]">
                Recortá y vení.
              </h2>
              <p className="mt-4 max-w-[38ch] text-[1.1rem] font-medium">
                El precio y la reserva se confirman en{" "}
                <a href={LISTING_URL} target="_blank" rel="noopener" className="font-bold text-tinta-f underline">
                  el anuncio de Airbnb
                </a>
                . Para dudas, Santiago contesta por WhatsApp al{" "}
                <a href={whatsappHref()} target="_blank" rel="noopener" className="whitespace-nowrap font-bold text-tinta-f underline">
                  {WHATSAPP_DISPLAY}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-7">
              <Cupon ink="sol" layout="wide" heading="Cupón de reserva" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-rio text-hoja">
        <div className={`${shell} flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between`}>
          <div>
            <p className="f-display text-[1.7rem] leading-none">
              Refugio <span className="text-sol-claro">MBH</span>
            </p>
            <p className="mt-2 text-[0.95rem] text-hoja/80">El Paraíso, Ramallo, Provincia de Buenos Aires</p>
          </div>
          <p className="f-label text-hoja/80">{DOMAIN}</p>
        </div>
      </footer>

      <ProposalSwitcher current="A" />
    </>
  );
}
