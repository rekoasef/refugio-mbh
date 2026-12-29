import type { Metadata, Viewport } from "next";
import { Gilda_Display, Playfair_Display } from "next/font/google";
import Image from "next/image";
import { ArrowUpRight, Baby, Bug, Car, Droplets, Leaf, PawPrint, Waves, Wifi } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { AmbientVideo } from "@/components/hero-video";
import { BookingForm, LISTING_URL } from "@/components/booking-form";
import { RiverLine } from "@/components/river-line";
import { EucalyptusBorder } from "@/components/eucalyptus-border";
import { MbhLogo, MbhLogoDrawn, MbhRoof } from "@/components/mbh-logo";
import { WovenPhotos } from "@/components/woven-photos";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { PhotoMotion } from "@/components/photo-motion";
import { RadevMark } from "@/components/radev-mark";
import { airbnb, whatsappHref } from "@/lib/refugio";
import "./intro.css";
import "./motion.css";

/*
 * The site in the approved brand (branding PDF, December 2026). The PDF sets
 * titles in The Seasons, a paid typeface; Gilda Display stands in for it.
 */
const gilda = Gilda_Display({ variable: "--font-gilda", subsets: ["latin"], weight: "400" });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  preload: false,
});

const title = "Refugio MBH · Cabaña de madera entre eucaliptos";
const description =
  "Una hectárea privada para desconectar, a unos 200 metros del Paraná. En Estrella Federal, El Paraíso, Ramallo.";

export const metadata: Metadata = {
  title,
  description,
  // a proposal beside the live home: keep it out of search results
  robots: { index: false, follow: false },
  alternates: { canonical: "/marca" },
  openGraph: { title, description, url: "/marca", siteName: "Refugio MBH", locale: "es_AR", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#14180c" };

/*
 * Runs before the first paint. The intro plays on every load; a reload goes back
 * to the top so it is seen, while coming back from Airbnb or WhatsApp keeps the
 * place and skips it. Any attempt to scroll, tap or type fast-forwards it.
 */
const introScript = `(function(r){
var touched=false,nav=performance.getEntriesByType("navigation")[0],type=nav&&nav.type;
if(type==="back_forward"){r.dataset.intro="off";return}
if(type==="reload"){history.scrollRestoration="manual";
if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);
addEventListener("pagehide",function(){history.scrollRestoration="auto"})
var top=function(){if(!touched)scrollTo({top:0,behavior:"instant"})};
top();addEventListener("DOMContentLoaded",top);addEventListener("load",top)}
var ev=["wheel","touchstart","pointerdown","keydown"];
function skip(){touched=true;ev.forEach(function(n){removeEventListener(n,skip)});
document.getAnimations().forEach(function(a){if(/^mbh-(pen|veil|leaves|after|smoke-in)$/.test(a.animationName))a.updatePlaybackRate(5)})}
ev.forEach(function(n){addEventListener(n,skip,{passive:true})});
})(document.currentScript.parentElement)`;

/* ---------- small building blocks ---------- */

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const h2 = "display text-[clamp(2.3rem,4.4vw,4rem)] leading-[1.08]";
const body = "text-[1.075rem] leading-[1.7]";

function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  drift = true,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** moves inside its frame on scroll; off inside sideways carousels */
  drift?: boolean;
}) {
  return (
    <div data-photo="" className={`relative overflow-clip bg-bosque-800 ${drift ? "drift" : ""} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

/** The brand's concentric lines: they come down, turn, and leave by the side. */
function Lines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={`pointer-events-none ${className}`} fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
      {Array.from({ length: 10 }, (_, i) => {
        const p = 238 - i * 13;
        const r = 130 - i * 13 + 8;
        return <path key={i} d={`M${p} 0V${p - r}A${r} ${r} 0 0 1 ${p - r} ${p}H0`} />;
      })}
    </svg>
  );
}

/* ---------- page ---------- */

export default function Marca() {
  return (
    <div className={`marca ${gilda.variable} ${playfair.variable} min-h-screen bg-bosque-900 text-crema`} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <PhotoMotion />
      <div aria-hidden className="marca-veil">
        <div className="marca-leaves marca-leaves-a" />
        <div className="marca-leaves marca-leaves-b" />
      </div>
      <SiteNav
        whatsapp
        brand={<MbhLogo title="Refugio MBH" weight={9} className="h-10 w-auto text-bronce-claro sm:h-[52px]" />}
      />
      <main className="overflow-x-clip">
        {/* ===== Cover: the logo in the forest, on the PDF's fine grid =====
            On phones the footage runs on past the screen, under the browser's floating
            bar; what must be seen is laid out in the visible height (svh). */}
        <section id="inicio" className="marca-cover relative h-[calc(100lvh+8rem)] min-h-[600px] overflow-hidden md:h-[100svh]">
          {/* the first frame shows at once; the footage loads behind the intro */}
          <picture>
            <source media="(min-width: 768px)" srcSet="/img/marca/dron.webp" />
            <img
              src="/img/marca/dron-celular.webp"
              alt="El parque y la cabaña al fondo, entre los eucaliptos, vistos desde un dron"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
          <AmbientVideo
            src="/video/marca-dron-celular.mp4"
            media="(max-width: 767px)"
            label="Vuelo de dron entre los eucaliptos hasta la cabaña de madera"
            className="absolute inset-0 size-full object-cover md:hidden"
          />
          <AmbientVideo
            src="/video/marca-dron.mp4"
            media="(min-width: 768px)"
            label="Vuelo de dron entre los eucaliptos hasta la cabaña de madera"
            className="absolute inset-0 hidden size-full object-cover md:block"
          />
          <div className="absolute inset-0 bg-bosque-950/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgb(20_24_12/0.55),transparent)]" />


          <div aria-hidden className="marca-after absolute inset-0 text-crema/35">
            <span className="absolute inset-y-0 left-5 w-px bg-current sm:left-[6%]" />
            <span className="absolute bottom-0 right-5 top-[24svh] w-px bg-current sm:right-[6%]" />
            <span className="absolute inset-x-0 top-[24svh] h-px bg-current" />
          </div>

          <p className="marca-after label absolute top-[22.5svh] -translate-y-full left-9 leading-[1.75] text-crema sm:left-[calc(6%+2rem)]">
            Cabaña de madera
            <br />a unos 200 metros del río
            <br />
            entre el bosque
          </p>
          <h1 className="absolute z-[61] left-1/2 top-[52svh] w-[min(74vw,560px)] -translate-x-1/2 -translate-y-1/2">
            <MbhLogoDrawn title="Refugio MBH" className="w-full text-bronce-claro" />
          </h1>
          <div className="marca-after absolute top-[91svh] -translate-y-full left-9 right-5 flex items-center gap-6 sm:left-[calc(6%+2rem)] sm:right-[6%]">
            <a href="#refugio" className="label py-3 text-crema no-underline transition-colors duration-200 hover:text-bronce">
              Desconectar
            </a>
            <span aria-hidden className="h-px flex-1 bg-crema/35" />
          </div>
        </section>

        {/* ===== Booking, right after the cover ===== */}
        <section aria-label="Consultar fechas" className="bg-papel pt-8 text-tinta sm:pt-10">
          <div className={shell}>
            <BookingForm tone="paper" layout="row" whatsapp />
          </div>
        </section>

        {/* ===== The idea ===== */}
        <section id="refugio" aria-labelledby="idea-titulo" className="relative overflow-hidden bg-papel pb-24 pt-16 text-tinta sm:pb-36 sm:pt-24">
          <Lines className="absolute left-0 top-0 hidden w-[17vw] max-w-[250px] text-oliva/70 lg:block" />
          <Lines className="absolute bottom-0 right-0 hidden w-[17vw] max-w-[250px] rotate-180 text-oliva/70 lg:block" />
          <div className={`${shell} relative flex flex-col items-center text-center`}>
            <MbhRoof weight={3} className="w-40 text-madera sm:w-52" />
            <h2 id="idea-titulo" className={`${h2} mt-10 max-w-[17ch]`}>
              El verdadero lujo es el <span className="cursiva">entorno.</span>
            </h2>
            <p className={`${body} mt-7 max-w-[54ch] text-tinta-2`}>
              El bosque, el verde, los eucaliptos y la posibilidad de desconectar. Una hectárea privada
              con pileta, quincho y fogón, en Estrella Federal, un barrio cerrado con guardia en El
              Paraíso, Ramallo.
            </p>
            <dl className="mt-14 grid w-full max-w-[860px] grid-cols-2 gap-y-9 sm:grid-cols-4 sm:divide-x sm:divide-tinta/20">
              {[
                ["4", "huéspedes"],
                ["2", "dormitorios"],
                ["1", "baño"],
                ["3", "mascotas, hasta"],
              ].map(([n, t]) => (
                <div key={t} className="flex flex-col-reverse gap-2">
                  <dt className="label text-tinta-2">{t === "mascotas, hasta" ? "mascotas" : t}</dt>
                  <dd className="display text-[3rem] leading-none">
                    {t === "mascotas, hasta" ? <span className="cursiva mr-2 text-[1.3rem]">hasta</span> : null}
                    {n}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== Adentro / Afuera ===== */}
        <nav aria-label="Adentro y afuera" className="grid gap-1 bg-papel md:grid-cols-2">
          {[
            { href: "#casa", t: "Adentro", src: "/img/living.webp" },
            { href: "#lugar", t: "Afuera", src: "/img/pileta-deck.webp" },
          ].map((s) => (
            <a key={s.href} href={s.href} className="drift group relative block h-[46svh] min-h-[320px] overflow-clip text-crema no-underline focus-visible:-outline-offset-4 md:h-[78svh]">
              <Image
                src={s.src}
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-out-expo motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-bosque-950/50 transition-colors duration-500 group-hover:bg-bosque-950/35" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="flex flex-col items-center gap-5">
                  <span className="h-px w-14 bg-current" />
                  <span className="capitales text-[1.7rem] leading-none sm:text-[2.1rem]">{s.t}</span>
                  <span className="h-px w-14 bg-current" />
                </span>
              </span>
            </a>
          ))}
        </nav>

        {/* ===== Adentro ===== */}
        <RiverLine>
          <section id="casa" aria-labelledby="casa-titulo" className={`${shell} relative py-24 sm:py-36`}>
            <EucalyptusBorder side="right" className="absolute right-[calc(50%-50vw)] top-0 hidden h-[560px] w-auto text-salvia/60 md:block" />
            <div data-river="f:0.82" className="mb-16 sm:mb-24">
              <h2 id="casa-titulo" className={`${h2} max-w-[15ch]`}>
                Hecha a mano, con madera <span className="cursiva">recuperada.</span>
              </h2>
              <p className={`${body} mt-6 max-w-[48ch] text-crema/80`}>
                Unos 60 m² de casa más una galería grande, tabla por tabla. Y nada se comparte: todo
                queda para ustedes solos.
              </p>
            </div>

            <div className="flex flex-col gap-24 sm:gap-36">
              {[
                {
                  t: "El living mira al parque",
                  d: "Sillón grande, salamandra a leña y ventanales que se abren a la galería. Y para el verano, aire split.",
                  src: "/img/living.webp",
                  alt: "Living con sillón blanco en L, salamandra, estantería de madera y ventanales hacia la galería",
                },
                {
                  t: "Cocina para cuatro",
                  d: "Equipada completa, con café, té, azúcar, sal y aceite de oliva esperándolos. La comida la traen ustedes; el asado, mejor hacerlo afuera.",
                  src: "/img/cocina.webp",
                  alt: "Cocina con mesada gris, heladera de acero y ventana grande hacia los árboles",
                },
                {
                  t: "La galería",
                  d: "El lugar de los mates, la picada y la siesta. Mesa para comer afuera y vista directa al parque y a los eucaliptos.",
                  src: "/img/galeria-vista.webp",
                  alt: "Vista desde adentro hacia la galería de madera, con mesa y el parque verde atrás",
                },
              ].map((r, i) => (
                <article key={r.t} data-river="gap" className="grid items-center gap-8 md:grid-cols-12 md:gap-0">
                  <Photo
                    src={r.src}
                    alt={r.alt}
                    className={`aspect-[4/3] md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}
                    sizes="(min-width: 768px) 58vw, 100vw"
                  />
                  <div className={`md:col-span-4 ${i % 2 ? "md:order-1" : "md:col-start-9"}`}>
                    <h3 className="display text-[2.1rem] leading-tight">{r.t}</h3>
                    <p className={`${body} mt-4 text-crema/80`}>{r.d}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </RiverLine>

        {/* ===== Rest: linen ===== */}
        <section aria-labelledby="descanso-titulo" className="drift relative overflow-clip bg-papel-2 text-tinta">
          <Image src="/img/marca/lino.webp" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-papel/55" />
          <div className={`${shell} relative grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
            <div>
              <MbhRoof weight={3} className="w-36 text-madera" />
              <h2 id="descanso-titulo" className="mt-7 leading-none">
                <span className="display block text-[clamp(1.3rem,2.2vw,1.9rem)] uppercase tracking-[0.08em]">Su</span>
                <span className="cursiva block pl-[0.35em] text-[clamp(3.6rem,8vw,6.4rem)] leading-[0.95]">descanso</span>
                <span className="display mt-3 block pl-[4.5em] text-[clamp(1.3rem,2.2vw,1.9rem)] uppercase tracking-[0.08em]">importa</span>
              </h2>
              <p className={`${body} mt-9 max-w-[42ch]`}>
                Dos dormitorios y tres camas. Uno con cama queen. El otro es chiquito y sin placard, con
                dos camas de una plaza: pensado para dormir, ideal para chicos.
              </p>
            </div>
            <WovenPhotos
              className="mx-auto w-full max-w-[560px] text-madera"
              first={
                <Photo
                  src="/img/dormitorio-1.webp"
                  alt="Dormitorio principal con cama queen y ventana con cortinas de lino"
                  className="aspect-[3/4]"
                  sizes="(min-width: 1024px) 330px, 58vw"
                />
              }
              second={
                <Photo
                  src="/img/dormitorio-2.webp"
                  alt="Dormitorio chico con dos camas de una plaza"
                  className="aspect-[3/4]"
                  sizes="(min-width: 1024px) 330px, 58vw"
                />
              }
            />
          </div>
        </section>

        {/* ===== The senses: leaf and bark ===== */}
        <section aria-labelledby="sentidos-titulo" className="grid bg-bosque-700 lg:grid-cols-2">
          <div className="drift relative aspect-[1019/1543] max-h-[120svh] w-full overflow-clip lg:aspect-auto lg:max-h-none lg:min-h-[860px]">
            <Image
              src="/img/marca/hoja-corteza.webp"
              alt="Hojas de eucalipto y corteza de árbol, cada una con un recorte de la otra"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <MbhRoof weight={3} className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-[88%] text-papel drop-shadow-[0_2px_10px_rgb(0_0_0/0.45)]" />
          </div>
          <div className="flex flex-col justify-center px-5 py-20 sm:px-12 lg:px-20 lg:py-28">
            <h2 id="sentidos-titulo" className={`${h2} max-w-[13ch]`}>
              Se siente antes de <span className="cursiva">llegar.</span>
            </h2>
            <ul className="mt-12 divide-y divide-crema/20 border-y border-crema/20">
              {[
                ["Oír", "El viento entre los árboles, los pájaros y hasta el propio silencio."],
                ["Tocar", "La madera recuperada, la corteza, el pasto."],
                ["Oler", "Eucalipto, leña y el asado que se hace sin apuro."],
                ["Mirar", "El sol que atraviesa el bosque y el fuego cuando se va."],
              ].map(([k, v]) => (
                <li key={k} className="grid gap-1 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-6">
                  <h3 className="cursiva text-[1.7rem] leading-tight text-salvia">{k}</h3>
                  <p className={`${body} text-crema/85`}>{v}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== Afuera ===== */}
        <section id="lugar" aria-labelledby="lugar-titulo" className="bg-papel py-24 text-tinta sm:py-36">
          <div className={shell}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
              <div>
                <h2 id="lugar-titulo" className={`${h2} max-w-[14ch]`}>
                  Una hectárea, solo para <span className="cursiva">ustedes.</span>
                </h2>
                <dl className="mt-10 divide-y divide-tinta/20 border-t border-tinta/20">
                  {[
                    ["Pileta entre eucaliptos", "Grande, con una playita húmeda poco profunda para los más chicos."],
                    ["Quincho", "Con baño propio y equipo de música, para que el asado se estire."],
                    ["Fogoneros", "Dos carretillas de leña incluidas todo el año, para la parrilla y el fogón."],
                    ["Gimnasio completo", "Techado y abierto al parque, con barra, discos y anillas."],
                    ["Barrio cerrado con guardia", "El Refugio está dentro de Estrella Federal, con seguridad privada."],
                  ].map(([k, v]) => (
                    <div key={k} className="py-5">
                      <dt className="display text-[1.5rem] leading-tight">{k}</dt>
                      <dd className="mt-1.5 text-[1.02rem] leading-relaxed text-tinta-2">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Photo
                src="/img/pileta-deck.webp"
                alt="Pileta rectangular con deck de madera y reposeras, rodeada de eucaliptos altos"
                className="min-h-[460px]"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="mt-6 grid items-center gap-y-24 md:mt-28 md:grid-cols-[1.2fr_1fr] md:gap-x-16 lg:gap-x-24">
              <Photo
                src="/img/gimnasio.webp"
                alt="Gimnasio bajo techo con piso verde, rack de discos y anillas"
                className="aspect-[4/3]"
              />
              <WovenPhotos
                className="mx-auto w-full max-w-[520px] text-oliva"
                second={
                  <Photo
                    src="/img/perros.webp"
                    alt="Un perro de pelo rojizo parado en el pasto y otro blanco echado al sol"
                    className="aspect-[3/4]"
                    sizes="(min-width: 768px) 300px, 58vw"
                  />
                }
                first={
                  <Photo
                    src="/img/hamacas.webp"
                    alt="Dos hamacas paraguayas naranjas colgadas entre eucaliptos"
                    className="aspect-[3/4]"
                    sizes="(min-width: 768px) 300px, 58vw"
                  />
                }
              />
            </div>
          </div>
        </section>

        {/* ===== The river ===== */}
        <section aria-labelledby="rio-titulo" className="relative flex min-h-[88svh] items-end overflow-hidden">
          <AmbientVideo
            src="/video/cenital.mp4"
            poster="/img/cenital-poster.webp"
            label="Toma cenital de dron sobre la casa, el parque y el monte de eucaliptos"
            className="absolute inset-x-0 top-0 h-[60svh] w-full object-cover md:h-full"
          />
          {/* phones: the house from above first, then the text on plain green */}
          <div className="absolute inset-x-0 top-0 h-[60svh] bg-[linear-gradient(180deg,rgb(20_24_12/0.15)_30%,var(--color-bosque-900)_99%)] md:hidden" />
          <div className="absolute inset-0 hidden bg-bosque-950/40 md:block" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,transparent_20%,var(--color-bosque-900)_96%)] md:block" />
          <div className={`${shell} relative pb-16 pt-[50svh] md:pt-32`}>
            <h2 id="rio-titulo" className={`${h2} max-w-[14ch]`}>
              El río está a unos 200&nbsp;metros.
            </h2>
            <p className={`${body} mt-5 max-w-[46ch] text-crema/90`}>
              Se llega caminando, con acceso libre a la costa del Paraná. La posada del barrio también
              queda a unos 200 metros, y abre según la temporada.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-crema/35 pt-7 lg:grid-cols-4">
              {[
                ["Río Paraná", "Unos 200\u00a0m a\u00a0pie"],
                ["Posada del barrio", "Unos 200 m"],
                ["Rosario", "1 h en auto"],
                ["CABA", "2\u00a0h a 2\u00a0h\u00a030 en\u00a0auto"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-crema/75">{k}</dt>
                  <dd className="display mt-1.5 text-[1.4rem] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== A day ===== */}
        <section aria-labelledby="dia-titulo" className="pb-24 pt-24 sm:pb-36 sm:pt-32">
          <div className={shell}>
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 id="dia-titulo" className={h2}>
                Un día en el <span className="cursiva">Refugio</span>
              </h2>
              <p className={`${body} max-w-[52ch] text-crema/80 lg:justify-self-end`}>
                No hay agenda. Pero si hubiera una, sería más o menos así: del mate en la galería al
                fogón, sin salir de la hectárea, salvo para ir al río.
              </p>
            </div>
            <ol className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
              {[
                { src: "/img/perro-ventana.webp", m: "Mañana", d: "Mate mirando el parque, con compañía.", alt: "Un perro mira el parque por el ventanal" },
                { src: "/img/pileta-larga.webp", m: "Mediodía", d: "Pileta, sol y sombra de eucalipto.", alt: "Pileta larga y angosta bajo un cielo azul" },
                { src: "/img/sendero-sol.webp", m: "Tarde", d: "Caminata entre los árboles hasta el Paraná.", alt: "Sendero entre árboles con el sol filtrándose" },
                { src: "/img/asado-cruz.webp", m: "Atardecer", d: "Asado a la cruz, sin apuro.", alt: "Carne asándose a la cruz sobre el fuego" },
                { src: "/img/fogon.webp", m: "Noche", d: "Fogón, guirnaldas y cielo de campo.", alt: "Fogón encendido de troncos en el parque de noche" },
              ].map((s) => (
                <li key={s.m} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto">
                  <Photo src={s.src} alt={s.alt} drift={false} className="aspect-[3/4]" sizes="(min-width: 1024px) 20vw, 72vw" />
                  <h3 className="display mt-5 text-[1.7rem] leading-none text-bronce">{s.m}</h3>
                  <p className="mt-2.5 text-[1rem] leading-relaxed text-crema/80">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Good to know ===== */}
        <section id="llegar" aria-labelledby="llegar-titulo" className="bg-papel text-tinta">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
            <Photo
              src="/img/cartel-mbh.webp"
              alt="Cartel de madera con las letras MBH en la entrada, entre los árboles"
              className="aspect-[4/3] lg:aspect-auto"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
            <div className="px-5 py-20 sm:px-12 lg:px-20 lg:py-28">
              <h2 id="llegar-titulo" className={h2}>
                Bueno saber antes de venir
              </h2>
              <p className={`${body} mt-6 max-w-[60ch] text-tinta-2`}>
                El Refugio está en Estrella Federal, un barrio cerrado con guardia en El Paraíso, partido
                de Ramallo: a entre 2 h y 2 h 30 de CABA y a 1 hora de Rosario. Es campo de verdad, y
                conviene llegar sabiendo cómo es.
              </p>
              <dl className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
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
                    <Icon className="mt-1 size-5 shrink-0 text-madera" strokeWidth={1.4} aria-hidden />
                    <div>
                      <dt className="font-semibold">{k}</dt>
                      <dd className="mt-1 text-[0.98rem] leading-relaxed text-tinta-2">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ===== Host and reviews ===== */}
        <section aria-labelledby="anfitrion-titulo" className="relative bg-bosque-700 py-24 sm:py-32">
          <div className={`${shell} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <h2 id="anfitrion-titulo" className={h2}>
                Los recibimos
              </h2>
              <p className={`${body} mt-6 max-w-[52ch] text-crema/85`}>
                Santiago es Superanfitrión y recibe huéspedes hace cuatro años. Respondemos todos los
                mensajes, casi siempre en menos de una hora, y en estadías largas coordinamos con ustedes
                el mantenimiento de la pileta y el parque.
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-crema/45 py-2.5 pl-4 pr-5 text-[0.95rem] font-medium text-crema no-underline transition-colors duration-200 hover:border-bronce hover:text-bronce"
              >
                <WhatsappIcon className="size-[18px] text-bronce" />
                Escribir por WhatsApp
              </a>
            </div>
            <div>
              <div className="flex items-end gap-6">
                <p className="display text-[5rem] leading-[0.85]">{airbnb.rating}</p>
                <p className="leading-snug text-crema/85">
                  {airbnb.reviews} reseñas, todas de 5 estrellas.
                  <br />
                  Favorito entre huéspedes,
                  <br />
                  entre el 10% mejor calificado.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-x-8 border-t border-crema/20 sm:grid-cols-3">
                {airbnb.categories.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-3 border-b border-crema/20 py-3.5 text-[0.95rem]">
                    <dt className="text-crema/80">{k}</dt>
                    <dd className="tabular font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[0.85rem] text-crema/70">Calificaciones de Airbnb, a {airbnb.asOf}.</p>
            </div>
          </div>
          <ul aria-label="Reseñas de huéspedes" className={`${shell} mt-20 grid gap-12 md:grid-cols-3`}>
            {airbnb.quotes.map((q) => (
              <li key={q.name}>
                <blockquote className="cursiva text-[1.5rem] leading-[1.4]">“{q.text}”</blockquote>
                <p className="mt-4 text-[0.95rem] text-crema/75">{q.name}, en Airbnb</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Close: wood ===== */}
        <section id="reservar" aria-labelledby="reservar-titulo" className="drift relative overflow-clip">
          <Image src="/img/marca/madera.webp" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(40_24_10/0.45),rgb(40_24_10/0.7))]" />
          <div className={`${shell} relative flex min-h-[86svh] flex-col items-center justify-center gap-12 py-24`}>
            <MbhLogo weight={2} className="w-[min(62vw,340px)] text-crema" />
            <h2 id="reservar-titulo" className={`${h2} text-center`}>
              Los espera el <span className="cursiva">bosque.</span>
            </h2>
            <div className="w-full bg-papel p-5 text-tinta sm:p-7">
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

      <footer className="bg-bosque-900">
        <div className={`${shell} flex flex-col items-center gap-7 pb-8 pt-16 text-center`}>
          <div>
            <MbhLogo title="Refugio MBH" weight={3} className="mx-auto w-44 text-bronce-claro" />
            <p aria-hidden className="mt-4 flex items-center gap-4 text-[0.85rem] font-medium uppercase text-bronce-claro">
              <span className="h-px w-9 bg-current" />
              <span className="-mr-[0.3em] tracking-[0.3em]">Refugio</span>
              <span className="h-px w-9 bg-current" />
            </p>
          </div>
          <p className="text-[0.95rem] text-crema/75">
            Barrio cerrado Estrella Federal, El Paraíso, Ramallo, Provincia de Buenos Aires
          </p>
          <a
            href={LISTING_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-[0.95rem] text-crema no-underline hover:text-bronce"
          >
            Ver el anuncio en Airbnb <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
          </a>
          <a
            href="https://www.radev.tech"
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex items-center gap-2.5 py-2 text-[0.85rem] text-crema/70 no-underline transition-colors hover:text-crema"
          >
            Página desarrollada por RAdev <RadevMark />
          </a>
        </div>
      </footer>
    </div>
  );
}
